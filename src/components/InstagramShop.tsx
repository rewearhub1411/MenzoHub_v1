"use client";

import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1618886487325-f865f142b6a2?q=80&w=600&auto=format&fit=crop",
];

export default function InstagramShop() {
    return (
        <section className="py-24 bg-background relative overflow-hidden border-t border-border">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mb-12 relative z-10">
                <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 uppercase tracking-tighter">Shop Our Instagram</h2>
                <p className="text-foreground/70 max-w-2xl mx-auto md:text-lg">Tag <span className="font-bold text-primary">@MenzoHub</span> to be featured. Bold style. Premium wear.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4 px-2 md:px-4">
                {images.map((src, index) => (
                    <div key={index} className="relative group aspect-square overflow-hidden bg-card/50 rounded-lg">
                        <Image
                            src={src}
                            alt={`Instagram Post ${index + 1}`}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            sizes="(max-width: 768px) 50vw, 20vw"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="text-white font-bold tracking-widest text-sm border-b-2 border-primary pb-1 uppercase cursor-pointer hover:text-primary transition-colors">
                                Shop Look
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
