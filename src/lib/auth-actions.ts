"use client";

import { supabase } from './supabase';

export async function signUp(email: string, password: string, fullName: string) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: fullName,
            },
        },
    });

    if (error) {
        return { success: false, error: error.message };
    }

    if (data.user) {
        // Create a profile record for the new user
        const { error: profileError } = await supabase
            .from('profiles')
            .insert([
                {
                    id: data.user.id,
                    email: email,
                    full_name: fullName,
                    is_admin: false
                }
            ]);

        if (profileError) {
            console.error("Error creating profile:", profileError);
            // We don't necessarily fail the whole signup if profile creation fails,
            // but we log it. In a real app, you might want more robust handling.
        }
    }

    return { success: true, user: data.user };
}

export async function signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        return { success: false, error: error.message };
    }

    return { success: true, user: data.user };
}

export async function signInWithGoogle() {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/account` : undefined
        }
    });

    if (error) {
        return { success: false, error: error.message };
    }

    return { success: true };
}

export async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
        return { success: false, error: error.message };
    }
    return { success: true };
}

export async function getUser() {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
}

export async function isAdmin() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    const { data, error } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .single();

    if (error || !data) return false;
    return data.is_admin;
}

export async function getAllUsers() {
    try {
        const isAdminUser = await isAdmin();
        if (!isAdminUser) throw new Error("Unauthorized");

        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .order('updated_at', { ascending: false });

        if (error) throw error;
        return { success: true, users: data };
    } catch (error: any) {
        console.error("Error fetching all users:", error);
        return { success: false, error: error.message || "Failed to fetch users." };
    }
}

export async function toggleAdminStatus(userId: string, currentStatus: boolean) {
    try {
        const isAdminUser = await isAdmin();
        if (!isAdminUser) throw new Error("Unauthorized");

        const { error } = await supabase
            .from('profiles')
            .update({ is_admin: !currentStatus })
            .eq('id', userId);

        if (error) throw error;
        return { success: true };
    } catch (error: any) {
        console.error("Error toggling admin status:", error);
        return { success: false, error: error.message || "Failed to update status." };
    }
}
