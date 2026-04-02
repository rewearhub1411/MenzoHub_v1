"use client";

import { products } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
    return (
        <div className="bg-background border-b border-zinc-900">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <h2 className="text-3xl font-black tracking-tighter text-foreground uppercase italic">Trendsetters</h2>
                        <p className="mt-2 text-sm text-text-secondary font-bold tracking-[0.2em] uppercase">Our latest arrivals, curated for the modern wardrobe.</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                    {products.slice(0, 4).map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
}
