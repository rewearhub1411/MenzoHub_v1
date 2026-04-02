"use client";

import Link from "next/link";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
    const searchParams = useSearchParams();
    const trackingId = searchParams.get('tracking');

    return (
        <div className="max-w-xl">
            <h1 className="text-sm font-medium text-text-secondary dark:text-text-secondary">Payment successful</h1>
            <p className="mt-2 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-foreground sm:text-5xl">
                Thanks for ordering
            </p>
            <p className="mt-2 text-base text-text-secondary dark:text-text-secondary">
                We appreciate your order, we’re currently processing it. So hang tight and we’ll send you confirmation very soon!
            </p>

            <dl className="mt-12 text-sm font-medium">
                <dt className="text-zinc-900 dark:text-foreground">Tracking number</dt>
                <dd className="mt-2 font-black italic tracking-widest text-primary bg-primary/10 inline-block px-3 py-1 rounded-md">{trackingId || "N/A"}</dd>
            </dl>
        </div>
    );
}

export default function OrderSuccessPage() {
    return (
        <div className="bg-white dark:bg-background min-h-screen">
            <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                <Suspense fallback={<div className="animate-pulse bg-zinc-100 h-64 w-full rounded-2xl dark:bg-card"></div>}>
                    <SuccessContent />
                </Suspense>

                <div className="mt-10 border-t border-zinc-200 dark:border-border">
                    <h2 className="sr-only">Your order</h2>

                    <div className="mt-6 flex flex-col items-center justify-center space-y-4">
                        <CheckCircleIcon className="h-24 w-24 text-emerald-500" aria-hidden="true" />
                        <h3 className="text-lg font-black uppercase tracking-widest italic text-zinc-900 dark:text-foreground">Order Placed Successfully!</h3>
                    </div>

                    <div className="mt-16 border-t border-zinc-200 dark:border-border py-6 flex justify-between items-center">
                        <Link
                            href="/track"
                            className="bg-card text-foreground dark:bg-white dark:text-zinc-900 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] italic hover:scale-105 transition-transform"
                        >
                            Track Order
                        </Link>
                        <Link
                            href="/"
                            className="text-sm font-bold uppercase tracking-widest text-zinc-600 hover:text-primary dark:text-text-secondary transition-colors"
                        >
                            Continue Shopping
                            <span aria-hidden="true"> &rarr;</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
