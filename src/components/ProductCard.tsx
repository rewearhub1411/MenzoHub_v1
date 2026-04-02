"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { HeartIcon, ShoppingBagIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartIconSolid } from "@heroicons/react/24/solid";

interface ProductCardProps {
    product: Product;
    showRemove?: boolean;
    onRemove?: (id: number) => void;
}

export default function ProductCard({ product, showRemove = false, onRemove }: ProductCardProps) {
    const { toggleWishlist, items: wishlistItems } = useWishlistStore();
    const { addItem, openCart } = useCartStore();

    const isWishlisted = wishlistItems.includes(product.id as any);

    const handleQuickAdd = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        const allColors = product.colors || [];
        const allSizes = product.sizes || [];

        const firstColor = allColors[0]?.name || 'Default';
        const firstSize = allSizes[0]?.name || 'OS';
        const price = allSizes[0]?.price || product.price;

        addItem({
            id: `${product.id}-${firstSize}-${firstColor}`,
            productId: Number(product.id),
            name: product.name,
            price: String(price),
            imageSrc: product.imageSrc,
            color: firstColor,
            size: firstSize,
        });
        openCart();
    };

    const handleWishlistToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product.id as any);
    };

    return (
        <div className="group relative flex flex-col">
            {/* Image Container */}
            <Link href={`/product/${product.id}`} className="block relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-card border border-zinc-900 shadow-sm transition-all duration-500 ease-in-out">
                <Image
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    fill
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-110"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Badges */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {(product.salesCount || 0) > 1500 && (
                        <span className="bg-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-[0_0_15px_rgba(216,0,0,0.5)] italic">
                            Popular
                        </span>
                    )}
                </div>

                {/* Quick Add Button - Appears on Hover */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 w-[85%]">
                    <button
                        onClick={handleQuickAdd}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-xs font-black uppercase tracking-[0.2em] italic text-white hover:bg-red-700 hover:scale-105 transition-all shadow-lg shadow-red-900/20"
                    >
                        <ShoppingBagIcon className="h-4 w-4" />
                        Quick Add
                    </button>
                </div>

                {/* Wishlist Toggle */}
                <button
                    onClick={handleWishlistToggle}
                    className="absolute top-4 left-4 p-2.5 rounded-full bg-black/50 backdrop-blur-md shadow-sm hover:scale-110 hover:bg-black/80 transition-all active:scale-95 z-20 border border-border"
                >
                    {isWishlisted ? (
                        <HeartIconSolid className="h-5 w-5 text-primary" />
                    ) : (
                        <HeartIcon className="h-5 w-5 text-foreground" />
                    )}
                </button>
            </Link>

            {/* Content info */}
            <div className="mt-5 flex flex-col gap-1">
                <div className="flex justify-between items-start">
                    <h3 className="text-sm font-black text-foreground uppercase tracking-tighter group-hover:text-primary transition-colors italic">
                        <Link href={`/product/${product.id}`}>
                            {product.name}
                        </Link>
                    </h3>
                    <p className="text-sm font-black text-foreground tracking-tighter">
                        ₹{Number(product.price).toLocaleString()}
                    </p>
                </div>
                <div className="flex items-center justify-between">
                    <p className="text-[10px] text-text-secondary font-black tracking-[0.2em] uppercase">{product.category}</p>
                    {showRemove && onRemove && (
                        <button
                            onClick={() => onRemove(product.id as any)}
                            className="text-[10px] font-black text-zinc-600 hover:text-primary transition-colors uppercase tracking-[0.2em]"
                        >
                            Remove
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
