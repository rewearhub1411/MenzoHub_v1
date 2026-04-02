"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { getUserOrders } from "@/app/actions/order";
import { signOut } from "@/lib/auth-actions";
import OrderModal from "@/components/OrderModal";

export default function AccountPage() {
    const { user, isLoading: isAuthLoading } = useAuthStore();
    const [orders, setOrders] = useState<any[]>([]);
    const [isOrdersLoading, setIsOrdersLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState<any>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (!isAuthLoading && !user) {
            router.push("/login");
            return;
        }

        if (user) {
            const fetchOrders = async () => {
                const result = await getUserOrders(user.id);
                if (result.success) {
                    setOrders(result.orders || []);
                }
                setIsOrdersLoading(false);
            };
            fetchOrders();
        }
    }, [user, isAuthLoading, router]);

    if (isAuthLoading || (user && isOrdersLoading)) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-background">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-primary" />
            </div>
        );
    }

    if (!user) return null;

    const joinedDate = new Date(user.created_at).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long'
    });

    return (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 bg-background min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-end justify-between">
                    <h1 className="text-4xl font-black tracking-tighter text-foreground uppercase italic">
                        Account
                    </h1>
                    <button
                        onClick={() => signOut()}
                        className="text-[10px] font-bold text-text-secondary hover:text-primary transition-colors uppercase tracking-widest"
                    >
                        Sign out
                    </button>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* User Profile Info */}
                    <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-16 w-16 rounded-full bg-background flex items-center justify-center text-foreground border border-border text-2xl font-black italic uppercase">
                                {user.email?.[0]}
                            </div>
                            <div>
                                <h2 className="text-xl font-black text-foreground italic uppercase">Profile</h2>
                                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Settings</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] mb-1">Full Name</p>
                                <p className="text-sm text-foreground font-bold uppercase tracking-tight">
                                    {user.user_metadata?.full_name || "Guest User"}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] mb-1">Email</p>
                                <p className="text-sm text-foreground font-bold truncate">
                                    {user.email}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em] mb-1">Member Since</p>
                                <p className="text-sm text-foreground font-bold uppercase tracking-tight">
                                    {joinedDate}
                                </p>
                            </div>
                        </div>

                        <button className="mt-10 w-full rounded-xl bg-background border border-border px-4 py-4 text-[10px] font-black text-foreground hover:text-primary hover:border-primary transition-colors uppercase tracking-[0.2em] italic">
                            Edit Profile
                        </button>
                    </div>

                    {/* Order History */}
                    <div className="lg:col-span-2 bg-card rounded-2xl p-8 shadow-sm border border-border">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-black text-foreground italic uppercase">Recent Orders</h2>
                            <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">{orders.length} Orders</p>
                        </div>

                        {orders.length > 0 ? (
                            <div className="overflow-x-auto -mx-2">
                                <table className="w-full text-left text-sm font-medium border-separate border-spacing-x-2">
                                    <thead>
                                        <tr className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">
                                            <th className="pb-4">Order ID</th>
                                            <th className="pb-4">Date</th>
                                            <th className="pb-4">Total</th>
                                            <th className="pb-4 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-800/50">
                                        {orders.map((order) => (
                                            <tr
                                                key={order.id}
                                                className="group cursor-pointer hover:bg-black/50 transition-colors"
                                                onClick={() => {
                                                    setSelectedOrder(order);
                                                    setIsModalOpen(true);
                                                }}
                                            >
                                                <td className="py-5 font-black text-foreground text-[11px] tracking-widest group-hover:text-primary italic">
                                                    #{order.id.slice(0, 8).toUpperCase()}
                                                </td>
                                                <td className="py-5 text-text-secondary text-[10px] font-bold uppercase tracking-tight">
                                                    {new Date(order.created_at).toLocaleDateString('en-IN', {
                                                        day: '2-digit',
                                                        month: 'short',
                                                        year: 'numeric'
                                                    })}
                                                </td>
                                                <td className="py-5 text-foreground italic text-[11px] font-black">
                                                    ₹{order.total_amount.toLocaleString('en-IN')}
                                                </td>
                                                <td className="py-5 text-right">
                                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest italic border ${order.status === 'completed'
                                                        ? 'bg-emerald-900/20 text-emerald-400 border-emerald-900/30'
                                                        : 'bg-zinc-800/50 text-text-secondary border-border'
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-16 border-2 border-dashed border-border rounded-2xl">
                                <p className="text-text-secondary font-bold uppercase tracking-tight text-[10px]">You haven't placed any orders yet.</p>
                                <Link
                                    href="/products"
                                    className="mt-6 inline-block rounded-xl bg-primary px-8 py-4 text-[11px] font-black text-white hover:bg-red-700 hover:-translate-y-0.5 shadow-lg active:scale-95 transition-all uppercase tracking-[0.2em] italic"
                                >
                                    Start Shopping
                                </Link>
                            </div>
                        )}

                        {orders.length > 5 && (
                            <Link href="/orders" className="mt-8 block text-center text-[10px] font-black text-text-secondary hover:text-primary transition-colors uppercase tracking-[0.2em] italic">
                                View all orders &rarr;
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            <OrderModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setTimeout(() => setSelectedOrder(null), 200);
                }}
                order={selectedOrder}
            />
        </div>
    );
}

