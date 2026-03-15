"use server";

import { createServerClient } from "@/lib/supabase-server";

export async function getDiagnosticInfo() {
    try {
        const supabase = await createServerClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        const info: any = {
            serverTime: new Date().toISOString(),
            auth: {
                userEmail: user?.email || null,
                userId: user?.id || null,
                error: authError?.message || null
            },
            tables: {}
        };

        // Check tables if user exists
        if (user) {
            const { data: wishlistData, error: wishlistError } = await supabase
                .from('wishlist_items')
                .select('*')
                .eq('user_id', user.id)
                .limit(5);

            info.tables.wishlist = {
                rowsFound: wishlistData?.length || 0,
                sample: wishlistData || [],
                error: wishlistError?.message || null
            };

            const { data: cartData, error: cartError } = await supabase
                .from('cart_items')
                .select('*')
                .eq('user_id', user.id)
                .limit(5);

            info.tables.cart = {
                rowsFound: cartData?.length || 0,
                sample: cartData || [],
                error: cartError?.message || null
            };
        }

        return { success: true, info };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
