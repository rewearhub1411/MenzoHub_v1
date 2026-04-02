"use client";

import { useState, useEffect } from "react";
import { type Product } from "@/lib/products";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { HeartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartIconSolid } from "@heroicons/react/24/solid";
import SizeGuide from "./SizeGuide";

interface ProductFormProps {
    product: Product;
    onColorChange?: (colorName: string) => void;
}

export default function ProductForm({ product, onColorChange }: ProductFormProps) {
    const { addItem, openCart } = useCartStore();
    const { toggleWishlist, items: wishlistItems } = useWishlistStore();

    const [selectedColor, setSelectedColor] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

    // Dynamic Options
    const allColors = product.colors || [];
    const allSizes = product.sizes || [];

    // Initial Selections
    useEffect(() => {
        if (!selectedColor && allColors.length > 0) {
            const firstColor = allColors[0].name;
            setSelectedColor(firstColor);
            onColorChange?.(firstColor);
        }
        if (!selectedSize && allSizes.length > 0) {
            setSelectedSize(allSizes[0].name);
        }
    }, [allColors, allSizes]);

    const isWishlisted = wishlistItems.includes(product.id as any);

    const currentSizeData = allSizes.find(s => s.name === selectedSize);
    const displayPrice = currentSizeData ? currentSizeData.price : product.price;

    const handleColorClick = (colorName: string) => {
        setSelectedColor(colorName);
        onColorChange?.(colorName);
    };

    const handleAddToCart = () => {
        const uniqueId = `${product.id}-${selectedSize}-${selectedColor}`;

        addItem({
            id: uniqueId,
            productId: Number(product.id),
            name: product.name,
            price: String(displayPrice),
            imageSrc: product.imageSrc,
            color: selectedColor,
            size: selectedSize,
        });
        openCart();
    };

    return (
        <div className="mt-8">
            {/* Display Dynamic Price if it differs from base */}
            <div className="mb-6">
                <p className="text-3xl font-black italic text-foreground tracking-tighter">
                    ₹{Number(displayPrice).toLocaleString()}
                </p>
                {selectedSize && currentSizeData && currentSizeData.stock <= 5 && currentSizeData.stock > 0 && (
                    <p className="mt-2 text-[10px] font-black uppercase text-red-500 animate-pulse italic">
                        Low stock: Only {currentSizeData.stock} left in size {selectedSize}!
                    </p>
                )}
            </div>

            {/* Colors */}
            {allColors.length > 0 && (
                <div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-foreground italic">Color: <span className="text-text-secondary">{selectedColor}</span></h3>
                    <div className="mt-4 flex flex-wrap gap-3">
                        {allColors.map((color) => (
                            <button
                                key={color.name}
                                onClick={() => handleColorClick(color.name)}
                                className={`group relative flex cursor-pointer items-center justify-center rounded-full p-1 focus:outline-none transition-all ${selectedColor === color.name ? 'ring-2 ring-primary ring-offset-2 ring-offset-black scale-110' : 'ring-1 ring-zinc-800 hover:scale-105'}`}
                            >
                                <span className="sr-only">{color.name}</span>
                                {color.images && color.images.length > 0 ? (
                                    <div className="h-8 w-8 rounded-full overflow-hidden border border-white/10">
                                        <img src={color.images[0]} alt={color.name} className="h-full w-full object-cover" />
                                    </div>
                                ) : (
                                    <span
                                        aria-hidden="true"
                                        className="h-8 w-8 rounded-full border border-white/10 bg-zinc-800"
                                    />
                                )}
                                {/* Tooltip */}
                                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-card text-[8px] font-black uppercase px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-border">
                                    {color.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Sizes */}
            <div className="mt-8">
                <div className="flex items-center justify-between">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-foreground italic">Size</h3>
                    <button
                        type="button"
                        onClick={() => setIsSizeGuideOpen(true)}
                        className="text-[10px] font-black uppercase tracking-widest text-text-secondary hover:text-foreground border-b border-transparent hover:border-white transition-all italic"
                    >
                        Size guide
                    </button>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-3">
                    {allSizes.map((size) => {
                        const isOutOfStock = size.stock <= 0;
                        return (
                            <button
                                key={size.name}
                                disabled={isOutOfStock}
                                onClick={() => setSelectedSize(size.name)}
                                className={`flex flex-col items-center justify-center rounded-2xl border py-3 text-[11px] font-black uppercase tracking-widest transition-all ${selectedSize === size.name
                                    ? 'border-primary bg-primary text-white italic shadow-lg -translate-y-0.5'
                                    : 'border-border bg-background text-text-secondary hover:border-zinc-600'
                                    } ${isOutOfStock ? 'opacity-20 cursor-not-allowed border-zinc-900 grayscale' : ''}`}
                            >
                                <span>{size.name}</span>
                                {size.price !== Number(product.price) && (
                                    <span className="text-[7px] mt-0.5 opacity-80 group-hover:opacity-100">₹{size.price}</span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="mt-10 flex gap-4">
                <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={!selectedSize || (currentSizeData?.stock || 0) <= 0}
                    className="flex flex-1 items-center justify-center rounded-2xl bg-primary px-8 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white hover:bg-red-700 hover:shadow-primary/20 focus:outline-none transition-all hover:shadow-xl hover:-translate-y-1 active:scale-95 italic disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                    {(currentSizeData?.stock || 0) <= 0 ? "Out of Stock" : "Add to bag"}
                </button>
                <button
                    type="button"
                    onClick={() => toggleWishlist(product.id as any)}
                    className="flex items-center justify-center rounded-2xl border border-border bg-background px-5 text-text-secondary hover:text-primary hover:border-primary transition-all active:scale-90"
                >
                    {isWishlisted ? (
                        <HeartIconSolid className="h-6 w-6 text-primary" />
                    ) : (
                        <HeartIcon className="h-6 w-6" />
                    )}
                </button>
            </div>

            <SizeGuide isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
        </div>
    );
}
