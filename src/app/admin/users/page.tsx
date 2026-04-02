"use client";

import AdminLayout from "@/components/AdminLayout";
import { getAllUsers, toggleAdminStatus } from "@/lib/auth-actions";
import {
    UserIcon,
    ShieldCheckIcon,
    ShieldExclamationIcon,
    EnvelopeIcon,
    CalendarIcon
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

export default function AdminUsers() {
    const [users, setUsers] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    async function fetchUsers() {
        setIsLoading(true);
        const result = await getAllUsers();
        if (result.success) {
            setUsers(result.users || []);
        }
        setIsLoading(false);
    }

    async function handleToggleAdmin(userId: string, currentStatus: boolean) {
        if (confirm(`Are you sure you want to ${currentStatus ? 'remove' : 'grant'} admin privileges?`)) {
            const result = await toggleAdminStatus(userId, currentStatus);
            if (result.success) {
                setUsers(users.map(u =>
                    u.id === userId ? { ...u, is_admin: !currentStatus } : u
                ));
            }
        }
    }

    return (
        <AdminLayout>
            <div className="space-y-8">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-zinc-900 dark:text-foreground uppercase italic">
                        User Access
                    </h1>
                    <p className="text-sm font-bold text-text-secondary uppercase tracking-widest mt-2">
                        Manage permissions and view customer base
                    </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm dark:border-border dark:bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm border-separate border-spacing-y-2">
                            <thead>
                                <tr className="text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">
                                    <th className="px-6 pb-2">User</th>
                                    <th className="px-6 pb-2">Account ID</th>
                                    <th className="px-6 pb-2">Status</th>
                                    <th className="px-6 pb-2">Joined</th>
                                    <th className="px-6 pb-2 text-right">Role Management</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                                {isLoading ? (
                                    [1, 2, 3].map(i => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan={5} className="px-6 py-8 bg-zinc-50 dark:bg-zinc-800/20 rounded-xl" />
                                        </tr>
                                    ))
                                ) : users.length > 0 ? (
                                    users.map((user) => (
                                        <tr key={user.id} className="group transition-all hover:bg-zinc-50 dark:hover:bg-card/50">
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center text-foreground font-black italic uppercase ${user.is_admin ? 'bg-card dark:bg-white dark:text-zinc-900' : 'bg-zinc-200 dark:bg-zinc-800 text-text-secondary'}`}>
                                                        {user.email?.[0]}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-zinc-900 dark:text-foreground uppercase tracking-tight">
                                                            {user.full_name || 'Anonymous User'}
                                                        </p>
                                                        <p className="text-[10px] font-bold text-text-secondary flex items-center gap-1">
                                                            <EnvelopeIcon className="h-3 w-3" />
                                                            {user.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <code className="text-[10px] font-bold text-text-secondary bg-zinc-50 dark:bg-zinc-800 px-2 py-1 rounded">
                                                    {user.id.slice(0, 8)}...
                                                </code>
                                            </td>
                                            <td className="px-6 py-5">
                                                {user.is_admin ? (
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-emerald-600 italic">
                                                        <ShieldCheckIcon className="h-4 w-4" />
                                                        Admin
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-text-secondary italic">
                                                        <UserIcon className="h-4 w-4" />
                                                        Customer
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-5">
                                                <p className="text-xs font-bold text-zinc-600 dark:text-text-secondary flex items-center gap-1">
                                                    <CalendarIcon className="h-3 w-3" />
                                                    {new Date(user.updated_at).toLocaleDateString()}
                                                </p>
                                            </td>
                                            <td className="px-6 py-5 text-right">
                                                <button
                                                    onClick={() => handleToggleAdmin(user.id, user.is_admin)}
                                                    className={`rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all border ${user.is_admin
                                                            ? 'text-red-500 border-red-100 hover:bg-red-50 dark:border-red-900/30 dark:hover:bg-red-900/20'
                                                            : 'text-zinc-900 border-zinc-200 hover:bg-zinc-50 dark:text-foreground dark:border-border dark:hover:bg-card'
                                                        }`}
                                                >
                                                    {user.is_admin ? 'Demote to User' : 'Promote to Admin'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-text-secondary font-bold uppercase tracking-widest italic">
                                            No users found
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
