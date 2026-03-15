import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from './authStore';

interface WishlistState {
    items: (number | string)[]; // Array of product IDs (number or UUID)
    isLoadedFromDB: boolean;
    addToWishlist: (productId: number | string) => Promise<void>;
    removeFromWishlist: (productId: number | string) => Promise<void>;
    toggleWishlist: (productId: number | string) => Promise<void>;
    isInWishlist: (productId: number | string) => boolean;
    clearWishlist: () => Promise<void>;
    fetchFromDB: () => Promise<void>;
}

// Queueing mechanism to prevent race conditions
let pendingWishlistSync: (number | string)[] | null = null;
let isSyncing = false;

const processSyncQueue = async () => {
    if (isSyncing || pendingWishlistSync === null) return;

    const itemsToSync = [...pendingWishlistSync];
    pendingWishlistSync = null;
    isSyncing = true;

    try {
        let user = useAuthStore.getState().user;
        if (!user) {
            const { data } = await supabase.auth.getUser();
            user = data.user;
        }

        if (!user) {
            console.log("WishlistSync: Skip - No user");
            return;
        }

        console.log(`WishlistSync: Syncing ${itemsToSync.length} items to DB...`);

        // 1. Delete existing
        await supabase.from('wishlist_items').delete().eq('user_id', user.id);

        // 2. Insert new
        if (itemsToSync.length > 0) {
            // Uniquify and sanitize
            const uniqueIds = Array.from(new Set(itemsToSync.filter(id => id !== null && id !== undefined).map(id => id.toString())));

            if (uniqueIds.length > 0) {
                const inserts = uniqueIds.map(idStr => ({
                    user_id: user.id,
                    product_id: idStr
                }));
                const { error } = await supabase.from('wishlist_items').insert(inserts);
                if (error) console.error("WishlistSync: Insert error", error.message);
                else console.log("WishlistSync: Success ✅");
            }
        } else {
            console.log("WishlistSync: Emptied in DB ✅");
        }
    } catch (err) {
        console.error("WishlistSync: Unexpected error", err);
    } finally {
        isSyncing = false;
        if (pendingWishlistSync !== null) {
            processSyncQueue();
        }
    }
};

const triggerSync = (items: (number | string)[]) => {
    pendingWishlistSync = items;
    processSyncQueue();
};

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],
            isLoadedFromDB: false,

            addToWishlist: async (productId) => {
                const { items } = get();
                if (productId === undefined || productId === null) return;
                const cleanId = typeof productId === 'number' && isNaN(productId) ? null : productId;
                if (!cleanId) return;

                if (items.includes(cleanId)) return;

                const newItems = [...items, cleanId];
                set({ items: newItems });
                triggerSync(newItems);
            },

            removeFromWishlist: async (productId) => {
                const { items } = get();
                const newItems = items.filter(id => id !== productId);
                set({ items: newItems });
                triggerSync(newItems);
            },

            toggleWishlist: async (productId) => {
                const { items } = get();
                if (items.includes(productId)) {
                    await get().removeFromWishlist(productId);
                } else {
                    await get().addToWishlist(productId);
                }
            },

            isInWishlist: (productId) => {
                return get().items.includes(productId);
            },

            clearWishlist: async () => {
                set({ items: [] });
                triggerSync([]);
            },

            fetchFromDB: async () => {
                if (get().isLoadedFromDB) return;

                let user = useAuthStore.getState().user;
                if (!user) {
                    const { data } = await supabase.auth.getUser();
                    user = data.user;
                }
                if (!user) return;

                console.log("WishlistStore: Initial Fetching from DB...");
                try {
                    const { data, error } = await supabase
                        .from('wishlist_items')
                        .select('product_id')
                        .eq('user_id', user.id);

                    if (error) throw error;

                    if (data) {
                        const dbItems = data.map(item => {
                            const id = item.product_id;
                            return isNaN(Number(id)) || id.includes('-') ? id : Number(id);
                        });

                        const localItems = get().items;
                        const mergedItems = Array.from(new Set([...dbItems, ...localItems])).filter(id => id !== null);

                        set({ items: mergedItems, isLoadedFromDB: true });

                        if (mergedItems.length > dbItems.length) {
                            triggerSync(mergedItems);
                        }
                    } else {
                        set({ isLoadedFromDB: true });
                    }
                } catch (err) {
                    console.error("WishlistStore: DB fetch failed:", err);
                }
            }
        }),
        {
            name: 'menzohub-wishlist',
            partialize: (state) => ({ items: state.items }),
        }
    )
);
