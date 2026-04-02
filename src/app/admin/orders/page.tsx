"use client";

import AdminLayout from "@/components/AdminLayout";
import { getAllOrders, updateOrderStatus } from "@/app/actions/order";
import {
    CheckCircleIcon,
    ClockIcon,
    TruckIcon,
    ChevronRightIcon,
    MagnifyingGlassIcon,
    BarsArrowDownIcon,
    BarsArrowUpIcon,
    XMarkIcon
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function AdminOrders() {
    const [orders, setOrders] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [sortAsc, setSortAsc] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    async function fetchOrders() {
        setIsLoading(true);
        setError(null);
        const result = await getAllOrders();
        if (result.success) {
            setOrders(result.orders || []);
        } else {
            setError(result.error || "Failed to load orders");
        }
        setIsLoading(false);
    }

    async function handleStatusUpdate(orderId: string, newStatus: string) {
        const result = await updateOrderStatus(orderId, newStatus);
        if (result.success) {
            // Update local state
            setOrders(orders.map(order =>
                order.id === orderId ? { ...order, status: newStatus } : order
            ));
            if (selectedOrder && selectedOrder.id === orderId) {
                setSelectedOrder({ ...selectedOrder, status: newStatus });
            }
        }
    }

    const filteredAndSortedOrders = orders
        .filter(order =>
            (order.tracking_id || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (order.full_name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (order.email || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.id.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => {
            const dateA = new Date(a.created_at).getTime();
            const dateB = new Date(b.created_at).getTime();
            return sortAsc ? dateA - dateB : dateB - dateA;
        });

    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'completed': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800';
            case 'shipped': return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800';
            case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800';
            case 'cancelled': return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800';
            default: return 'bg-zinc-50 text-zinc-600 border-zinc-200 dark:bg-zinc-800/50 dark:text-text-secondary dark:border-border';
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-8 relative">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-zinc-900 dark:text-foreground uppercase italic">
                        Orders
                    </h1>
                    <p className="text-sm font-bold text-text-secondary uppercase tracking-widest mt-2">
                        Process and track customer orders
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                    {/* Search */}
                    <div className="relative w-full max-w-md">
                        <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-secondary" />
                        <input
                            type="text"
                            placeholder="Search by Tracking ID, Name, Email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full rounded-2xl border-zinc-200 py-3 pl-12 pr-4 text-sm font-bold uppercase tracking-tight focus:ring-2 focus:ring-zinc-900 dark:border-border dark:bg-card dark:text-foreground dark:focus:ring-foreground transition-all outline-none"
                        />
                    </div>

                    <button
                        onClick={() => setSortAsc(!sortAsc)}
                        className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-card border border-zinc-200 dark:border-border rounded-2xl text-[10px] font-black uppercase tracking-widest text-zinc-900 dark:text-foreground hover:bg-zinc-50 dark:hover:bg-card transition-colors"
                    >
                        {sortAsc ? <BarsArrowUpIcon className="h-4 w-4" /> : <BarsArrowDownIcon className="h-4 w-4" />}
                        Sort Date: {sortAsc ? "Oldest First" : "Newest First"}
                    </button>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl font-bold text-sm">
                        Database Error: {error}
                    </div>
                )}

                <div className="rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm dark:border-border dark:bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm border-separate border-spacing-y-2">
                            <thead>
                                <tr className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">
                                    <th className="px-6 pb-2">Tracking ID</th>
                                    <th className="px-6 pb-2">Customer</th>
                                    <th className="px-6 pb-2">Items</th>
                                    <th className="px-6 pb-2">Total</th>
                                    <th className="px-6 pb-2">Status</th>
                                    <th className="px-6 pb-2 text-right">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                                {isLoading ? (
                                    [1, 2, 3].map(i => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan={6} className="px-6 py-8 bg-zinc-50 dark:bg-zinc-800/20 rounded-xl" />
                                        </tr>
                                    ))
                                ) : filteredAndSortedOrders.length > 0 ? (
                                    filteredAndSortedOrders.map((order) => (
                                        <tr key={order.id} className="group transition-all hover:bg-zinc-50 dark:hover:bg-card/50">
                                            <td className="px-6 py-5">
                                                <button 
                                                    onClick={() => setSelectedOrder(order)}
                                                    className="font-black text-primary hover:text-red-700 dark:text-red-500 dark:hover:text-red-400 text-sm tracking-widest uppercase italic bg-red-50 dark:bg-red-500/10 px-3 py-1.5 rounded-lg transition-colors"
                                                >
                                                    {order.tracking_id || "MISSING-TRK-ID"}
                                                </button>
                                            </td>
                                            <td className="px-6 py-5">
                                                <p className="text-sm font-bold text-zinc-900 dark:text-foreground uppercase tracking-tight">
                                                    {order.full_name}
                                                </p>
                                                <p className="text-[10px] font-bold text-text-secondary truncate max-w-[150px]">
                                                    {order.email}
                                                </p>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="text-xs font-bold text-zinc-600 dark:text-text-secondary">
                                                    {order.order_items?.length || 0} items
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 font-black text-zinc-900 dark:text-foreground italic">
                                                ₹{order.total_amount.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest italic border ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">
                                                    {new Date(order.created_at).toLocaleDateString()}
                                                </p>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-text-secondary font-bold uppercase tracking-widest italic">
                                            No orders found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Selected Order Modal */}
                {selectedOrder && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                        <div className="bg-white dark:bg-background w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-zinc-200 dark:border-border shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                            <div className="sticky top-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-border p-6 flex items-center justify-between z-10">
                                <div>
                                    <h2 className="text-2xl font-black italic uppercase tracking-tighter text-zinc-900 dark:text-foreground">
                                        Order Details
                                    </h2>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="text-[10px] font-bold tracking-widest uppercase text-text-secondary">Tracking:</span>
                                        <span className="text-xs font-black tracking-widest uppercase italic text-primary bg-primary/10 px-2 py-0.5 rounded">
                                            {selectedOrder.tracking_id || "N/A"}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <select
                                        value={selectedOrder.status}
                                        onChange={(e) => handleStatusUpdate(selectedOrder.id, e.target.value)}
                                        className="bg-zinc-100 dark:bg-card border-none rounded-xl text-[10px] font-black uppercase tracking-widest py-2 px-4 focus:ring-2 focus:ring-primary outline-none cursor-pointer text-zinc-900 dark:text-foreground"
                                    >
                                        <option value="pending">Status: Pending</option>
                                        <option value="shipped">Status: Shipped</option>
                                        <option value="completed">Status: Completed</option>
                                        <option value="cancelled">Status: Cancelled</option>
                                    </select>
                                    <button 
                                        onClick={() => setSelectedOrder(null)}
                                        className="p-2 text-text-secondary hover:text-zinc-900 dark:hover:text-foreground hover:bg-zinc-100 dark:hover:bg-card rounded-full transition-colors"
                                    >
                                        <XMarkIcon className="h-6 w-6" />
                                    </button>
                                </div>
                            </div>

                            <div className="p-6 md:p-8 space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Customer block */}
                                    <div className="bg-zinc-50 dark:bg-card/50 rounded-2xl p-6 border border-zinc-200 dark:border-border">
                                        <h3 className="text-[10px] font-black tracking-widest uppercase text-text-secondary mb-4 border-b border-zinc-200 dark:border-border pb-2">
                                            Customer Information
                                        </h3>
                                        <div className="space-y-3">
                                            <div>
                                                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Name</p>
                                                <p className="text-sm font-bold text-zinc-900 dark:text-foreground">{selectedOrder.full_name}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Email</p>
                                                <p className="text-sm font-bold text-zinc-900 dark:text-foreground/80">{selectedOrder.email}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Payment Method</p>
                                                <p className="text-sm font-black uppercase italic tracking-widest text-primary">
                                                    {selectedOrder.payment_method === 'cod' ? 'Cash on Delivery' : 'Online'}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Date Placed</p>
                                                <p className="text-sm font-bold text-zinc-900 dark:text-foreground/80">
                                                    {new Date(selectedOrder.created_at).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Shipping block */}
                                    <div className="bg-zinc-50 dark:bg-card/50 rounded-2xl p-6 border border-zinc-200 dark:border-border">
                                        <h3 className="text-[10px] font-black tracking-widest uppercase text-text-secondary mb-4 border-b border-zinc-200 dark:border-border pb-2">
                                            Fulfillment Details
                                        </h3>
                                        <div className="space-y-3">
                                            <div>
                                                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest">Delivery Address</p>
                                                <p className="text-sm font-bold text-zinc-900 dark:text-foreground/80 mt-1">{selectedOrder.address}</p>
                                                <p className="text-sm font-bold text-zinc-900 dark:text-foreground/80">{selectedOrder.city}, {selectedOrder.state}</p>
                                                <p className="text-sm font-bold text-zinc-900 dark:text-foreground/80">{selectedOrder.postal_code}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Items Table */}
                                <div>
                                    <h3 className="text-[10px] font-black tracking-widest uppercase text-text-secondary mb-4 border-b border-zinc-200 dark:border-border pb-2">
                                        Ordered Items
                                    </h3>
                                    <div className="rounded-xl border border-zinc-200 dark:border-border bg-white dark:bg-card overflow-hidden">
                                        <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
                                            {selectedOrder.order_items?.map((item: any) => (
                                                <li key={item.id} className="p-4 flex flex-col sm:flex-row gap-4 hover:bg-zinc-50 dark:hover:bg-card/50 transition-colors">
                                                    <div className="flex-1">
                                                        <h4 className="text-sm font-black uppercase italic tracking-widest text-zinc-900 dark:text-foreground">
                                                            {item.product_name || "Unknown Product"}
                                                        </h4>
                                                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-bold tracking-[0.2em] uppercase text-text-secondary">
                                                            <span>Size: {item.size}</span>
                                                            <span>Color: {item.color}</span>
                                                            <span>Qty: {item.quantity}</span>
                                                        </div>
                                                    </div>
                                                    <div className="text-right flex flex-col justify-center">
                                                        <p className="text-sm font-black italic text-zinc-900 dark:text-foreground">
                                                            ₹{item.price.toLocaleString()}
                                                        </p>
                                                        <p className="text-[10px] font-bold text-text-secondary tracking-widest uppercase mt-0.5">
                                                            Sub: ₹{(item.price * item.quantity).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="bg-zinc-50 dark:bg-card/50 p-6 border-t border-zinc-200 dark:border-border">
                                            <div className="flex justify-between text-sm text-zinc-600 dark:text-text-secondary mb-2">
                                                <span className="uppercase tracking-widest font-bold text-[10px]">Subtotal (Recorded)</span>
                                                <span className="font-bold text-zinc-900 dark:text-foreground">₹{selectedOrder.subtotal?.toLocaleString() || selectedOrder.total_amount?.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between text-sm text-zinc-600 dark:text-text-secondary mb-4 border-b border-zinc-200 dark:border-border pb-4">
                                                <span className="uppercase tracking-widest font-bold text-[10px]">Shipping</span>
                                                <span className="font-bold text-zinc-900 dark:text-foreground">{selectedOrder.shipping === 0 ? 'Free' : `₹${selectedOrder.shipping?.toLocaleString() || 149}`}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs font-black uppercase tracking-[0.2em] text-zinc-900 dark:text-foreground">Grand Total</span>
                                                <span className="text-xl font-black text-primary italic">₹{selectedOrder.total_amount.toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
