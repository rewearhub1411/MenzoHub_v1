import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from './authStore';

export type CartItem = {
    id: string; // product_id + Size + Color uniqueness
    productId: number | string;
    name: string;
    price: string;
    imageSrc: string;
    color: string;
    size: string;
    quantity: number;
};

type CartState = {
    items: CartItem[];
    isOpen: boolean;
    isLoadedFromDB: boolean;
    addItem: (item: Omit<CartItem, 'quantity'>) => Promise<void>;
    removeItem: (id: string) => Promise<void>;
    updateQuantity: (id: string, quantity: number) => Promise<void>;
    clearCart: () => Promise<void>;
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    fetchFromDB: () => Promise<void>;
};

// Queueing mechanism to prevent race conditions
let pendingSyncItems: CartItem[] | null = null;
let isSyncing = false;

const processSyncQueue = async () => {
    if (isSyncing || pendingSyncItems === null) return;

    const itemsToSync = [...pendingSyncItems];
    pendingSyncItems = null; // Clear the queue before starting
    isSyncing = true;

    try {
        let user = useAuthStore.getState().user;
        if (!user) {
            const { data } = await supabase.auth.getUser();
            user = data.user;
        }

        if (!user) {
            console.log("CartSync: Skip - No user");
            return;
        }

        console.log(`CartSync: Syncing ${itemsToSync.length} items to DB...`);

        // 1. Delete existing
        await supabase.from('cart_items').delete().eq('user_id', user.id);

        // 2. Insert new
        if (itemsToSync.length > 0) {
            const inserts = itemsToSync.map(item => {
                let pid = item.productId;
                if (!pid) {
                    const idParts = String(item.id).split('-');
                    pid = isNaN(Number(idParts[0])) ? idParts[0] : Number(idParts[0]);
                }
                return {
                    user_id: user.id,
                    id: item.id,
                    product_id: pid.toString(),
                    name: item.name,
                    price: item.price ? item.price.toString() : "0",
                    image_src: item.imageSrc || "",
                    color: item.color || "",
                    size: item.size || "",
                    quantity: item.quantity || 1
                };
            }).filter(i => i.product_id);

            if (inserts.length > 0) {
                const { error } = await supabase.from('cart_items').insert(inserts);
                if (error) console.error("CartSync: Insert error", error.message);
                else console.log("CartSync: Success ✅");
            }
        } else {
            console.log("CartSync: Emptied in DB ✅");
        }
    } catch (err) {
        console.error("CartSync: Unexpected error", err);
    } finally {
        isSyncing = false;
        // If more changes happened while we were syncing, process them now
        if (pendingSyncItems !== null) {
            processSyncQueue();
        }
    }
};

const triggerSync = (items: CartItem[]) => {
    pendingSyncItems = items;
    processSyncQueue();
};

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,
            isLoadedFromDB: false,

            addItem: async (newItem) => {
                const { items } = get();
                const existingItem = items.find((item) => item.id === newItem.id);
                let newItems;
                if (existingItem) {
                    newItems = items.map((item) =>
                        item.id === newItem.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    );
                } else {
                    newItems = [...items, { ...newItem, quantity: 1 }];
                }
                set({ items: newItems });
                triggerSync(newItems);
            },

            removeItem: async (id) => {
                const { items } = get();
                const newItems = items.filter((item) => item.id !== id);
                set({ items: newItems });
                triggerSync(newItems);
            },

            updateQuantity: async (id, quantity) => {
                const { items } = get();
                const newItems = items.map((item) =>
                    item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
                );
                set({ items: newItems });
                triggerSync(newItems);
            },

            clearCart: async () => {
                set({ items: [] });
                triggerSync([]);
            },

            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),

            fetchFromDB: async () => {
                if (get().isLoadedFromDB) return; // Only merge once per session

                let user = useAuthStore.getState().user;
                if (!user) {
                    const { data } = await supabase.auth.getUser();
                    user = data.user;
                }
                if (!user) return;

                console.log("CartStore: Initial Fetching from DB...");
                try {
                    const { data, error } = await supabase
                        .from('cart_items')
                        .select('*')
                        .eq('user_id', user.id);

                    if (error) throw error;

                    if (data) {
                        const dbItems: CartItem[] = data.map(item => ({
                            id: item.id,
                            productId: isNaN(Number(item.product_id)) || item.product_id.includes('-') ? item.product_id : Number(item.product_id),
                            name: item.name,
                            price: item.price,
                            imageSrc: item.image_src,
                            color: item.color,
                            size: item.size,
                            quantity: item.quantity
                        }));

                        const localItems = get().items;
                        const dbIds = new Set(dbItems.map(i => i.id));
                        const uniqueLocalItems = localItems.filter(i => !dbIds.has(i.id));

                        const mergedItems = [...dbItems, ...uniqueLocalItems];
                        set({ items: mergedItems, isLoadedFromDB: true });

                        // If merging added anything used-facing, sync it back
                        if (uniqueLocalItems.length > 0) {
                            triggerSync(mergedItems);
                        }
                    } else {
                        set({ isLoadedFromDB: true });
                    }
                } catch (err) {
                    console.error("CartStore: DB fetch failed:", err);
                }
            }
        }),
        {
            name: 'menzohub-cart',
            partialize: (state) => ({ items: state.items }), // Don't persist UI state or init flag across storage, just items
        }
    )
);
