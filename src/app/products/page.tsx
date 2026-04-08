"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products as fallbackProducts, Product, mapSupabaseProduct } from "@/lib/products";
import { getProducts } from "@/app/actions/products";
import { useWishlistStore } from "@/store/wishlistStore";
import {
    FunnelIcon,
    MagnifyingGlassIcon,
    XMarkIcon
} from "@heroicons/react/24/outline";
import ProductCard from "@/components/ProductCard";

const sortOptions = [
    { name: "Newest", value: "newest" },
    { name: "Price: Low to High", value: "price-low-high" },
    { name: "Price: High to Low", value: "price-high-low" },
];


function ProductsContent() {
    const searchParams = useSearchParams();
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
    const [sortBy, setSortBy] = useState("newest");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const categoryParam = searchParams.get("category");

    useEffect(() => {
        async function loadProducts() {
            setIsLoading(true);
            const result = await getProducts();
            if (result.success && result.products && result.products.length > 0) {
                setAllProducts(result.products.map(mapSupabaseProduct));
            } else {
                // Fallback to static data if Supabase is empty or fails (for development)
                setAllProducts(fallbackProducts);
            }
            setIsLoading(false);
        }
        loadProducts();
    }, []);

    // Pre-select category from URL param once products are loaded
    useEffect(() => {
        if (categoryParam && allProducts.length > 0) {
            const matched = allProducts.find(
                p => p.category?.trim().toLowerCase() === categoryParam.toLowerCase()
            );
            if (matched) {
                setSelectedCategory(matched.category.trim().toUpperCase());
            }
        }
    }, [categoryParam, allProducts]);

    // Derive dynamic categories from loaded products
    const dynamicCategories = useMemo(() => {
        const cats = Array.from(new Set(allProducts.map(p => p.category?.trim().toUpperCase()).filter(Boolean)));
        return ["All", ...cats];
    }, [allProducts]);

    // Filtering logic
    const filteredProducts = useMemo(() => {
        let result = [...allProducts];

        // Search filter
        if (searchQuery) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        // Category filter
        if (selectedCategory !== "All") {
            result = result.filter(p => p.category?.trim().toUpperCase() === selectedCategory);
        }

        // Sorting
        if (sortBy === "price-low-high") {
            result.sort((a, b) => {
                const getPrice = (p: string | number) => typeof p === 'number' ? p : parseInt(p.replace(/[^\d]/g, '')) || 0;
                return getPrice(a.price) - getPrice(b.price);
            });
        } else if (sortBy === "price-high-low") {
            result.sort((a, b) => {
                const getPrice = (p: string | number) => typeof p === 'number' ? p : parseInt(p.replace(/[^\d]/g, '')) || 0;
                return getPrice(b.price) - getPrice(a.price);
            });
        }

        return result;
    }, [allProducts, searchQuery, selectedCategory, sortBy]);

    return (
        <div className="bg-background min-h-screen">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Page Header */}
                <div className="flex items-baseline justify-between border-b border-border pb-6 pt-4">
                    <h1 className="text-4xl font-black tracking-tighter text-foreground uppercase italic">
                        {selectedCategory === "All" ? "Collection" : selectedCategory}
                    </h1>

                    <div className="flex items-center gap-4">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="text-[10px] font-black uppercase tracking-widest text-text-secondary bg-transparent border-none focus:ring-0 cursor-pointer outline-none italic"
                        >
                            {sortOptions.map((option) => (
                                <option key={option.value} value={option.value} className="bg-card text-foreground">
                                    {option.name}
                                </option>
                            ))}
                        </select>
                        <button
                            type="button"
                            className="p-2 ml-4 text-text-secondary hover:text-foreground transition-colors sm:ml-6 lg:hidden"
                            onClick={() => setIsFilterOpen(true)}
                        >
                            <FunnelIcon className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <section aria-labelledby="products-heading" className="pb-24 pt-6">
                    <h2 id="products-heading" className="sr-only">Products</h2>

                    <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
                        {/* Desktop Filters (Sidebar) */}
                        <form className="hidden lg:block space-y-8">
                            <div>
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-6 italic">Categories</h3>
                                <div className="space-y-3">
                                    {dynamicCategories.map((category) => (
                                        <button
                                            key={category}
                                            type="button"
                                            onClick={() => setSelectedCategory(category)}
                                            className={`${selectedCategory === category
                                                ? "text-primary font-black italic scale-105"
                                                : "text-text-secondary font-bold hover:text-foreground"
                                                } text-[11px] uppercase tracking-widest transition-all w-full text-left py-1 flex items-center gap-2`}
                                        >
                                            {selectedCategory === category && <div className="h-1 w-4 bg-primary" />}
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8 border-t border-border">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-6 italic">Search</h3>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="TYPE TO SEARCH..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full rounded-2xl bg-card py-3 pl-11 pr-4 text-[10px] font-black uppercase tracking-widest text-foreground focus:ring-0 transition-all outline-none border border-border focus:border-primary"
                                    />
                                    <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
                                </div>
                            </div>
                        </form>

                        {/* Product Grid */}
                        <div className="lg:col-span-3">
                            {isLoading ? (
                                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                                    {[1, 2, 3, 4, 5, 6].map(i => (
                                        <div key={i} className="aspect-[4/5] rounded-3xl bg-card animate-pulse border border-border" />
                                    ))}
                                </div>
                            ) : filteredProducts.length > 0 ? (
                                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                                    {filteredProducts.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <div className="py-20 text-center">
                                    <p className="text-text-secondary font-black uppercase tracking-[0.2em] italic text-xs">No products found matching your current filters.</p>
                                    <button
                                        onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                                        className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-foreground border-b-2 border-white pb-1 hover:text-primary hover:border-primary transition-colors italic"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </div>

            {/* Mobile Filter Drawer */}
            {isFilterOpen && (
                <div className="fixed inset-0 z-50 flex">
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                        onClick={() => setIsFilterOpen(false)}
                    />
                    <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-card py-4 pb-12 shadow-2xl border-l border-border">
                        <div className="flex items-center justify-between px-6 pb-6 border-b border-border">
                            <h2 className="text-xl font-black italic uppercase text-foreground tracking-tighter">Filters</h2>
                            <button
                                type="button"
                                className="p-2 rounded-full hover:bg-card transition-colors"
                                onClick={() => setIsFilterOpen(false)}
                            >
                                <XMarkIcon className="h-6 w-6 text-text-secondary" />
                            </button>
                        </div>
                        <div className="px-6 py-8 space-y-8">
                            <div>
                                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-6 italic">Categories</h3>
                                <div className="grid grid-cols-1 gap-2">
                                    {dynamicCategories.map(cat => (
                                        <button
                                            key={cat}
                                            onClick={() => { setSelectedCategory(cat); setIsFilterOpen(false); }}
                                            className={`text-left py-3 px-4 rounded-2xl text-[10px] font-black uppercase tracking-widest ${selectedCategory === cat ? 'bg-primary text-white italic' : 'text-text-secondary hover:bg-card transition-colors'}`}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function ProductsPage() {
    return (
        <Suspense fallback={
            <div className="flex min-h-screen items-center justify-center bg-background">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-primary" />
            </div>
        }>
            <ProductsContent />
        </Suspense>
    );
}

