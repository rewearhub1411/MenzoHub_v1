"use client";

import AdminLayout from "@/components/AdminLayout";
import { getAllOrders, updateOrderStatus } from "@/app/actions/order";
import {
    CheckCircleIcon,
    ClockIcon,
    TruckIcon,
    ChevronRightIcon,
    MagnifyingGlassIcon
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

export default function AdminOrders() {
    const [orders, setOrders] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchOrders();
    }, []);

    async function fetchOrders() {
        setIsLoading(true);
        const result = await getAllOrders();
        if (result.success) {
            setOrders(result.orders || []);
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
        }
    }

    const filteredOrders = orders.filter(order =>
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800';
            case 'shipped': return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800';
            case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800';
            default: return 'bg-zinc-50 text-zinc-600 border-zinc-200 dark:bg-zinc-800/50 dark:text-zinc-400 dark:border-zinc-800';
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-8">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase italic">
                        Orders
                    </h1>
                    <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mt-2">
                        Process and track customer orders
                    </p>
                </div>

                {/* Search */}
                <div className="relative max-w-md">
                    <MagnifyingGlassIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
                    <input
                        type="text"
                        placeholder="Search by Order ID or Customer..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-2xl border-zinc-200 py-3 pl-12 pr-4 text-sm font-bold uppercase tracking-tight focus:ring-2 focus:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:ring-white transition-all outline-none"
                    />
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm border-separate border-spacing-y-2">
                            <thead>
                                <tr className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
                                    <th className="px-6 pb-2">Order Info</th>
                                    <th className="px-6 pb-2">Customer</th>
                                    <th className="px-6 pb-2">Items</th>
                                    <th className="px-6 pb-2">Total</th>
                                    <th className="px-6 pb-2">Status</th>
                                    <th className="px-6 pb-2 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                                {isLoading ? (
                                    [1, 2, 3].map(i => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan={6} className="px-6 py-8 bg-zinc-50 dark:bg-zinc-800/20 rounded-xl" />
                                        </tr>
                                    ))
                                ) : filteredOrders.length > 0 ? (
                                    filteredOrders.map((order) => (
                                        <tr key={order.id} className="group transition-all hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                                            <td className="px-6 py-5">
                                                <p className="font-black text-zinc-900 dark:text-white text-xs tracking-tighter uppercase">
                                                    #{order.id.slice(0, 8)}
                                                </p>
                                                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">
                                                    {new Date(order.created_at).toLocaleDateString()}
                                                </p>
                                            </td>
                                            <td className="px-6 py-5">
                                                <p className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-tight">
                                                    {order.full_name}
                                                </p>
                                                <p className="text-[10px] font-bold text-zinc-400 truncate max-w-[150px]">
                                                    {order.email}
                                                </p>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                                                    {order.order_items?.length || 0} items
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 font-black text-zinc-900 dark:text-white italic">
                                                ₹{order.total_amount.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest italic border ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <select
                                                    value={order.status}
                                                    onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                                                    className="bg-zinc-100 dark:bg-zinc-800 border-none rounded-lg text-[10px] font-black uppercase tracking-widest py-1.5 px-3 focus:ring-1 focus:ring-zinc-900 dark:focus:ring-white outline-none cursor-pointer"
                                                >
                                                    <option value="pending">Pending</option>
                                                    <option value="shipped">Shipped</option>
                                                    <option value="completed">Completed</option>
                                                    <option value="cancelled">Cancelled</option>
                                                </select>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-zinc-400 font-bold uppercase tracking-widest italic">
                                            No orders found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
