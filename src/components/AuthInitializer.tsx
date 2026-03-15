"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";

export default function AuthInitializer() {
    const { initialize: initializeAuth, user } = useAuthStore();
    const fetchCartFromDB = useCartStore((state) => state.fetchFromDB);
    const fetchWishlistFromDB = useWishlistStore((state) => state.fetchFromDB);

    useEffect(() => {
        initializeAuth();
    }, [initializeAuth]);

    useEffect(() => {
        if (user) {
            fetchCartFromDB();
            fetchWishlistFromDB();
        }
    }, [user, fetchCartFromDB, fetchWishlistFromDB]);

    return null;
}
