"use client";

import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Premium Men's Wear"
          fill
          className="object-cover object-center scale-105 animate-slow-zoom"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-black uppercase tracking-tight sm:text-7xl lg:text-8xl">
              Upgrade Your <span className="text-primary">Style</span> with MenzoHub
            </h1>
            <p className="text-lg text-text-secondary sm:text-xl lg:max-w-md">
              Premium Men's Wear at Affordable Prices. Crafted for power, royalty, and the modern lifestyle.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Link 
              href="/products" 
              className="rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-primary/90 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
            >
              Shop Now
            </Link>
            <a 
              href="https://maps.app.goo.gl/e5poSmEifhsrVXQU6" 
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-foreground/20 bg-background/20 px-8 py-4 text-sm font-bold uppercase tracking-widest backdrop-blur-md transition-all hover:bg-background/40 hover:border-foreground/40 hover:scale-105 active:scale-95"
            >
              Visit Our Shop
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
