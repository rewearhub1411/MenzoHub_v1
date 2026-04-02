"use client";

import { useEffect, useState } from "react";
import { Product, mapSupabaseProduct } from "@/lib/products";
import { getProducts } from "@/app/actions/products";
import ProductCard from "./ProductCard";

interface RelatedProductsProps {
    currentProductId: string | number;
    category: string;
}

export default function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
    const [related, setRelated] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadRelated() {
            setIsLoading(true);
            const result = await getProducts();
            if (result.success && result.products) {
                // Filter by category and exclude current product
                const filtered = result.products
                    .filter((p: any) => p.category === category && p.id.toString() !== currentProductId.toString())
                    .slice(0, 4)
                    .map(mapSupabaseProduct);

                setRelated(filtered);
            }
            setIsLoading(false);
        }
        loadRelated();
    }, [category, currentProductId]);

    if (!isLoading && related.length === 0) return null;

    return (
        <section className="mt-24 border-t border-zinc-100 dark:border-border pt-16">
            <div className="flex items-center justify-between mb-10">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter text-zinc-900 dark:text-foreground">
                    You Might Also Like
                </h2>
                <div className="h-0.5 flex-1 mx-8 bg-zinc-100 dark:bg-zinc-800" />
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                {isLoading ? (
                    [1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-[4/5] rounded-3xl bg-zinc-100 dark:bg-card animate-pulse" />
                    ))
                ) : (
                    related.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                )}
            </div>
        </section>
    );
}
