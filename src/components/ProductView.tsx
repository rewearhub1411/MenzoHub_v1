"use client";

import { useState } from "react";
import { Product } from "@/lib/products";
import ProductGallery from "@/components/ProductGallery";
import ProductForm from "@/components/ProductForm";

interface ProductViewProps {
    product: Product;
}

export default function ProductView({ product }: ProductViewProps) {
    const [displayImages, setDisplayImages] = useState(() => [
        { src: product.imageSrc, alt: product.imageAlt },
        ...(product.additional_images?.map((url, idx) => ({ src: url, alt: `${product.name} gallery ${idx + 1}` })) || [])
    ]);

    const handleColorChange = (colorName: string) => {
        const colorVariant = product.colors?.find(c => c.name === colorName);
        if (colorVariant && colorVariant.images && colorVariant.images.length > 0) {
            // Show color-specific images
            setDisplayImages(colorVariant.images.map((url, idx) => ({
                src: url,
                alt: `${product.name} ${colorName} ${idx + 1}`
            })));
        } else {
            // Revert to global gallery
            setDisplayImages([
                { src: product.imageSrc, alt: product.imageAlt },
                ...(product.additional_images?.map((url, idx) => ({ src: url, alt: `${product.name} gallery ${idx + 1}` })) || [])
            ]);
        }
    };

    return (
        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-12">
            {/* Image gallery */}
            <ProductGallery images={displayImages} />

            {/* Product info */}
            <div className="mt-10 px-4 sm:px-0 lg:mt-0 space-y-8">
                <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary italic">
                        {product.category}
                    </span>
                    <h1 className="mt-2 text-5xl font-black tracking-tighter text-foreground uppercase italic leading-[0.9]">
                        {product.name}
                    </h1>
                </div>

                {/* Reviews (Visual Only) */}
                <div className="flex items-center gap-4 py-4 border-y border-border">
                    <div className="flex items-center">
                        {[0, 1, 2, 3, 4].map((rating) => (
                            <svg key={rating} className="text-primary h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
                            </svg>
                        ))}
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary italic">5.0 / 124 Satisfied Customers</p>
                </div>

                <div className="mt-6">
                    <h3 className="sr-only">Description</h3>
                    <div className="text-sm font-bold leading-relaxed text-text-secondary">
                        <p>{product.description}</p>
                    </div>
                </div>

                {/* Interactive Form (Colors, Sizes, Add to Cart) */}
                <ProductForm product={product} onColorChange={handleColorChange} />

                {/* Additional details */}
                <div className="mt-10 border-t border-border pt-8 grid grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-foreground italic">Shipping</h3>
                        <p className="mt-2 text-[10px] font-bold text-text-secondary uppercase leading-loose">
                            Free shipping over ₹999<br />
                            Delivery in 3-5 Working Days
                        </p>
                    </div>
                    <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-foreground italic">Returns</h3>
                        <p className="mt-2 text-[10px] font-bold text-text-secondary uppercase leading-loose">
                            Easy 30-Day Returns<br />
                            Secure Payments
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
