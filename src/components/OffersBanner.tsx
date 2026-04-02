"use client";

import Link from "next/link";

export default function OffersBanner() {
  return (
    <section className="bg-primary py-16 overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1 rounded-full bg-accent text-foreground text-[10px] font-black uppercase tracking-[0.3em]">
              Limited Time Offer
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground uppercase tracking-tight">
              Season Finale: <span className="text-accent underline decoration-accent underline-offset-8">UP TO 50% OFF</span>
            </h2>
            <p className="text-lg text-foreground/80 max-w-xl">
              Grab the most exclusive pieces from our Royal Collection at unbeatable prices. Style meets power in every thread.
            </p>
          </div>
          <Link 
            href="/products" 
            className="group relative inline-flex items-center gap-3 bg-white px-10 py-5 rounded-full text-sm font-black uppercase tracking-widest text-primary transition-all hover:scale-105 active:scale-95 shadow-2xl"
          >
            Claim Deals
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
