"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from 'next/image';
import { ShoppingBagIcon, MagnifyingGlassIcon, UserIcon, HeartIcon, SunIcon, MoonIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useTheme } from "@/components/ThemeProvider";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useAuthStore } from "@/store/authStore";
import { signOut } from "@/lib/auth-actions";

export default function Header() {
    const { items, openCart } = useCartStore();
    const { items: wishlistItems } = useWishlistStore();
    const { user, isAdmin } = useAuthStore();
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [isHydrated, setIsHydrated] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Handle Hydration
    useEffect(() => {
        setIsHydrated(true);
    }, []);

    // Calculate total number of items in the cart
    const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);
    const wishlistCount = wishlistItems.length;

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
            setSearchQuery("");
        }
    };

    return (
        <header className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
            isScrolled 
            ? "bg-background/80 backdrop-blur-md border-border shadow-lg" 
            : "bg-transparent border-transparent"
        }`}>
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                
                {/* Mobile Menu Button */}
                <div className="flex items-center md:hidden pr-2">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 text-foreground/70 hover:text-primary transition-colors focus:outline-none"
                    >
                        {isMobileMenuOpen ? (
                            <XMarkIcon className="h-6 w-6" />
                        ) : (
                            <Bars3Icon className="h-6 w-6" />
                        )}
                    </button>
                </div>

                {/* Logo */}
                <div className="flex flex-1 items-center">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative h-12 w-28 md:h-16 md:w-36 overflow-hidden transition-transform group-hover:scale-105">
                            <Image
                                src="/logo.png"
                                alt="Menzo Hub Men's Wear"
                                fill
                                className="object-contain object-left md:object-left"
                                priority
                            />
                        </div>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex flex-1 justify-center gap-8">
                    <Link href="/products" className="text-xs font-bold text-foreground/70 hover:text-primary transition-colors uppercase tracking-[0.2em]">
                        New Arrivals
                    </Link>
                    <Link href="/products" className="text-xs font-bold text-foreground/70 hover:text-primary transition-colors uppercase tracking-[0.2em]">
                        Shop All
                    </Link>
                    <Link href="/products" className="text-xs font-bold text-foreground/70 hover:text-primary transition-colors uppercase tracking-[0.2em]">
                        Accessories
                    </Link>
                    <Link href="/products" className="text-xs font-bold text-foreground/70 hover:text-primary transition-colors uppercase tracking-[0.2em]">
                        Collections
                    </Link>
                </nav>

                {/* Icons */}
                <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4">
                    <div className="relative flex items-center">
                        {isSearchOpen ? (
                            <form onSubmit={handleSearch} className="flex items-center">
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Search..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onBlur={() => !searchQuery && setIsSearchOpen(false)}
                                    className="w-24 sm:w-48 lg:w-64 rounded-full border-zinc-300 py-1.5 pl-4 pr-10 text-sm focus:ring-zinc-900 dark:bg-zinc-900 dark:border-zinc-700 dark:text-white dark:focus:ring-white transition-all outline-none"
                                />
                                <button type="submit" className="absolute right-2 px-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
                                    <MagnifyingGlassIcon className="h-5 w-5" />
                                </button>
                            </form>
                        ) : (
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-colors p-2"
                            >
                                <span className="sr-only">Search</span>
                                <MagnifyingGlassIcon className="h-6 w-6" />
                            </button>
                        )}
                    </div>

                    <Link
                        href="/wishlist"
                        className="hidden sm:flex group relative items-center text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-colors p-2"
                    >
                        <span className="sr-only">Wishlist</span>
                        <HeartIcon className="h-6 w-6" />
                        {isHydrated && wishlistCount > 0 && (
                            <span className="absolute right-1 top-1 flex h-4.5 w-4.5 min-w-[1.125rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white shadow-lg shadow-red-500/20">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    <div className="relative hidden sm:block">
                        <button
                            onClick={() => user ? setIsAccountMenuOpen(!isAccountMenuOpen) : router.push("/login")}
                            className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-colors p-2 focus:outline-none"
                        >
                            <span className="sr-only">Account</span>
                            {user?.user_metadata?.avatar_url ? (
                                <div className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-transparent transition-all hover:ring-primary inline-block align-middle">
                                    <Image 
                                        src={user.user_metadata.avatar_url}
                                        alt={user.user_metadata.full_name || "Profile"}
                                        fill
                                        className="object-cover"
                                        sizes="32px"
                                    />
                                </div>
                            ) : (
                                <UserIcon className="h-6 w-6 inline-block align-middle" />
                            )}
                            {user && !user?.user_metadata?.avatar_url && <span className="absolute right-2 bottom-2 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-950" />}
                        </button>

                        {user && isAccountMenuOpen && (
                            <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-xl border border-zinc-200 bg-white p-2 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900">
                                <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800 mb-1">
                                    <p className="text-xs font-medium text-zinc-500 truncate">{user.email}</p>
                                    {isAdmin && <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mt-0.5 italic">Administrator</p>}
                                </div>
                                {isAdmin && (
                                    <Link
                                        href="/admin"
                                        className="block rounded-lg px-3 py-2 text-sm font-black text-zinc-900 hover:bg-zinc-100 dark:text-white dark:hover:bg-zinc-800 italic uppercase tracking-wider"
                                        onClick={() => setIsAccountMenuOpen(false)}
                                    >
                                        Admin Panel
                                    </Link>
                                )}
                                <Link
                                    href="/account?tab=orders"
                                    className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                                    onClick={() => setIsAccountMenuOpen(false)}
                                >
                                    Order History
                                </Link>
                                <button
                                    onClick={() => {
                                        signOut();
                                        setIsAccountMenuOpen(false);
                                    }}
                                    className="w-full text-left block rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                                >
                                    Sign Out
                                </button>
                            </div>
                        )}
                    </div>
                    <button
                        onClick={openCart}
                        className="group relative flex items-center text-foreground/70 hover:text-primary transition-colors p-2"
                    >
                        <span className="sr-only">Cart</span>
                        <ShoppingBagIcon className="h-6 w-6" />
                        {isHydrated && cartItemCount > 0 && (
                            <span className="absolute right-1 top-1 flex h-4.5 w-4.5 min-w-[1.125rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white shadow-lg shadow-primary/20">
                                {cartItemCount}
                            </span>
                        )}
                    </button>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="flex items-center justify-center p-2 rounded-full hover:bg-foreground/10 transition-colors text-foreground/70 hover:text-primary"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? (
                            <SunIcon className="h-6 w-6" />
                        ) : (
                            <MoonIcon className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Panel */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-16 left-0 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-lg z-40">
                    <nav className="flex flex-col py-4 px-6 gap-4">
                        <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest border-b border-border pb-2">
                            New Arrivals
                        </Link>
                        <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest border-b border-border pb-2">
                            Shop All
                        </Link>
                        <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest border-b border-border pb-2">
                            Accessories
                        </Link>
                        <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest border-b border-border pb-2">
                            Collections
                        </Link>
                        <div className="flex justify-between items-center pt-2">
                             <Link href="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 text-sm font-bold text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest">
                                <HeartIcon className="h-5 w-5" /> Wishlist
                            </Link>
                            <button onClick={() => { setIsMobileMenuOpen(false); user ? router.push("/account") : router.push("/login"); }} className="flex items-center gap-2 text-sm font-bold text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest">
                                <UserIcon className="h-5 w-5" /> Account
                            </button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
