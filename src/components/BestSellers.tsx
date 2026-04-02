import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function BestSellers() {
    // For now, let's filter by isFeatured or just take the top ones by salesCount
    const bestSellers = products
        .slice()
        .sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0))
        .slice(0, 4);

    return (
        <section className="bg-background px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:mx-auto lg:px-8 border-b border-zinc-900">
            <div className="">
                <div className="sm:flex sm:items-baseline sm:justify-between mb-10 text-center sm:text-left">
                    <div>
                        <h2 className="text-3xl font-black tracking-tighter text-foreground uppercase italic sm:text-4xl">
                            Best Sellers
                        </h2>
                        <p className="mt-2 text-sm text-text-secondary font-bold tracking-[0.2em] uppercase">The pieces you love most, back in stock.</p>
                    </div>
                    <Link
                        href="/products"
                        className="hidden sm:block text-sm font-black text-text-secondary hover:text-primary transition-colors uppercase tracking-[0.2em]"
                    >
                        View all <span aria-hidden="true">&rarr;</span>
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                    {bestSellers.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-6 sm:hidden">
                    <Link
                        href="/products"
                        className="block text-sm font-black text-text-secondary hover:text-primary transition-colors uppercase tracking-[0.2em]"
                    >
                        View all products <span aria-hidden="true">&rarr;</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
