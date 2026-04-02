"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    Squares2X2Icon,
    ShoppingBagIcon,
    UsersIcon,
    ClipboardDocumentListIcon,
    ChevronLeftIcon,
    ArrowLeftOnRectangleIcon
} from "@heroicons/react/24/outline";
import { isAdmin } from "@/lib/auth-actions";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);

    useEffect(() => {
        async function checkAdmin() {
            const admin = await isAdmin();
            if (!admin) {
                router.push("/");
            } else {
                setIsAuthorized(true);
            }
        }
        checkAdmin();
    }, [router]);

    if (isAuthorized === null) {
        return (
            <div className="flex h-screen items-center justify-center bg-zinc-50 dark:bg-background">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-900 border-t-transparent dark:border-white" />
            </div>
        );
    }

    const navItems = [
        { name: "Dashboard", href: "/admin", icon: Squares2X2Icon },
        { name: "Products", href: "/admin/products", icon: ShoppingBagIcon },
        { name: "Orders", href: "/admin/orders", icon: ClipboardDocumentListIcon },
        { name: "Users", href: "/admin/users", icon: UsersIcon },
    ];

    return (
        <div className="flex min-h-screen bg-zinc-50 dark:bg-background">
            {/* Sidebar */}
            <aside className="fixed left-0 top-0 h-full w-64 border-r border-zinc-200 bg-white dark:border-border dark:bg-card">
                <div className="flex h-16 items-center px-6 border-b border-zinc-100 dark:border-border">
                    <Link href="/" className="text-xl font-black italic uppercase tracking-tighter text-zinc-900 dark:text-foreground">
                        MenzoHub. <span className="text-[10px] not-italic font-bold text-text-secondary">ADMIN</span>
                    </Link>
                </div>

                <nav className="p-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all uppercase tracking-tight ${isActive
                                    ? "bg-card text-foreground dark:bg-white dark:text-zinc-900 shadow-lg"
                                    : "text-text-secondary hover:bg-zinc-100 dark:hover:bg-card"
                                    }`}
                            >
                                <item.icon className="h-5 w-5" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 w-full p-4 border-t border-zinc-100 dark:border-border">
                    <button
                        onClick={() => router.push("/")}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-text-secondary hover:bg-zinc-100 dark:hover:bg-card transition-all uppercase tracking-tight"
                    >
                        <ChevronLeftIcon className="h-5 w-5" />
                        Back to Site
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 p-8">
                {children}
            </main>
        </div>
    );
}
