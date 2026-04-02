"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCartIcon, StarIcon } from "@heroicons/react/24/solid";

const products = [
  {
    id: 1,
    name: "Classic Monarch Tee",
    price: 1299,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop",
    rating: 5,
    discount: "35% OFF",
  },
  {
    id: 2,
    name: "Royal Linen Shirt",
    price: 2499,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
    rating: 4,
    discount: "28% OFF",
  },
  {
    id: 3,
    name: "Urban Street Hoodie",
    price: 3999,
    originalPrice: 4999,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop",
    rating: 5,
    discount: "20% OFF",
  },
  {
    id: 4,
    name: "Executive Chino Pants",
    price: 2199,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop",
    rating: 4,
    discount: "26% OFF",
  },
];

export default function TrendingProducts() {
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
          {products.map((product) => (
            <div key={product.id} className="group relative flex flex-col bg-card rounded-2xl overflow-hidden border border-border transition-all hover:shadow-2xl hover:shadow-primary/5">
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white rounded-full">
                    {product.discount}
                  </span>
                </div>
                <button className="absolute bottom-4 right-4 translate-y-12 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 bg-white text-black p-3 rounded-full shadow-xl hover:bg-primary hover:text-primary">
                  <ShoppingCartIcon className="h-5 w-5" />
                </button>
              </div>

              {/* Info */}
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className={`h-3 w-3 ${i < product.rating ? 'text-accent' : 'text-border'}`} />
                  ))}
                </div>
                <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{product.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-black text-foreground">₹{product.price}</span>
                  <span className="text-sm font-medium text-text-secondary line-through">₹{product.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
