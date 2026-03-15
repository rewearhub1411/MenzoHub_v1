"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-actions";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        const result = await signIn(email, password);

        if (result.success) {
            router.push("/account");
            router.refresh();
        } else {
            setError(result.error || "Failed to sign in");
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-black">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <h2 className="mt-10 text-center text-3xl font-black leading-9 tracking-tighter text-white italic uppercase">
                    Welcome back
                </h2>
                <p className="mt-2 text-center text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em]">
                    Sign in to your MenzoHub account
                </p>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                {error && (
                    <div className="mb-4 rounded-xl p-4 text-[10px] font-bold uppercase tracking-widest bg-red-900/20 text-red-500 border border-red-900/30">
                        {error}
                    </div>
                )}
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 italic"
                        >
                            Email address
                        </label>
                        <div className="mt-2">
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="block w-full rounded-xl border-zinc-800 bg-zinc-900 py-4 px-4 text-white placeholder:text-zinc-600 shadow-sm focus:border-primary focus:ring-primary focus:ring-2 sm:text-xs transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="password"
                                className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 italic"
                            >
                                Password
                            </label>
                            <div className="text-[10px]">
                                <Link
                                    href="#"
                                    className="font-bold text-zinc-500 hover:text-primary transition-colors uppercase tracking-[0.2em]"
                                >
                                    Forgot password?
                                </Link>
                            </div>
                        </div>
                        <div className="mt-2">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="block w-full rounded-xl border-zinc-800 bg-zinc-900 py-4 px-4 text-white placeholder:text-zinc-600 shadow-sm focus:border-primary focus:ring-primary focus:ring-2 sm:text-xs transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex w-full justify-center rounded-xl bg-primary px-3 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white shadow-lg hover:bg-red-700 hover:shadow-primary/20 hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed italic"
                        >
                            {isLoading ? "Signing in..." : "Sign in"}
                        </button>
                    </div>
                </form>

                <p className="mt-10 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                    Not a member?{' '}
                    <Link
                        href="/register"
                        className="font-black leading-6 text-white hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary pb-1 italic"
                    >
                        Create an account
                    </Link>
                </p>
            </div>
        </div>
    );
}
