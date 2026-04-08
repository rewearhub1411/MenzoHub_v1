"use server";

import { createServerClient } from "@/lib/supabase-server";
import { isAdminServer } from "@/lib/auth-server";
import { revalidatePath } from "next/cache";

export async function getReviews() {
    try {
        const supabase = await createServerClient(false);
        const { data, error } = await supabase
            .from('reviews')
            .select('*')
            .eq('is_visible', true)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return { success: true, reviews: data };
    } catch (error: any) {
        console.error("Error fetching reviews:", error);
        return { success: false, error: error.message || "Failed to fetch reviews." };
    }
}

export async function addReview(reviewData: {
    name: string;
    content: string;
    rating: number;
    source?: string;
}) {
    try {
        const isAdmin = await isAdminServer();
        if (!isAdmin) throw new Error("Unauthorized");

        const supabase = await createServerClient();
        const { data, error } = await supabase
            .from('reviews')
            .insert([{ ...reviewData, is_visible: true }])
            .select()
            .single();

        if (error) throw error;

        revalidatePath('/');
        return { success: true, review: data };
    } catch (error: any) {
        console.error("Error adding review:", error);
        return { success: false, error: error.message || "Failed to add review." };
    }
}

export async function deleteReview(reviewId: string) {
    try {
        const isAdmin = await isAdminServer();
        if (!isAdmin) throw new Error("Unauthorized");

        const supabase = await createServerClient();
        const { error } = await supabase
            .from('reviews')
            .delete()
            .eq('id', reviewId);

        if (error) throw error;

        revalidatePath('/');
        return { success: true };
    } catch (error: any) {
        console.error("Error deleting review:", error);
        return { success: false, error: error.message || "Failed to delete review." };
    }
}

export async function toggleReviewVisibility(reviewId: string, isVisible: boolean) {
    try {
        const isAdmin = await isAdminServer();
        if (!isAdmin) throw new Error("Unauthorized");

        const supabase = await createServerClient();
        const { data, error } = await supabase
            .from('reviews')
            .update({ is_visible: isVisible })
            .eq('id', reviewId)
            .select()
            .single();

        if (error) throw error;

        revalidatePath('/');
        return { success: true, review: data };
    } catch (error: any) {
        console.error("Error toggling review:", error);
        return { success: false, error: error.message || "Failed to toggle review." };
    }
}
