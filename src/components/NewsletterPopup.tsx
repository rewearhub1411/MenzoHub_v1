"use client";

import { useState, useEffect } from "react";
import { XMarkIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

export default function NewsletterPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [isSubscribed, setIsSubscribed] = useState(false);

    useEffect(() => {
        // Check if the user has already dismissed or subscribed
        const hasSeenPopup = localStorage.getItem("menzohub-newsletter-seen");

        if (!hasSeenPopup) {
            const timer = setTimeout(() => {
                setIsOpen(true);
            }, 5000); // Show after 5 seconds

            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        setIsOpen(false);
        // Mark as seen so it doesn't show again for 30 days (simplified for this demo)
        localStorage.setItem("menzohub-newsletter-seen", "true");
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setIsSubscribed(true);
            setTimeout(() => {
                handleClose();
            }, 3000);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-card/60 backdrop-blur-sm transition-opacity duration-500 ease-in-out"
                onClick={handleClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-lg transform overflow-hidden rounded-3xl bg-white dark:bg-card p-8 shadow-2xl transition-all duration-500 ease-out animate-slide-up border border-zinc-200 dark:border-border">
                <button
                    onClick={handleClose}
                    className="absolute right-6 top-6 text-text-secondary hover:text-zinc-900 dark:hover:text-foreground transition-colors"
                >
                    <XMarkIcon className="h-6 w-6" />
                </button>

                {!isSubscribed ? (
                    <div className="text-center">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-foreground">
                            <EnvelopeIcon className="h-8 w-8" />
                        </div>
                        <h2 className="text-3xl font-black tracking-tighter text-zinc-900 dark:text-foreground uppercase italic">
                            Join the Club
                        </h2>
                        <p className="mt-4 text-text-secondary dark:text-text-secondary font-medium">
                            Subscribe to our newsletter and get <span className="text-zinc-900 dark:text-foreground font-bold">10% OFF</span> your first order.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                            <div className="relative">
                                <input
                                    type="email"
                                    required
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full rounded-2xl border-zinc-200 dark:border-border bg-zinc-50 dark:bg-zinc-800/50 py-4 px-6 text-sm focus:border-zinc-900 dark:focus:border-white focus:ring-0 transition-all outline-none"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full rounded-2xl bg-card py-4 px-6 text-sm font-bold text-foreground hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 transition-all shadow-lg active:scale-95"
                            >
                                Get My Discount
                            </button>
                            <p className="text-[10px] text-text-secondary uppercase tracking-widest font-bold">
                                No spam, just premium style.
                            </p>
                        </form>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-zinc-900 dark:text-foreground uppercase tracking-tight">
                            You're in!
                        </h2>
                        <p className="mt-2 text-text-secondary dark:text-text-secondary font-medium">
                            Check your inbox for your welcome discount code.
                        </p>
                    </div>
                )}
            </div>

            <style jsx>{`
                @keyframes slide-up {
                    from { opacity: 0; transform: translateY(20px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                .animate-slide-up {
                    animation: slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                }
            `}</style>
        </div>
    );
}
