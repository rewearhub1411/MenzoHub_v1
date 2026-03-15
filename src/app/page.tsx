import ProductGrid from "@/components/ProductGrid";
import FeaturedCategories from "@/components/FeaturedCategories";
import BestSellers from "@/components/BestSellers";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full flex-col items-center justify-center bg-black py-32 sm:py-48 px-4 text-center border-b border-zinc-800 overflow-hidden">
        {/* Subtle background texture/pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none MixBlendMode-overlay" />

        {/* Glowing red accent behind text */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl font-black italic tracking-tighter text-white sm:text-7xl uppercase">
            Rule Your <span className="text-primary">Style</span>.
          </h1>
          <p className="mt-6 text-sm sm:text-base font-bold uppercase tracking-[0.2em] leading-8 text-zinc-400 max-w-2xl mx-auto">
            Premium men's wear engineered for the modern king. Dominate the streets with Menzo Hub.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="/products"
              className="w-full sm:w-auto rounded-full bg-primary px-10 py-4 text-xs font-black uppercase tracking-[0.2em] italic text-white shadow-lg shadow-red-900/20 hover:bg-red-700 hover:scale-105 hover:shadow-red-900/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-300"
            >
              Shop Collection
            </a>
            <a
              href="/products?category=New Arrivals"
              className="w-full sm:w-auto group flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.2em] italic leading-6 text-white hover:text-zinc-300 transition-colors py-4"
            >
              New Arrivals
              <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </section>

      <FeaturedCategories />
      <BestSellers />

      {/* Main Collection */}
      <section className="bg-white dark:bg-zinc-950 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 mb-8 sm:text-4xl text-center sm:text-left">
            Our Collection
          </h2>
          <ProductGrid />
        </div>
      </section>
    </div>
  );
}
