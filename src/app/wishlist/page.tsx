"use client";

import { useState, useEffect } from "react";
import Link from "next/image";
import NextLink from "next/link";
import { useWishlistStore } from "@/store/wishlistStore";
import { products, mapSupabaseProduct, type Product } from "@/lib/products";
import { getProducts } from "@/app/actions/products";
import ProductCard from "@/components/ProductCard";
import { HeartIcon as HeartOutline, ArrowRightIcon } from "@heroicons/react/24/outline";

export default function WishlistPage() {
    const { items: wishlistIds, removeFromWishlist, clearWishlist } = useWishlistStore();
    const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isHydrated, setIsHydrated] = useState(false);

    // Initial hydration
    useEffect(() => {
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        if (!isHydrated) return;

        const loadProducts = async () => {
            setIsLoading(true);
            try {
                // Get static products
                const staticProducts = products.filter(p => wishlistIds.includes(p.id));

                // Identify UUIDs (dynamic products)
                const uuidIds = wishlistIds.filter(id => id.toString().includes('-'));

                let dynamicProducts: Product[] = [];
                if (uuidIds.length > 0) {
                    const res = await getProducts(); // Get all products for simplicity in small collection
                    if (res.success && res.products) {
                        dynamicProducts = res.products
                            .filter((sp: any) => uuidIds.includes(sp.id))
                            .map(mapSupabaseProduct);
                    }
                }

                setWishlistProducts([...staticProducts, ...dynamicProducts]);
            } catch (err) {
                console.error("Error loading wishlist products:", err);
            } finally {
                setIsLoading(false);
            }
        };

        loadProducts();
    }, [wishlistIds, isHydrated]);

    if (!isHydrated || (isLoading && wishlistIds.length > 0)) {
        return (
            <div className="bg-background min-h-screen flex items-center justify-center">
                <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="bg-background min-h-screen">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between border-b border-border pb-8 mb-12 flex-wrap gap-4">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-foreground uppercase italic">My Wishlist</h1>
                        <p className="mt-2 text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em] italic">Items you've saved for later.</p>
                    </div>
                    {wishlistProducts.length > 0 && (
                        <button
                            onClick={clearWishlist}
                            className="text-[10px] font-black text-text-secondary hover:text-primary transition-colors uppercase tracking-[0.2em] italic"
                        >
                            Clear All
                        </button>
                    )}
                </div>

                {wishlistProducts.length > 0 ? (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-x-8">
                        {wishlistProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                showRemove={true}
                                onRemove={(id) => removeFromWishlist(id)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 bg-card rounded-3xl border-2 border-dashed border-border">
                        <div className="mx-auto h-12 w-12 text-zinc-800 mb-4">
                            <HeartOutline className="h-12 w-12" />
                        </div>
                        <h2 className="text-xl font-black text-foreground uppercase italic tracking-tighter">Your wishlist is empty</h2>
                        <p className="mt-2 text-text-secondary font-bold uppercase tracking-[0.2em] text-[10px] italic">Explore our collection and save your favorite items here.</p>
                        <NextLink
                            href="/products"
                            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-[11px] font-black text-white hover:bg-red-700 hover:-translate-y-0.5 shadow-lg active:scale-95 transition-all uppercase tracking-[0.2em] italic"
                        >
                            Shop Collection
                            <ArrowRightIcon className="h-4 w-4" />
                        </NextLink>
                    </div>
                )}
            </div>
        </div>
    );
}
