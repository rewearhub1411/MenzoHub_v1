"use server";

import { supabase } from "@/lib/supabase";
import { isAdminServer } from "@/lib/auth-server";

export async function getDashboardStats() {
    try {
        const isAdminUser = await isAdminServer();
        if (!isAdminUser) throw new Error("Unauthorized");

        // 1. Fetch Total Revenue & Total Orders
        const { data: orders, error: ordersError } = await supabase
            .from('orders')
            .select('id, final_amount, total_amount, status, created_at');

        if (ordersError) throw ordersError;

        const totalOrders = orders?.length || 0;
        const totalRevenue = orders?.reduce((sum, order) => {
            // Use final_amount if available, otherwise total_amount
            return sum + (order.final_amount || order.total_amount || 0);
        }, 0) || 0;

        // 2. Fetch Total Customers (count of non-admin profiles)
        const { count: customerCount, error: customerError } = await supabase
            .from('profiles')
            .select('*', { count: 'exact', head: true })
            .eq('is_admin', false);

        if (customerError) throw customerError;

        // 3. Calculate Average Order Value
        const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

        // 4. Fetch Recent Sales (last 5)
        const { data: recentSales, error: salesError } = await supabase
            .from('orders')
            .select(`
                id,
                total_amount,
                final_amount,
                created_at,
                profiles (
                    full_name
                )
            `)
            .order('created_at', { ascending: false })
            .limit(5);

        if (salesError) throw salesError;

        // 5. Fetch Inventory Alerts (products with stock < 5)
        // Note: Our current schema might not have 'stock' yet, 
        // we'll check profiles/products table. If it's missing, we'll return empty.
        const { data: lowStockProducts, error: stockError } = await supabase
            .from('products')
            .select('id, name, stock_quantity, image_url')
            .lt('stock_quantity', 5)
            .limit(3);

        return {
            success: true,
            stats: {
                totalRevenue,
                totalOrders,
                totalCustomers: customerCount || 0,
                avgOrderValue,
            },
            recentSales: recentSales?.map(sale => ({
                id: sale.id,
                customerName: (sale.profiles as any)?.full_name || "Guest",
                amount: sale.final_amount || sale.total_amount,
                time: sale.created_at
            })) || [],
            lowStockProducts: stockError ? [] : lowStockProducts || []
        };

    } catch (error: any) {
        console.error("Error fetching dashboard stats:", error);
        return { success: false, error: error.message };
    }
}
