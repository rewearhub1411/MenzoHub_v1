"use client";

import Image from "next/image";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";

export default function MiniCart() {
    const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore();

    const subtotal = items.reduce(
        (total, item) => total + parseFloat(item.price.replace("₹", "").replace(/,/g, "")) * item.quantity,
        0
    );

    if (!isOpen) return null;

    return (
        <div className="relative z-[100]" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
            {/* Background overlay */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={closeCart}
            />

            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
                        {/* Slide-over panel */}
                        <div className="pointer-events-auto w-screen max-w-md transform transition duration-500 ease-in-out sm:duration-700 translate-x-0 bg-background border-l border-zinc-900 shadow-2xl flex flex-col h-full">

                            <div className="flex items-start justify-between px-4 py-6 sm:px-6 border-b border-zinc-900">
                                <h2 className="text-xl font-black italic tracking-tighter uppercase text-foreground" id="slide-over-title">
                                    Shopping cart
                                </h2>
                                <div className="ml-3 flex h-7 items-center">
                                    <button
                                        type="button"
                                        className="relative -m-2 p-2 text-text-secondary hover:text-foreground transition-colors"
                                        onClick={closeCart}
                                    >
                                        <span className="absolute inset-0" />
                                        <span className="sr-only">Close panel</span>
                                        <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>

                            {/* Free Shipping Progress Bar */}
                            {items.length > 0 && (
                                <div className="bg-card/30 border-b border-zinc-900 px-4 py-4 sm:px-6">
                                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3 text-center transition-colors">
                                        {subtotal < 999 ? (
                                            <span className="text-text-secondary">Add <span className="text-foreground font-black italic">₹{(999 - subtotal).toLocaleString('en-IN', { minimumFractionDigits: 0 })}</span> more to get <span className="text-primary font-black italic">FREE Shipping 🚚</span></span>
                                        ) : (
                                            <span className="text-emerald-500 font-black italic">Congratulations! You unlocked FREE Shipping 🎉</span>
                                        )}
                                    </div>
                                    <div className="h-1.5 w-full bg-background rounded-full overflow-hidden border border-zinc-900 shadow-inner">
                                        <div 
                                            className={`h-full transition-all duration-700 ease-out ${subtotal < 999 ? 'bg-primary' : 'bg-emerald-500'}`}
                                            style={{ width: `${Math.min(100, (subtotal / 999) * 100)}%` }}
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="mt-8 flex-1 overflow-y-auto px-4 sm:px-6">
                                {items.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-full text-center">
                                        <p className="text-text-secondary font-bold uppercase tracking-[0.2em] italic text-[10px]">Your cart is currently empty.</p>
                                        <button
                                            onClick={closeCart}
                                            className="mt-6 text-[10px] font-black italic tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary pb-1"
                                        >
                                            Continue Shopping <span aria-hidden="true"> &rarr;</span>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flow-root">
                                        <ul role="list" className="-my-6 divide-y divide-zinc-900">
                                            {items.map((item) => (
                                                <li key={item.id} className="flex py-6">
                                                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-zinc-900 bg-card">
                                                        <Image
                                                            src={item.imageSrc}
                                                            alt={item.name}
                                                            width={96}
                                                            height={96}
                                                            className="h-full w-full object-cover object-center"
                                                        />
                                                    </div>

                                                    <div className="ml-4 flex flex-1 flex-col">
                                                        <div>
                                                            <div className="flex justify-between text-[11px] font-black italic tracking-widest uppercase text-foreground">
                                                                <h3>
                                                                    <a href="#" className="hover:text-primary transition-colors">{item.name}</a>
                                                                </h3>
                                                                <p className="ml-4">{item.price}</p>
                                                            </div>
                                                            <p className="mt-1 text-[10px] font-bold tracking-[0.2em] uppercase text-text-secondary">
                                                                {item.color} <span className="mx-2" aria-hidden="true">&middot;</span> Size: {item.size}
                                                            </p>
                                                        </div>
                                                        <div className="flex flex-1 items-end justify-between text-sm">
                                                            <div className="flex items-center border border-border rounded-md">
                                                                <button
                                                                    className="px-2 py-1 text-text-secondary hover:text-primary transition-colors font-black"
                                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                >
                                                                    -
                                                                </button>
                                                                <p className="text-foreground font-black px-2 py-1 min-w-[2rem] text-center text-[10px]">
                                                                    {item.quantity}
                                                                </p>
                                                                <button
                                                                    className="px-2 py-1 text-text-secondary hover:text-primary transition-colors font-black"
                                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                >
                                                                    +
                                                                </button>
                                                            </div>

                                                            <div className="flex">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => removeItem(item.id)}
                                                                    className="font-black text-[10px] uppercase tracking-[0.2em] text-zinc-600 hover:text-primary transition-colors"
                                                                >
                                                                    Remove
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>

                            {items.length > 0 && (
                                <div className="border-t border-zinc-900 px-4 py-6 sm:px-6">
                                    <div className="flex justify-between text-xl font-black italic uppercase tracking-tighter text-foreground">
                                        <p>Subtotal</p>
                                        <p>₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</p>
                                    </div>
                                    <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">
                                        Shipping and taxes calculated at checkout.
                                    </p>
                                    <div className="mt-6">
                                        <Link
                                            href="/checkout"
                                            onClick={closeCart}
                                            className="flex items-center justify-center rounded-xl bg-primary px-6 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white shadow-sm hover:bg-red-700 hover:shadow-primary/20 hover:-translate-y-0.5 active:scale-95 transition-all italic"
                                        >
                                            Checkout
                                        </Link>
                                    </div>
                                    <div className="mt-6 flex justify-center text-center text-sm text-text-secondary">
                                        <p>
                                            or{" "}
                                            <button
                                                type="button"
                                                className="font-black text-[10px] uppercase tracking-[0.2em] text-foreground hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary pb-1 italic"
                                                onClick={closeCart}
                                            >
                                                Continue Shopping
                                                <span aria-hidden="true"> &rarr;</span>
                                            </button>
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
