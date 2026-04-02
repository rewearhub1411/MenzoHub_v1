"use client";

import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    name: "T-Shirts",
    href: "/products?category=t-shirts",
    image: "/images/category-tshirts.png",
    gridSpan: "col-span-2 row-span-1 sm:col-span-2 sm:row-span-2",
  },
  {
    name: "Shirts",
    href: "/products?category=shirts",
    image: "/images/category-shirts.png",
    gridSpan: "col-span-1 row-span-1",
  },
  {
    name: "Jeans",
    href: "/products?category=jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1000&auto=format&fit=crop",
    gridSpan: "col-span-1 row-span-1",
  },
  {
    name: "Formals",
    href: "/products?category=formals",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop",
    gridSpan: "col-span-1 row-span-1",
  },
  {
    name: "Accessories",
    href: "/products?category=accessories",
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=1000&auto=format&fit=crop",
    gridSpan: "col-span-1 row-span-1",
  },
];

export default function Categories() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">Browse by Category</h2>
            <p className="text-text-secondary">Discover our curated collections for every occasion.</p>
          </div>
          <Link href="/products" className="text-sm font-bold uppercase tracking-widest text-primary hover:underline underline-offset-8">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:grid-rows-2 sm:gap-6 lg:h-[600px]">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className={`group relative overflow-hidden rounded-2xl bg-card transition-transform duration-500 hover:scale-[1.02] ${category.gridSpan} min-h-[200px] sm:min-h-0`}
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 transition-opacity duration-500 group-hover:bg-black/20" />
              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-black uppercase tracking-widest text-white sm:text-2xl">{category.name}</h3>
                <span className="mt-2 inline-block text-xs font-bold uppercase tracking-[.3em] text-white/70">Shop Now</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
