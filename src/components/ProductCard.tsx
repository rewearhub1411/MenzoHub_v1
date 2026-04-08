"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { HeartIcon, ShoppingBagIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartIconSolid } from "@heroicons/react/24/solid";
import { useRouter } from "next/navigation";

interface ProductCardProps {
    product: Product;
    showRemove?: boolean;
    onRemove?: (id: number) => void;
}

export default function ProductCard({ product, showRemove = false, onRemove }: ProductCardProps) {
    const { toggleWishlist, items: wishlistItems } = useWishlistStore();
    const { addItem } = useCartStore();
    const router = useRouter();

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
        router.push('/cart');
    };

    const handleWishlistToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product.id as any);
    };

    return (
        <div className="group relative flex flex-col">
            {/* Image Container */}
            <Link href={`/product/${product.id}`} className="block relative aspect-[4/5] w-full overflow-hidden bg-zinc-100 transition-all duration-500 ease-in-out group">
                {product.imageSrc ? (
                    <Image
                        src={product.imageSrc}
                        alt={product.imageAlt || product.name}
                        fill
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
                    />
                ) : (
                    <div className="h-full w-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-400">
                        No Image
                    </div>
                )}

                {/* Overlay Gradient for Quick Add visibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Wishlist Toggle (Top Right, Subtle) */}
                <button
                    onClick={handleWishlistToggle}
                    className="absolute top-4 right-4 p-2 transition-all active:scale-95 z-20"
                >
                    {isWishlisted ? (
                        <HeartIconSolid className="h-7 w-7 text-primary drop-shadow-md" />
                    ) : (
                        <HeartIconSolid className="h-7 w-7 text-black/15 hover:text-black/30 drop-shadow-sm transition-colors" />
                    )}
                </button>
            </Link>

            {/* Content info */}
            <div className="mt-3 flex flex-col gap-1 px-1">
                {/* Brand Name */}
                <h4 className="text-[11px] font-bold text-text-secondary uppercase tracking-widest mb-0.5">
                    {product.brand || "MENZOHUB"}
                </h4>
                
                {/* Truncated Title */}
                <h3 className="text-sm text-foreground mb-1 line-clamp-1 leading-relaxed">
                    <Link href={`/product/${product.id}`} className="hover:text-primary transition-colors">
                        {product.description || product.name}
                    </Link>
                </h3>
                
                {/* Pricing Block */}
                <div className="flex items-baseline flex-wrap gap-2 mb-1">
                    <span className="text-sm font-black text-foreground">
                        ₹{Number(product.price).toLocaleString('en-IN')}
                    </span>
                    
                    {product.original_price && (
                        <span className="text-xs text-text-secondary line-through font-medium">
                            ₹{Number(product.original_price).toLocaleString('en-IN')}
                        </span>
                    )}

                    {product.discount && (
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-500">
                            {product.discount}
                        </span>
                    )}
                </div>

                {/* Low Stock Warning */}
                {(product.stock_quantity !== undefined && product.stock_quantity < 10 && product.stock_quantity > 0) && (
                    <p className="text-[11px] font-bold text-pink-600 dark:text-pink-500 mt-1">
                        Only few left
                    </p>
                )}

                {showRemove && onRemove && (
                    <button
                        onClick={() => onRemove(product.id as any)}
                        className="text-[10px] font-black text-zinc-600 hover:text-primary transition-colors uppercase tracking-[0.2em] self-start mt-2"
                    >
                        Remove
                    </button>
                )}
            </div>
        </div>
    );
}
