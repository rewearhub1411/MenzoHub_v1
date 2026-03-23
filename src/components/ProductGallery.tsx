"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface ProductGalleryProps {
    images: { src: string; alt: string }[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
    const [mainImage, setMainImage] = useState(images && images.length > 0 ? images[0] : { src: "", alt: "" });

    // Update main image when images prop changes (e.g. color selection)
    useEffect(() => {
        if (images.length > 0) {
            setMainImage(images[0]);
        }
    }, [images]);

    return (
        <div className="flex flex-col-reverse lg:flex-row gap-4 lg:gap-8">
            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible">
                {images.map((image, index) => (
                    <button
                        key={index}
                        onClick={() => setMainImage(image)}
                        className={`relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-md bg-black text-sm font-medium uppercase hover:bg-zinc-900 focus:outline-none focus:ring focus:ring-opacity-50 focus:ring-offset-4 ${mainImage?.src === image?.src
                            ? "ring-2 ring-primary border-transparent"
                            : "border border-zinc-800"
                            }`}
                    >
                        <span className="sr-only">View image {index + 1}</span>
                        <span className="absolute inset-0 overflow-hidden rounded-md">
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover object-center"
                            />
                        </span>
                    </button>
                ))}
            </div>

            {/* Main Image */}
            <div className="aspect-h-1 aspect-w-1 w-full flex-1">
                <div className="relative h-full w-full rounded-lg overflow-hidden bg-zinc-900 aspect-square">
                    <Image
                        src={mainImage.src}
                        alt={mainImage.alt}
                        fill
                        priority
                        className="object-cover object-center"
                    />
                </div>
            </div>
        </div>
    );
}
