"use client";

import Link from "next/link";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

export default function OrderSuccessPage() {
    return (
        <div className="bg-white dark:bg-zinc-950 min-h-screen">
            <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
                <div className="max-w-xl">
                    <h1 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Payment successful</h1>
                    <p className="mt-2 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
                        Thanks for ordering
                    </p>
                    <p className="mt-2 text-base text-zinc-500 dark:text-zinc-400">
                        We appreciate your order, we’re currently processing it. So hang tight and we’ll send you confirmation very soon!
                    </p>

                    <dl className="mt-12 text-sm font-medium">
                        <dt className="text-zinc-900 dark:text-white">Tracking number</dt>
                        <dd className="mt-2 text-zinc-500 dark:text-zinc-400">51547878755545848512</dd>
                    </dl>
                </div>

                <div className="mt-10 border-t border-zinc-200 dark:border-zinc-800">
                    <h2 className="sr-only">Your order</h2>

                    <div className="mt-6 flex flex-col items-center justify-center space-y-4">
                        <CheckCircleIcon className="h-24 w-24 text-green-500" aria-hidden="true" />
                        <h3 className="text-lg font-medium text-zinc-900 dark:text-white">Order Placed Successfully!</h3>
                    </div>

                    <div className="mt-16 border-t border-zinc-200 dark:border-zinc-800 py-6 text-right">
                        <Link
                            href="/"
                            className="text-sm font-medium text-zinc-600 hover:text-zinc-500 dark:text-zinc-400 dark:hover:text-zinc-300 transition-colors"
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
