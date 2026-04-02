"use client";

import AdminLayout from "@/components/AdminLayout";
import {
    CurrencyRupeeIcon,
    ShoppingBagIcon,
    UsersIcon,
    ArrowUpIcon,
    ClockIcon
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { getDashboardStats } from "@/app/actions/dashboard";

export default function AdminDashboard() {
    const [data, setData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        setIsLoading(true);
        const result = await getDashboardStats();
        if (result.success) {
            setData(result);
        }
        setIsLoading(false);
    };

    const stats = [
        {
            name: "Total Revenue",
            value: data ? `₹${data.stats.totalRevenue.toLocaleString()}` : "₹0",
            change: "+0%",
            icon: CurrencyRupeeIcon
        },
        {
            name: "Total Orders",
            value: data ? data.stats.totalOrders.toString() : "0",
            change: "+0%",
            icon: ShoppingBagIcon
        },
        {
            name: "Total Customers",
            value: data ? data.stats.totalCustomers.toString() : "0",
            change: "+0%",
            icon: UsersIcon
        },
        {
            name: "Avg. Order Value",
            value: data ? `₹${Math.round(data.stats.avgOrderValue).toLocaleString()}` : "₹0",
            change: "+0%",
            icon: ArrowUpIcon
        },
    ];

    return (
        <AdminLayout>
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter text-zinc-900 dark:text-foreground uppercase italic">
                            Dashboard
                        </h1>
                        <p className="text-sm font-bold text-text-secondary uppercase tracking-widest mt-2">
                            System Overview & Metrics
                        </p>
                    </div>
                    <button
                        onClick={fetchStats}
                        className="rounded-full bg-card px-6 py-2 text-[10px] font-black text-foreground hover:bg-card dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition-all uppercase tracking-widest"
                    >
                        Refresh
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {isLoading ? (
                        [1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-32 animate-pulse rounded-2xl bg-zinc-100 dark:bg-zinc-800" />
                        ))
                    ) : (
                        stats.map((stat) => (
                            <div
                                key={stat.name}
                                className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-border dark:bg-card"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">
                                            {stat.name}
                                        </p>
                                        <p className="mt-2 text-2xl font-black italic text-zinc-900 dark:text-foreground">
                                            {stat.value}
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-zinc-50 p-3 dark:bg-zinc-800">
                                        <stat.icon className="h-6 w-6 text-zinc-900 dark:text-foreground" />
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center gap-1">
                                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-tight">
                                        {stat.change}
                                    </span>
                                    <span className="text-[10px] font-bold text-text-secondary uppercase tracking-tight">
                                        vs last period
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-border dark:bg-card">
                        <h2 className="text-xl font-black italic uppercase text-zinc-900 dark:text-foreground">
                            Recent Sales
                        </h2>
                        <div className="mt-8 space-y-6">
                            {isLoading ? (
                                [1, 2, 3].map(i => <div key={i} className="h-16 animate-pulse bg-zinc-50 dark:bg-zinc-800/50 rounded-xl" />)
                            ) : data?.recentSales.length > 0 ? (
                                data.recentSales.map((sale: any) => (
                                    <div key={sale.id} className="flex items-center justify-between border-b border-zinc-100 pb-4 last:border-0 dark:border-border">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-[10px] font-black text-text-secondary italic">
                                                ID
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-zinc-900 dark:text-foreground uppercase tracking-tight">{sale.customerName}</p>
                                                <p className="text-[10px] font-bold text-text-secondary uppercase tracking-widest flex items-center gap-1">
                                                    <ClockIcon className="h-3 w-3" />
                                                    {new Date(sale.time).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <p className="text-sm font-black text-zinc-900 dark:text-foreground italic">₹{sale.amount.toLocaleString()}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm font-bold text-text-secondary uppercase tracking-widest text-center py-8 italic">No recent sales</p>
                            )}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-border dark:bg-card">
                        <h2 className="text-xl font-black italic uppercase text-zinc-900 dark:text-foreground">
                            Inventory Alerts
                        </h2>
                        <div className="mt-8 space-y-6">
                            {isLoading ? (
                                [1, 2].map(i => <div key={i} className="h-16 animate-pulse bg-zinc-50 dark:bg-zinc-800/50 rounded-xl" />)
                            ) : data?.lowStockProducts.length > 0 ? (
                                data.lowStockProducts.map((product: any) => (
                                    <div key={product.id} className="flex items-center justify-between border-b border-zinc-100 pb-4 last:border-0 dark:border-border">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-lg bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                                                {product.image_url && <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-zinc-900 dark:text-foreground uppercase tracking-tight">{product.name}</p>
                                                <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest italic">Only {product.stock} left</p>
                                            </div>
                                        </div>
                                        <button className="rounded-full bg-card px-4 py-2 text-[10px] font-black text-foreground hover:bg-card dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition-all uppercase tracking-widest">
                                            Restock
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm font-bold text-text-secondary uppercase tracking-widest text-center py-8 italic">Inventory is healthy</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
