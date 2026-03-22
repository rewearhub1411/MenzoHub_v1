"use client";

import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { createOrder, verifyPaymentAndCreateOrder } from "../actions/order";
import Script from "next/script";

export default function CheckoutPage() {
    const { items, clearCart } = useCartStore();
    const { user } = useAuthStore();
    const router = useRouter();

    const subtotal = items.reduce(
        (total, item) => total + parseFloat(item.price.replace("₹", "").replace(/,/g, "")) * item.quantity,
        0
    );

    const shipping = subtotal >= 999 ? 0 : 149;
    const orderTotal = subtotal + shipping;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError(null);

        const formData = new FormData(e.currentTarget);

        try {
            if (paymentMethod === 'online') {
                // 1. Create Razorpay order on our server
                const orderRes = await fetch("/api/razorpay/create-order", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ amount: orderTotal }),
                });

                const orderData = await orderRes.json();

                if (!orderData.success) {
                    setSubmitError(orderData.error || "Failed to initiate payment");
                    setIsSubmitting(false);
                    return;
                }

                // 2. Open Razorpay Checkout Window
                const options = {
                    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                    amount: orderData.amount,
                    currency: orderData.currency,
                    name: "MenzoHub",
                    description: "MenzoHub Order",
                    order_id: orderData.orderId,
                    handler: async function (response: any) {
                        try {
                            setIsSubmitting(true);
                            const verificationResult = await verifyPaymentAndCreateOrder(
                                response.razorpay_order_id,
                                response.razorpay_payment_id,
                                response.razorpay_signature,
                                formData,
                                items,
                                { subtotal, shipping, total: orderTotal },
                                user?.id || null
                            );

                            if (verificationResult.success) {
                                clearCart();
                                router.push(`/checkout/success?tracking=${verificationResult.trackingId}`);
                            } else {
                                setSubmitError(verificationResult.error || "Payment verification failed.");
                                setIsSubmitting(false);
                            }
                        } catch (err) {
                            setSubmitError("Failed to verify payment. Please contact support.");
                            setIsSubmitting(false);
                        }
                    },
                    prefill: {
                        name: formData.get("full-name") as string,
                        email: formData.get("email-address") as string,
                        contact: formData.get("phone") as string,
                    },
                    theme: {
                        color: "#D80000",
                    },
                    modal: {
                        ondismiss: function() {
                            setIsSubmitting(false);
                        }
                    }
                };

                const rzp = new (window as any).Razorpay(options);
                rzp.on('payment.failed', function (response: any) {
                    setSubmitError(response.error.description || "Payment failed");
                    setIsSubmitting(false);
                });
                rzp.open();
            } else {
                // Cash on Delivery specific flow
                const result = await createOrder(
                    formData, 
                    items, 
                    { subtotal, shipping, total: orderTotal }, 
                    user?.id || null,
                    undefined,
                    'cod'
                );

                if (result.success) {
                    clearCart();
                    router.push(`/checkout/success?tracking=${result.trackingId}`);
                } else {
                    setSubmitError(result.error);
                    setIsSubmitting(false);
                }
            }

        } catch (err) {
            setSubmitError("An unexpected error occurred. Please try again.");
            setIsSubmitting(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="bg-black min-h-screen flex flex-col items-center justify-center p-4">
                <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-4">Your cart is empty</h1>
                <p className="text-zinc-400 font-bold tracking-[0.2em] uppercase text-[10px] mb-8">Looks like you haven't added anything to your cart yet.</p>
                <Link
                    href="/"
                    className="rounded-xl bg-primary px-8 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white hover:bg-red-700 transition-colors italic"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-black min-h-screen">
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
            <div className="mx-auto max-w-2xl px-4 pt-16 pb-24 sm:px-6 lg:max-w-7xl lg:px-8">
                <h2 className="sr-only">Checkout</h2>

                <form onSubmit={handleSubmit} className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                    <div>
                        <div>
                            <h2 className="text-lg font-black italic tracking-widest uppercase text-white">Contact information</h2>

                            <div className="mt-4">
                                <label htmlFor="email-address" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">
                                    Email address
                                </label>
                                <div className="mt-1">
                                    <input
                                        type="email"
                                        id="email-address"
                                        name="email-address"
                                        autoComplete="email"
                                        required
                                        className="block w-full rounded-md border-zinc-800 shadow-sm focus:border-primary focus:ring-primary sm:text-xs py-3 px-4 border bg-zinc-900 text-white"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 border-t border-zinc-200 dark:border-zinc-800 pt-10">
                            <h2 className="text-lg font-medium text-zinc-900 dark:text-white">Shipping information</h2>

                            <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                                <div className="sm:col-span-2">
                                    <label htmlFor="full-name" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">
                                        Full name
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            id="full-name"
                                            name="full-name"
                                            autoComplete="name"
                                            required
                                            className="block w-full rounded-md border-zinc-800 shadow-sm focus:border-primary focus:ring-primary sm:text-xs py-3 px-4 border bg-zinc-900 text-white"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="address" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">
                                        Address
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            id="address"
                                            name="address"
                                            autoComplete="street-address"
                                            required
                                            className="block w-full rounded-md border-zinc-800 shadow-sm focus:border-primary focus:ring-primary sm:text-xs py-3 px-4 border bg-zinc-900 text-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="city" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">
                                        City
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            id="city"
                                            name="city"
                                            autoComplete="address-level2"
                                            required
                                            className="block w-full rounded-md border-zinc-800 shadow-sm focus:border-primary focus:ring-primary sm:text-xs py-3 px-4 border bg-zinc-900 text-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="state" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">
                                        State / Province
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            id="state"
                                            name="state"
                                            autoComplete="address-level1"
                                            required
                                            className="block w-full rounded-md border-zinc-800 shadow-sm focus:border-primary focus:ring-primary sm:text-xs py-3 px-4 border bg-zinc-900 text-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="postal-code" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">
                                        PIN code
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            id="postal-code"
                                            name="postal-code"
                                            autoComplete="postal-code"
                                            required
                                            className="block w-full rounded-md border-zinc-800 shadow-sm focus:border-primary focus:ring-primary sm:text-xs py-3 px-4 border bg-zinc-900 text-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 italic">
                                        Phone
                                    </label>
                                    <div className="mt-1">
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            autoComplete="tel"
                                            required
                                            className="block w-full rounded-md border-zinc-800 shadow-sm focus:border-primary focus:ring-primary sm:text-xs py-3 px-4 border bg-zinc-900 text-white"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment Information Options */}
                        <div className="mt-10 border-t border-zinc-800 pt-10">
                            <h2 className="text-lg font-black italic tracking-widest uppercase text-white mb-4">Payment Method</h2>
                            <div className="space-y-4">
                                <label className="flex items-center p-4 border border-zinc-800 rounded-lg cursor-pointer hover:bg-zinc-900 transition-colors">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="online"
                                        checked={paymentMethod === 'online'}
                                        onChange={() => setPaymentMethod('online')}
                                        className="h-4 w-4 text-primary focus:ring-primary border-zinc-800 bg-black"
                                    />
                                    <div className="ml-3 flex flex-col">
                                        <span className="text-[11px] font-black uppercase tracking-widest text-white italic">
                                            Online Payment (Razorpay)
                                        </span>
                                        <span className="text-[10px] font-bold tracking-[0.1em] text-zinc-500 uppercase mt-1">
                                            Pay securely via UPI, Cards, or NetBanking.
                                        </span>
                                    </div>
                                </label>

                                <label className="flex items-center p-4 border border-zinc-800 rounded-lg cursor-pointer hover:bg-zinc-900 transition-colors">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="cod"
                                        checked={paymentMethod === 'cod'}
                                        onChange={() => setPaymentMethod('cod')}
                                        className="h-4 w-4 text-primary focus:ring-primary border-zinc-800 bg-black"
                                    />
                                    <div className="ml-3 flex flex-col">
                                        <span className="text-[11px] font-black uppercase tracking-widest text-white italic">
                                            Cash on Delivery (COD)
                                        </span>
                                        <span className="text-[10px] font-bold tracking-[0.1em] text-zinc-500 uppercase mt-1">
                                            Pay in cash when your order arrives.
                                        </span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Order summary */}
                    <div className="mt-10 lg:mt-0">
                        <h2 className="text-lg font-black italic tracking-widest uppercase text-white">Order summary</h2>

                        <div className="mt-4 rounded-lg border border-zinc-800 bg-black shadow-sm">
                            <h3 className="sr-only">Items in your cart</h3>
                            <ul role="list" className="divide-y divide-zinc-800">
                                {items.map((item) => (
                                    <li key={item.id} className="flex px-4 py-6 sm:px-6">
                                        <div className="flex-shrink-0">
                                            <Image
                                                src={item.imageSrc}
                                                alt={item.name}
                                                width={80}
                                                height={80}
                                                className="rounded-md object-cover object-center"
                                            />
                                        </div>

                                        <div className="ml-6 flex flex-1 flex-col justify-center">
                                            <div className="flex">
                                                <div className="min-w-0 flex-1">
                                                    <h4 className="text-sm">
                                                        <a href={`/product/${item.productId}`} className="font-black text-white hover:text-primary transition-colors text-xs uppercase tracking-widest italic">
                                                            {item.name}
                                                        </a>
                                                    </h4>
                                                    <p className="mt-1 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">
                                                        {item.color} <span className="mx-2">&middot;</span> Size: {item.size}
                                                    </p>
                                                    <p className="mt-1 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">
                                                        Qty: {item.quantity}
                                                    </p>
                                                </div>
                                                <div className="ml-4 flow-root flex-shrink-0 text-[10px] font-black text-white">
                                                    {item.price}
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <dl className="space-y-6 border-t border-zinc-800 px-4 py-6 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <dt className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">Subtotal</dt>
                                    <dd className="text-[11px] font-black text-white">
                                        ₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between">
                                    <dt className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">Shipping</dt>
                                    <dd className="text-[11px] font-black text-white">
                                        {shipping === 0 ? 'Free' : `₹${shipping.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between border-t border-zinc-800 pt-6">
                                    <dt className="text-lg font-black italic uppercase tracking-tighter text-white">Total</dt>
                                    <dd className="text-lg font-black italic uppercase tracking-tighter text-white">
                                        ₹{orderTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                    </dd>
                                </div>
                            </dl>

                            <div className="border-t border-zinc-800 px-4 py-6 sm:px-6 space-y-4">
                                {submitError && (
                                    <div className="rounded-md bg-red-50 p-4 dark:bg-red-900/50">
                                        <div className="flex">
                                            <div className="ml-3">
                                                <h3 className="text-sm font-medium text-red-800 dark:text-red-200">Order failed</h3>
                                                <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                                                    <p>{submitError}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full rounded-xl border border-transparent bg-primary px-4 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white shadow-sm hover:bg-red-700 disabled:opacity-75 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-zinc-900 transition-all flex justify-center items-center italic"
                                >
                                    {isSubmitting ? (
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white dark:text-zinc-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                    ) : null}
                                    {isSubmitting ? 'Processing...' : 'Place Order'}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
