"use server";

import { createServerClient } from "@/lib/supabase-server";
import { isAdminServer } from "@/lib/auth-server";
import { revalidatePath } from "next/cache";

export async function getProducts() {
    try {
        const supabase = await createServerClient(false);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return { success: true, products: data };
    } catch (error: any) {
        console.error("Error fetching products:", error);
        return { success: false, error: error.message || "Failed to fetch products." };
    }
}

export async function getProduct(productId: string) {
    try {
        const supabase = await createServerClient(false);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('id', productId)
            .single();

        if (error) throw error;
        return { success: true, product: data };
    } catch (error: any) {
        console.error("Error fetching product:", error);
        return { success: false, error: error.message || "Failed to fetch product." };
    }
}

export async function addProduct(productData: any) {
    try {
        const isAdmin = await isAdminServer();
        if (!isAdmin) throw new Error("Unauthorized");

        const supabase = await createServerClient();
        const { data, error } = await supabase
            .from('products')
            .insert([productData])
            .select()
            .single();

        if (error) throw error;

        revalidatePath('/products');
        revalidatePath('/');
        revalidatePath('/admin/products');

        return { success: true, product: data };
    } catch (error: any) {
        console.error("Error adding product:", error);
        return { success: false, error: error.message || "Failed to add product." };
    }
}

export async function updateProduct(productId: string, productData: any) {
    try {
        const isAdmin = await isAdminServer();
        if (!isAdmin) throw new Error("Unauthorized");

        const supabase = await createServerClient();
        const { data, error } = await supabase
            .from('products')
            .update(productData)
            .eq('id', productId)
            .select()
            .single();

        if (error) throw error;

        revalidatePath('/products');
        revalidatePath(`/product/${productId}`);
        revalidatePath('/');
        revalidatePath('/admin/products');

        return { success: true, product: data };
    } catch (error: any) {
        console.error("Error updating product:", error);
        return { success: false, error: error.message || "Failed to update product." };
    }
}

export async function deleteProduct(productId: string) {
    try {
        const isAdmin = await isAdminServer();
        if (!isAdmin) throw new Error("Unauthorized");

        const supabase = await createServerClient();
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', productId);

        if (error) throw error;

        revalidatePath('/products');
        revalidatePath('/');
        revalidatePath('/admin/products');

        return { success: true };
    } catch (error: any) {
        console.error("Error deleting product:", error);
        return { success: false, error: error.message || "Failed to delete product." };
    }
}

export async function uploadProductImage(formData: FormData) {
    try {
        const isAdmin = await isAdminServer();
        if (!isAdmin) throw new Error("Unauthorized");

        const file = formData.get('file') as File;
        if (!file) throw new Error("No file provided");

        const supabase = await createServerClient();

        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`; // Upload directly to bucket root

        const { data, error } = await supabase.storage
            .from('product-images')
            .upload(filePath, file);

        if (error) throw error;

        const { data: { publicUrl } } = supabase.storage
            .from('product-images')
            .getPublicUrl(filePath);

        return { success: true, publicUrl };
    } catch (error: any) {
        console.error("Error uploading image:", error);
        return { success: false, error: error.message || "Failed to upload image." };
    }
}

export async function addProducts(productsData: any[]) {
    try {
        const isAdmin = await isAdminServer();
        if (!isAdmin) throw new Error("Unauthorized");

        const supabase = await createServerClient();
        const { data, error } = await supabase
            .from('products')
            .insert(productsData)
            .select();

        if (error) throw error;

        revalidatePath('/products');
        revalidatePath('/');
        revalidatePath('/admin/products');

        return { success: true, products: data };
    } catch (error: any) {
        console.error("Error batch adding products:", error);
        return { success: false, error: error.message || "Failed to add products." };
    }
}

export async function getTrendingProducts() {
    try {
        const supabase = await createServerClient(false);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .eq('is_trending', true)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return { success: true, products: data };
    } catch (error: any) {
        console.error("Error fetching trending products:", error);
        return { success: false, error: error.message || "Failed to fetch trending products." };
    }
}

export async function toggleTrending(productId: string, isTrending: boolean) {
    try {
        const isAdmin = await isAdminServer();
        if (!isAdmin) throw new Error("Unauthorized");

        const supabase = await createServerClient();
        const { data, error } = await supabase
            .from('products')
            .update({ is_trending: isTrending })
            .eq('id', productId)
            .select()
            .single();

        if (error) throw error;

        revalidatePath('/');
        revalidatePath('/admin/products');

        return { success: true, product: data };
    } catch (error: any) {
        console.error("Error toggling trending:", error);
        return { success: false, error: error.message || "Failed to toggle trending status." };
    }
}
