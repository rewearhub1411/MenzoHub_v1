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
    const [mobileSearchQuery, setMobileSearchQuery] = useState("");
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

    const handleMobileSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (mobileSearchQuery.trim()) {
            router.push(`/products?search=${encodeURIComponent(mobileSearchQuery)}`);
            setIsSearchOpen(false);
            setMobileSearchQuery("");
        }
    };

    return (
        <header className={`sticky top-0 z-50 w-full transition-all duration-300 border-b bg-background/95 backdrop-blur-xl border-border shadow-lg`}>
            <div className="mx-auto flex h-[88px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-2">
                
                {/* Mobile Menu Button */}
                <div className="flex items-center md:hidden shrink-0">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 text-foreground/80 hover:text-primary transition-colors focus:outline-none"
                    >
                        {isMobileMenuOpen ? (
                            <XMarkIcon className="h-7 w-7" />
                        ) : (
                            <Bars3Icon className="h-7 w-7" />
                        )}
                    </button>
                </div>

                {/* Logo - Center on mobile, Left on desktop */}
                <div className="flex flex-1 md:flex-none items-center justify-center md:justify-start">
                    <Link href="/" className="flex items-center group">
                        <div className="relative h-[68px] w-[136px] md:h-[80px] md:w-[160px] overflow-hidden transition-transform group-hover:scale-105">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/logo.png"
                                alt="Menzo Hub Men's Wear"
                                className="object-contain object-center md:object-left w-full h-full"
                            />
                        </div>
                    </Link>
                </div>

                {/* Center - Search Bar */}
                <div className="hidden md:flex flex-1 max-w-2xl px-12">
                    <form onSubmit={handleSearch} className="w-full relative group">
                        <div className="relative flex items-center w-full">
                            <input
                                type="text"
                                placeholder="Search premium collection..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900/50 py-3 pl-6 pr-12 text-sm focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500"
                            />
                            <button type="submit" className="absolute right-4 text-zinc-500 hover:text-primary transition-colors">
                                <MagnifyingGlassIcon className="h-5 w-5" />
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right - Icons */}
                <div className="flex shrink-0 items-center justify-end gap-2 md:gap-8">
                    {/* Mobile Search Icon Toggle */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="text-foreground/80 hover:text-primary transition-colors p-2"
                            aria-label="Toggle search"
                        >
                            {isSearchOpen ? (
                                <XMarkIcon className="h-7 w-7" />
                            ) : (
                                <MagnifyingGlassIcon className="h-7 w-7" />
                            )}
                        </button>
                    </div>

                    <Link
                        href="/wishlist"
                        className="hidden md:flex flex-col items-center group relative text-foreground/80 hover:text-primary transition-colors focus:outline-none"
                    >
                        <HeartIcon className="h-[26px] w-[26px]" />
                        <span className="text-[9px] uppercase font-bold mt-1.5 tracking-wider whitespace-nowrap text-text-secondary group-hover:text-primary">Save Items</span>
                        {isHydrated && wishlistCount > 0 && (
                            <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white shadow-lg">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    <div className="relative flex flex-col items-center group">
                        <button
                            onClick={() => user ? setIsAccountMenuOpen(!isAccountMenuOpen) : router.push("/login")}
                            className="flex flex-col items-center text-foreground/80 hover:text-primary transition-colors focus:outline-none"
                        >
                            {user?.user_metadata?.avatar_url ? (
                                <div className="relative h-[26px] w-[26px] overflow-hidden rounded-full ring-2 ring-primary transition-all hover:ring-primary/80">
                                    <Image 
                                        src={user.user_metadata.avatar_url}
                                        alt={user.user_metadata.full_name || "Profile"}
                                        fill
                                        className="object-cover"
                                        sizes="26px"
                                    />
                                </div>
                            ) : (
                                <UserIcon className="h-[26px] w-[26px]" />
                            )}
                            <span className="hidden md:block text-[9px] uppercase font-bold mt-1.5 tracking-wider whitespace-nowrap text-text-secondary group-hover:text-primary">My Account</span>
                            {user && !user?.user_metadata?.avatar_url && <span className="absolute right-0 top-0 block h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-950" />}
                        </button>

                        {user && isAccountMenuOpen && (
                            <div className="absolute right-0 top-[120%] mt-3 w-48 origin-top-right rounded-xl border border-zinc-200 bg-white p-2 shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 z-50">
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
                                    className="w-full text-left block rounded-lg px-3 py-2 text-sm text-primary hover:bg-red-50 dark:hover:bg-red-900/20"
                                >
                                    Sign Out
                                </button>
                            </div>
                        )}
                    </div>
                    
                    <Link
                        href="/cart"
                        className="group relative flex flex-col items-center text-foreground/80 hover:text-primary transition-colors focus:outline-none"
                    >
                        <ShoppingBagIcon className="h-[26px] w-[26px]" />
                        <span className="hidden md:block text-[9px] uppercase font-bold mt-1.5 tracking-wider whitespace-nowrap text-text-secondary group-hover:text-primary">Cart</span>
                        {isHydrated && cartItemCount > 0 && (
                            <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white shadow-lg">
                                {cartItemCount}
                            </span>
                        )}
                    </Link>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="hidden md:flex flex-col items-center justify-center text-foreground/80 hover:text-primary transition-colors focus:outline-none"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? (
                            <SunIcon className="h-[26px] w-[26px]" />
                        ) : (
                            <MoonIcon className="h-[26px] w-[26px]" />
                        )}
                        <span className="text-[9px] uppercase font-bold mt-1.5 tracking-wider whitespace-nowrap text-text-secondary group-hover:text-primary">Theme</span>
                    </button>
                </div>
            </div>

            {/* Mobile Search Bar */}
            {isSearchOpen && (
                <div className="md:hidden w-full bg-background/95 backdrop-blur-md border-b border-border px-4 py-3 z-40">
                    <form onSubmit={handleMobileSearch} className="relative flex items-center w-full">
                        <input
                            type="text"
                            placeholder="Search premium collection..."
                            value={mobileSearchQuery}
                            onChange={(e) => setMobileSearchQuery(e.target.value)}
                            autoFocus
                            className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900/50 py-3 pl-5 pr-12 text-sm focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500"
                        />
                        <button type="submit" className="absolute right-4 text-zinc-500 hover:text-primary transition-colors">
                            <MagnifyingGlassIcon className="h-5 w-5" />
                        </button>
                    </form>
                </div>
            )}

            {/* Mobile Navigation Panel */}
            {isMobileMenuOpen && (
                <div className="md:hidden w-full bg-background/95 backdrop-blur-md border-b border-border shadow-lg z-40">
                    <nav className="flex flex-col py-4 px-6 gap-6">
                        <div className="flex flex-col gap-6 pt-2">
                             <Link href="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 text-sm font-bold text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest border-b border-border pb-4">
                                <HeartIcon className="h-6 w-6" /> Save Items
                            </Link>
                            <button onClick={() => { setIsMobileMenuOpen(false); toggleTheme(); }} className="flex items-center gap-3 text-sm font-bold text-foreground/80 hover:text-primary transition-colors uppercase tracking-widest text-left">
                                {theme === 'dark' ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
                                Toggle Theme
                            </button>
                        </div>

                    </nav>
                </div>
            )}
        </header>
    );
}
