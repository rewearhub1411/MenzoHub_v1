"use client";

import { useState, useEffect } from "react";
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";

const messages = [
    "Free shipping on all orders over ₹999",
    "New Arrivals: The Summer '26 Collection is here",
    "Sign up for our newsletter and get 10% off",
];

export default function PromoBanner() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % messages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="relative isolate flex items-center justify-between gap-x-6 overflow-hidden bg-primary px-6 py-2.5 sm:px-3.5 border-b border-black">
            {/* Decorative background element */}
            <div className="absolute inset-0 -z-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 MixBlendMode-overlay pointer-events-none" />

            <div className="flex flex-1 items-center justify-center gap-x-4">
                <button
                    onClick={() => setCurrentIndex((prev) => (prev - 1 + messages.length) % messages.length)}
                    className="text-foreground/60 hover:text-foreground transition-colors"
                >
                    <ChevronLeftIcon className="h-5 w-5" />
                </button>

                <p className="text-xs sm:text-sm leading-6 text-foreground font-black tracking-[0.2em] text-center min-w-[280px]">
                    <span className="inline-block animate-fade-in-out uppercase italic">
                        {messages[currentIndex]}
                    </span>
                </p>

                <button
                    onClick={() => setCurrentIndex((prev) => (prev + 1) % messages.length)}
                    className="text-foreground/60 hover:text-foreground transition-colors"
                >
                    <ChevronRightIcon className="h-5 w-5" />
                </button>
            </div>

            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={() => setIsVisible(false)}
                    className="-m-3 p-3 focus-visible:outline-offset-[-4px] hover:bg-black/10 rounded-full transition-colors"
                >
                    <span className="sr-only">Dismiss</span>
                    <XMarkIcon className="h-5 w-5 text-foreground" aria-hidden="true" />
                </button>
            </div>

            <style jsx>{`
                @keyframes fade-in-out {
                    0% { opacity: 0; transform: translateY(5px); }
                    10% { opacity: 1; transform: translateY(0); }
                    90% { opacity: 1; transform: translateY(0); }
                    100% { opacity: 0; transform: translateY(-5px); }
                }
                .animate-fade-in-out {
                    animation: fade-in-out 5s infinite;
                }
            `}</style>
        </div>
    );
}
