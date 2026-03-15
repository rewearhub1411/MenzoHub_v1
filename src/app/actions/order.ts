"use server";

import { supabase } from "@/lib/supabase";
import { isAdmin } from "@/lib/auth-actions";

export async function createOrder(
    formData: FormData,
    cartItems: any[],
    orderTotalDetails: { subtotal: number, shipping: number, total: number },
    userId: string | null = null
) {
    try {

        const email = formData.get('email-address') as string;
        const fullName = formData.get('full-name') as string;
        const address = formData.get('address') as string;
        const city = formData.get('city') as string;
        const state = formData.get('state') as string;
        const postalCode = formData.get('postal-code') as string;
        const phone = formData.get('phone') as string;

        // 1. Insert into Orders Table
        const { data: orderData, error: orderError } = await supabase
            .from('orders')
            .insert([
                {
                    user_id: userId,
                    email,
                    full_name: fullName,
                    address,
                    city,
                    state,
                    postal_code: postalCode,
                    phone,
                    subtotal: orderTotalDetails.subtotal,
                    shipping: orderTotalDetails.shipping,
                    total: orderTotalDetails.total,
                    total_amount: orderTotalDetails.total,
                    status: 'pending'
                }
            ])
            .select()
            .single();

        if (orderError) throw orderError;

        // 2. Prepare Order Items
        const orderItemsToInsert = cartItems.map((item) => ({
            order_id: orderData.id,
            product_id: item.productId.toString(),
            name: item.name,
            product_name: item.name,
            color: item.color,
            size: item.size,
            quantity: item.quantity,
            price: parseFloat(item.price.replace("₹", "").replace(/,/g, ""))
        }));

        // 3. Insert into Order Items Table
        const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItemsToInsert);

        if (itemsError) {
            // Rollback order
            await supabase.from('orders').delete().eq('id', orderData.id);
            throw itemsError;
        }

        return { success: true, orderId: orderData.id };
    } catch (error: any) {
        console.error("Error creating order:", error);
        return { success: false, error: error.message || "Failed to create order. Please try again." };
    }
}

export async function getUserOrders(userId: string) {
    try {
        const { data, error } = await supabase
            .from('orders')
            .select(`
                *,
                order_items (*)
            `)
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;

        return { success: true, orders: data };
    } catch (error: any) {
        console.error("Error fetching user orders:", error);
        return { success: false, error: error.message || "Failed to fetch orders." };
    }
}

export async function getAllOrders() {
    try {
        const isAdminUser = await isAdmin();
        if (!isAdminUser) throw new Error("Unauthorized");

        const { data, error } = await supabase
            .from('orders')
            .select(`
                *,
                order_items (*)
            `)
            .order('created_at', { ascending: false });

        if (error) throw error;

        return { success: true, orders: data };
    } catch (error: any) {
        console.error("Error fetching all orders:", error);
        return { success: false, error: error.message || "Failed to fetch orders." };
    }
}

export async function updateOrderStatus(orderId: string, status: string) {
    try {
        const isAdminUser = await isAdmin();
        if (!isAdminUser) throw new Error("Unauthorized");

        const { error } = await supabase
            .from('orders')
            .update({ status })
            .eq('id', orderId);

        if (error) throw error;

        return { success: true };
    } catch (error: any) {
        console.error("Error updating order status:", error);
        return { success: false, error: error.message || "Failed to update status." };
    }
}
