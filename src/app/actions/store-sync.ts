"use server";

import { createServerClient } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";

export async function syncWishlist(productIds: (string | number)[]) {
    try {
        console.log("syncWishlist: Starting sync for items:", productIds);
        const supabase = await createServerClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError) {
            console.error("syncWishlist: Auth error", authError);
            return { success: false, error: `Auth Error: ${authError.message}` };
        }
        if (!user) {
            console.log("syncWishlist: No user found in session");
            return { success: false, error: "User not logged in" };
        }

        console.log("syncWishlist: Syncing for user:", user.email);

        // 1. Clear existing items for this user
        const { error: deleteError } = await supabase
            .from('wishlist_items')
            .delete()
            .eq('user_id', user.id);

        if (deleteError) {
            console.error("syncWishlist: Delete error", deleteError);
            throw deleteError;
        }

        // 2. Insert new items
        if (productIds.length > 0) {
            const inserts = productIds.map(id => ({
                user_id: user.id,
                product_id: id.toString()
            }));

            const { error: insertError } = await supabase
                .from('wishlist_items')
                .insert(inserts);

            if (insertError) {
                console.error("syncWishlist: Insert error", insertError);
                throw insertError;
            }
        }

        console.log("syncWishlist: Success");
        return { success: true };
    } catch (error: any) {
        console.error("Error syncing wishlist:", error);
        return { success: false, error: error.message };
    }
}

export async function getWishlist() {
    try {
        console.log("getWishlist: Fetching remote items...");
        const supabase = await createServerClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) return { success: false, error: "User not logged in" };

        const { data, error } = await supabase
            .from('wishlist_items')
            .select('product_id')
            .eq('user_id', user.id);

        if (error) throw error;

        // Try to return as numbers if they look like numbers, otherwise strings
        const items = data.map(item => {
            const id = item.product_id;
            return isNaN(Number(id)) || id.includes('-') ? id : Number(id);
        });

        console.log("getWishlist: Found items:", items.length);
        return { success: true, items };
    } catch (error: any) {
        console.error("Error fetching wishlist:", error);
        return { success: false, error: error.message };
    }
}

export async function syncCart(cartItems: any[]) {
    try {
        console.log("syncCart: Starting sync for", cartItems.length, "items");
        const supabase = await createServerClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError) {
            console.error("syncCart: Auth error", authError);
            return { success: false, error: `Auth Error: ${authError.message}` };
        }
        if (!user) {
            console.log("syncCart: No user found in session");
            return { success: false, error: "User not logged in" };
        }

        // 1. Clear existing items for this user
        const { error: deleteError } = await supabase
            .from('cart_items')
            .delete()
            .eq('user_id', user.id);

        if (deleteError) {
            console.error("syncCart: Delete error", deleteError);
            throw deleteError;
        }

        // 2. Insert new items
        if (cartItems.length > 0) {
            const inserts = cartItems.map(item => ({
                id: item.id,
                user_id: user.id,
                product_id: item.productId.toString(),
                name: item.name,
                price: item.price.toString(),
                image_src: item.imageSrc,
                color: item.color,
                size: item.size,
                quantity: item.quantity
            }));

            const { error: insertError } = await supabase
                .from('cart_items')
                .insert(inserts);

            if (insertError) {
                console.error("syncCart: Insert error", insertError);
                throw insertError;
            }
        }

        console.log("syncCart: Success");
        return { success: true };
    } catch (error: any) {
        console.error("Error syncing cart:", error);
        return { success: false, error: error.message };
    }
}

export async function getCart() {
    try {
        console.log("getCart: Fetching remote items...");
        const supabase = await createServerClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) return { success: false, error: "User not logged in" };

        const { data, error } = await supabase
            .from('cart_items')
            .select('*')
            .eq('user_id', user.id);

        if (error) throw error;

        const items = data.map(item => ({
            id: item.id,
            productId: isNaN(Number(item.product_id)) || item.product_id.includes('-') ? item.product_id : Number(item.product_id),
            name: item.name,
            price: item.price,
            imageSrc: item.image_src,
            color: item.color,
            size: item.size,
            quantity: item.quantity
        }));

        console.log("getCart: Found items:", items.length);
        return { success: true, items };
    } catch (error: any) {
        console.error("Error fetching cart:", error);
        return { success: false, error: error.message };
    }
}
