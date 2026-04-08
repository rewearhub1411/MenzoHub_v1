"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCartIcon, StarIcon } from "@heroicons/react/24/solid";
import { useEffect, useState } from "react";
import { getTrendingProducts } from "@/app/actions/products";
import { mapSupabaseProduct, Product } from "@/lib/products";

export default function TrendingProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const result = await getTrendingProducts();
      if (result.success && result.products && result.products.length > 0) {
        setProducts(result.products.map(mapSupabaseProduct));
      }
      setIsLoading(false);
    }
    load();
  }, []);

  // Don't render section if no trending products and not loading
  if (!isLoading && products.length === 0) return null;

  return (
    <section className="bg-section py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl text-foreground">Trending Now</h2>
            <p className="text-text-secondary">Our most-loved pieces, chosen by you.</p>
          </div>
          <Link href="/products" className="text-sm font-bold uppercase tracking-widest text-primary hover:underline underline-offset-8">
            Shop Collection
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            [1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[3/5] rounded-2xl bg-card animate-pulse border border-border" />
            ))
          ) : (
            products.map((product) => {
              const numericPrice = typeof product.price === 'number' ? product.price : parseInt(String(product.price).replace(/[^\d]/g, '')) || 0;
              const numericOriginal = product.original_price
                ? (typeof product.original_price === 'number' ? product.original_price : parseInt(String(product.original_price).replace(/[^\d]/g, '')) || 0)
                : 0;

              return (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="group relative flex flex-col bg-card rounded-2xl overflow-hidden border border-border transition-all hover:shadow-2xl hover:shadow-primary/5"
                >
                  {/* Image */}
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={product.imageSrc}
                      alt={product.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {product.discount && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-primary px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white rounded-full">
                          {product.discount}
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-4 right-4 translate-y-12 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 bg-white text-black p-3 rounded-full shadow-xl hover:bg-primary hover:text-primary">
                      <ShoppingCartIcon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4 sm:p-6 space-y-3">
                    <h3 className="font-bold text-foreground group-hover:text-primary transition-colors text-sm sm:text-base truncate">{product.name}</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg sm:text-xl font-black text-foreground">₹{numericPrice.toLocaleString()}</span>
                      {numericOriginal > 0 && numericOriginal > numericPrice && (
                        <span className="text-xs sm:text-sm font-medium text-text-secondary line-through">₹{numericOriginal.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
