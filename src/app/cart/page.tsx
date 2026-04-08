"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { TrashIcon } from "@heroicons/react/24/outline";

export default function CartPage() {
    const { items, removeItem, updateQuantity } = useCartStore();

    const subtotal = items.reduce(
        (total, item) => total + parseFloat(String(item.price).replace("₹", "").replace(/,/g, "")) * item.quantity,
        0
    );

    return (
        <div className="bg-background min-h-screen pt-12 pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl sm:text-4xl font-black italic tracking-tighter uppercase text-foreground mb-8">
                    Your Cart
                </h1>

                {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center bg-card rounded-2xl border border-border shadow-sm">
                        <p className="text-text-secondary font-bold uppercase tracking-[0.2em] italic text-xs sm:text-sm">Your cart is currently empty.</p>
                        <Link
                            href="/products"
                            className="mt-8 rounded-xl bg-primary px-8 py-3 text-xs font-black italic tracking-[0.2em] uppercase text-white hover:bg-red-700 hover:-translate-y-0.5 transition-all shadow-lg shadow-primary/20"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                        <section aria-labelledby="cart-heading" className="lg:col-span-8">
                            <h2 id="cart-heading" className="sr-only">
                                Items in your shopping cart
                            </h2>

                            <ul role="list" className="divide-y divide-border border-y border-border">
                                {items.map((item) => (
                                    <li key={item.id} className="flex py-6 sm:py-8">
                                        <div className="shrink-0 overflow-hidden rounded-xl border border-border bg-card">
                                            <Image
                                                src={item.imageSrc}
                                                alt={item.name}
                                                width={120}
                                                height={140}
                                                className="h-32 w-24 sm:h-40 sm:w-32 object-cover object-center"
                                            />
                                        </div>

                                        <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
                                            <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                                                <div>
                                                    <div className="flex justify-between">
                                                        <h3 className="text-sm font-black italic tracking-widest uppercase text-foreground">
                                                            <Link href={`/product/${item.productId}`} className="hover:text-primary transition-colors">
                                                                {item.name}
                                                            </Link>
                                                        </h3>
                                                    </div>
                                                    <div className="mt-1 flex text-[10px] font-bold tracking-[0.2em] uppercase text-text-secondary">
                                                        <p>{item.color}</p>
                                                        <p className="ml-4 border-l border-border pl-4">{item.size}</p>
                                                    </div>
                                                    <p className="mt-2 text-sm font-black tracking-tight text-foreground">{item.price}</p>
                                                </div>

                                                <div className="mt-4 sm:mt-0 sm:pr-9">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex items-center border border-border rounded-lg bg-card overflow-hidden">
                                                            <button
                                                                className="px-3 py-1.5 text-text-secondary hover:text-primary hover:bg-zinc-800 transition-colors font-black"
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            >
                                                                -
                                                            </button>
                                                            <p className="text-foreground font-black px-2 py-1 min-w-[2.5rem] text-center text-xs">
                                                                {item.quantity}
                                                            </p>
                                                            <button
                                                                className="px-3 py-1.5 text-text-secondary hover:text-primary hover:bg-zinc-800 transition-colors font-black"
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    </div>

                                                    <div className="absolute right-0 top-0">
                                                        <button
                                                            type="button"
                                                            onClick={() => removeItem(item.id)}
                                                            className="-m-2 inline-flex p-2 text-text-secondary hover:text-primary transition-colors"
                                                        >
                                                            <span className="sr-only">Remove</span>
                                                            <TrashIcon className="h-5 w-5" aria-hidden="true" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-4 flex space-x-2 text-sm text-foreground">
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">✓ In stock</p>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* Order summary */}
                        <section
                            aria-labelledby="summary-heading"
                            className="mt-16 rounded-2xl bg-card px-4 py-6 sm:p-6 lg:col-span-4 lg:mt-0 lg:p-8 border border-border"
                        >
                            <h2 id="summary-heading" className="text-lg font-black uppercase tracking-widest italic text-foreground border-b border-border pb-4">
                                Order summary
                            </h2>

                            <dl className="mt-6 space-y-4 text-sm text-text-secondary">
                                <div className="flex items-center justify-between font-bold uppercase tracking-widest text-[10px]">
                                    <dt>Subtotal</dt>
                                    <dd className="text-foreground tracking-tight text-sm">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</dd>
                                </div>
                                <div className="flex items-center justify-between font-bold uppercase tracking-widest text-[10px] pt-4 border-t border-border">
                                    <dt className="flex items-center">Shipping</dt>
                                    <dd className="text-foreground tracking-tight text-sm">{subtotal >= 999 ? "Free" : "Calculated at checkout"}</dd>
                                </div>
                                {subtotal < 999 && (
                                    <div className="pt-2 border-border">
                                        <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-primary">
                                            Add ₹{(999 - subtotal).toLocaleString('en-IN')} more to get FREE Standard Shipping
                                        </div>
                                    </div>
                                )}
                            </dl>

                            <div className="mt-8 border-t border-border pt-6">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-black uppercase tracking-[0.2em] text-foreground italic">Order Total</p>
                                    <p className="text-xl font-black text-foreground">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <Link
                                    href="/checkout"
                                    className="w-full flex items-center justify-center rounded-xl bg-primary px-4 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white shadow-xl hover:bg-red-700 hover:-translate-y-0.5 active:scale-95 transition-all italic shadow-primary/20"
                                >
                                    Proceed to Checkout
                                </Link>
                            </div>
                        </section>
                    </div>
                )}
            </div>
        </div>
    );
}
