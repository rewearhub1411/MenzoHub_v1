"use server";

import { createServerClient } from "@/lib/supabase-server";

export async function checkDBHealth() {
    try {
        const supabase = await createServerClient();

        const results: any = {};

        // Check profiles
        const { error: profileError } = await supabase.from('profiles').select('count', { count: 'exact', head: true });
        results.profiles = profileError ? `Error: ${profileError.message}` : "OK";

        // Check wishlist_items
        const { error: wishlistError } = await supabase.from('wishlist_items').select('count', { count: 'exact', head: true });
        results.wishlist_items = wishlistError ? `Error: ${wishlistError.message}` : "OK";

        // Check cart_items
        const { error: cartError } = await supabase.from('cart_items').select('count', { count: 'exact', head: true });
        results.cart_items = cartError ? `Error: ${cartError.message}` : "OK";

        // Check Auth User
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        results.authenticated_user = user ? user.email : (authError ? `Error: ${authError.message}` : "Not logged in (on server)");

        return results;
    } catch (err: any) {
        return { error: err.message };
    }
}
