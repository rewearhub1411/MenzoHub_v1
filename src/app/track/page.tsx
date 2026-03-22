"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { trackOrder } from "@/app/actions/order";
import {
    MagnifyingGlassIcon,
    TruckIcon,
    CheckCircleIcon,
    ArrowPathIcon,
    ExclamationCircleIcon
} from "@heroicons/react/24/outline";

export default function TrackOrderPage() {
    const [trackingId, setTrackingId] = useState("");
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [order, setOrder] = useState<any>(null);

    const handleTrack = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setOrder(null);

        const result = await trackOrder(trackingId, email);

        if (result.success) {
            setOrder(result.order);
        } else {
            setError(result.error || "Failed to find order.");
        }

        setIsLoading(false);
    };

    const getStatusIcon = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'completed': return <CheckCircleIcon className="h-6 w-6 text-emerald-500" />;
            case 'shipped': return <TruckIcon className="h-6 w-6 text-blue-500" />;
            case 'cancelled': return <ExclamationCircleIcon className="h-6 w-6 text-red-500" />;
            default: return <ArrowPathIcon className="h-6 w-6 text-amber-500 animate-spin-slow" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'completed': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'shipped': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
            case 'cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
            default: return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
        }
    };

    return (
        <div className="min-h-screen bg-black py-16 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">Track Your Order</h1>
                    <p className="mt-4 text-sm font-bold tracking-[0.2em] uppercase text-zinc-400">
                        Enter your Tracking ID and Email to see your order status
                    </p>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-10 shadow-2xl">
                    <form onSubmit={handleTrack} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="trackingId" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 italic">
                                    Tracking ID
                                </label>
                                <input
                                    type="text"
                                    id="trackingId"
                                    value={trackingId}
                                    onChange={(e) => setTrackingId(e.target.value)}
                                    placeholder="e.g. MH-TRK-A1B2C3D4"
                                    required
                                    className="block w-full rounded-xl border border-zinc-800 bg-black py-3 px-4 text-white placeholder-zinc-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all sm:text-sm font-bold tracking-widest uppercase italic"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2 italic">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email used for order"
                                    required
                                    className="block w-full rounded-xl border border-zinc-800 bg-black py-3 px-4 text-white placeholder-zinc-600 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all sm:text-sm"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-[11px] font-black uppercase tracking-[0.2em] italic text-white bg-primary hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
                            )}
                            {isLoading ? 'Searching...' : 'Track Order'}
                        </button>
                    </form>

                    {error && (
                        <div className="mt-8 bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start">
                            <ExclamationCircleIcon className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                            <p className="text-sm text-red-400 font-bold">{error}</p>
                        </div>
                    )}

                    {order && (
                        <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="border-t border-zinc-800 pt-8 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-black italic tracking-tighter uppercase text-white">
                                        Order #{order.id.slice(0, 8)}
                                    </h2>
                                    <p className="text-[10px] font-bold tracking-widest uppercase text-zinc-500 mt-1">
                                        Placed {new Date(order.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${getStatusColor(order.status)}`}>
                                    {getStatusIcon(order.status)}
                                    <span className="text-[10px] font-black uppercase tracking-widest italic">{order.status}</span>
                                </div>
                            </div>

                            <div className="bg-black rounded-xl border border-zinc-800 p-6">
                                <h3 className="text-sm font-black italic tracking-widest uppercase text-white border-b border-zinc-800 pb-4 mb-4">
                                    Shipping Details
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-400">
                                    <div>
                                        <p className="font-bold text-white mb-1">{order.full_name}</p>
                                        <p>{order.address}</p>
                                        <p>{order.city}, {order.state} {order.postal_code}</p>
                                    </div>
                                    <div>
                                        <p><span className="text-zinc-500 uppercase tracking-widest text-[10px] font-bold block mb-1">Payment Method</span> <span className="text-white uppercase font-bold text-xs">{order.payment_method === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</span></p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-black rounded-xl border border-zinc-800 overflow-hidden">
                                <h3 className="text-sm font-black italic tracking-widest uppercase text-white border-b border-zinc-800 p-6">
                                    Items Ordered
                                </h3>
                                <ul className="divide-y divide-zinc-800">
                                    {order.order_items?.map((item: any) => (
                                        <li key={item.id} className="p-6 flex gap-6 hover:bg-zinc-900/50 transition-colors">
                                            <div className="flex-1 flex justify-between">
                                                <div>
                                                    <h4 className="text-sm font-black italic tracking-widest uppercase text-white hover:text-primary transition-colors">
                                                        <Link href={`/product/${item.product_id}`}>{item.product_name}</Link>
                                                    </h4>
                                                    <p className="mt-1 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">
                                                        {item.color} <span className="mx-2">&middot;</span> Size: {item.size}
                                                    </p>
                                                    <p className="mt-1 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500">
                                                        Qty: {item.quantity}
                                                    </p>
                                                </div>
                                                <p className="text-sm font-black text-white italic">
                                                    ₹{item.price.toLocaleString()}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <div className="bg-zinc-900/50 p-6 border-t border-zinc-800">
                                    <div className="flex justify-between text-sm text-zinc-400 mb-2">
                                        <span className="uppercase tracking-widest font-bold text-[10px]">Subtotal</span>
                                        <span className="text-white font-bold">₹{order.subtotal?.toLocaleString() || order.total_amount?.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-zinc-400 mb-4 border-b border-zinc-800 pb-4">
                                        <span className="uppercase tracking-widest font-bold text-[10px]">Shipping</span>
                                        <span className="text-white font-bold">{order.shipping === 0 ? 'Free' : `₹${order.shipping?.toLocaleString() || 149}`}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-lg font-black uppercase tracking-tighter text-white italic">Total</span>
                                        <span className="text-lg font-black text-white italic">₹{order.total_amount.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
