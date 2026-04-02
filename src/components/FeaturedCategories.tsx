import Image from "next/image";
import Link from "next/link";

const categories = [
    {
        name: "Men's Essentials",
        href: "#", // Placeholder till we build category pages
        imageSrc: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800",
        imageAlt: "A collection of essential men's clothing items folded neatly.",
    },
    {
        name: "Outerwear",
        href: "/products",
        imageSrc: "https://images.unsplash.com/photo-1551028719-0c1ef7d05716?auto=format&fit=crop&q=80&w=800",
        imageAlt: "Premium outerwear jacket.",
    },
    {
        name: "Athleisure",
        href: "/products",
        imageSrc: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800",
        imageAlt: "Modern athleisure wear.",
    },
    {
        name: "Accessories",
        href: "#",
        imageSrc: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=800",
        imageAlt: "A flatlay of men's accessories including a watch, sunglasses and wallet.",
    },
];

export default function FeaturedCategories() {
    return (
        <section className="bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8 border-b border-zinc-900">
            <div className="mx-auto max-w-7xl">
                <div className="sm:flex sm:items-baseline sm:justify-between mb-8 text-center sm:text-left">
                    <h2 className="text-3xl font-black italic uppercase tracking-tighter text-foreground sm:text-4xl">
                        Shop by Category
                    </h2>
                    <Link
                        href="/products"
                        className="hidden sm:block text-sm font-black text-text-secondary hover:text-primary transition-colors uppercase tracking-[0.2em]"
                    >
                        Browse all categories <span aria-hidden="true">&rarr;</span>
                    </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:grid-rows-2 sm:gap-x-6 lg:gap-8 h-[700px] sm:h-[600px] lg:h-[700px]">
                    {/* Large Featured Tile (Spans 2 rows on large screens) */}
                    <div className="group relative overflow-hidden rounded-2xl sm:row-span-2 shadow-lg h-full">
                        <Image
                            src={categories[0].imageSrc}
                            alt={categories[0].imageAlt}
                            fill
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80"
                        />
                        <div className="absolute inset-0 flex items-end p-6 sm:p-8">
                            <div>
                                <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                                    <Link href={categories[0].href}>
                                        <span className="absolute inset-0" />
                                        {categories[0].name}
                                    </Link>
                                </h3>
                                <p aria-hidden="true" className="mt-2 text-sm text-foreground/80">
                                    Explore collection
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Top Right Tile */}
                    <div className="group relative overflow-hidden rounded-2xl shadow-lg h-full">
                        <Image
                            src={categories[1].imageSrc}
                            alt={categories[1].imageAlt}
                            fill
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80"
                        />
                        <div className="absolute inset-0 flex items-end p-6">
                            <div>
                                <h3 className="text-lg font-bold text-foreground">
                                    <Link href={categories[1].href}>
                                        <span className="absolute inset-0" />
                                        {categories[1].name}
                                    </Link>
                                </h3>
                                <p aria-hidden="true" className="mt-1 text-sm text-foreground/80">
                                    Explore collection
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Right Tiles Setup */}
                    <div className="grid grid-cols-2 gap-x-6 lg:gap-8 h-full">
                        {/* Bottom Left Small Tile */}
                        <div className="group relative overflow-hidden rounded-2xl shadow-lg h-full">
                            <Image
                                src={categories[2].imageSrc}
                                alt={categories[2].imageAlt}
                                fill
                                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"
                            />
                            <div className="absolute inset-0 flex items-end p-4">
                                <div>
                                    <h3 className="text-base font-bold text-foreground">
                                        <Link href={categories[2].href}>
                                            <span className="absolute inset-0" />
                                            {categories[2].name}
                                        </Link>
                                    </h3>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Right Small Tile */}
                        <div className="group relative overflow-hidden rounded-2xl shadow-lg h-full">
                            <Image
                                src={categories[3].imageSrc}
                                alt={categories[3].imageAlt}
                                fill
                                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80"
                            />
                            <div className="absolute inset-0 flex items-end p-4">
                                <div>
                                    <h3 className="text-base font-bold text-foreground">
                                        <Link href={categories[3].href}>
                                            <span className="absolute inset-0" />
                                            {categories[3].name}
                                        </Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6 sm:hidden">
                    <Link
                        href="/products"
                        className="block text-sm font-black text-text-secondary hover:text-primary transition-colors uppercase tracking-[0.2em]"
                    >
                        Browse all categories <span aria-hidden="true">&rarr;</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
