"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp, signInWithGoogle } from "@/lib/auth-actions";

export default function RegisterPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        const result = await signUp(email, password, fullName);

        if (result.success) {
            // Sign up successful - depending on Supabase config, 
            // the user might need to confirm email or might be logged in immediately.
            // By default, it might require confirmation. Let's redirect to account and see.
            router.push("/account");
            router.refresh();
        } else {
            setError(result.error || "Failed to create account");
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-background">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <h2 className="mt-10 text-center text-3xl font-black leading-9 tracking-tighter text-foreground italic uppercase">
                    Join MenzoHub
                </h2>
                <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">
                    Create your account for a premium experience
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
                            htmlFor="name"
                            className="block text-[10px] font-black uppercase tracking-widest text-text-secondary italic"
                        >
                            Full Name
                        </label>
                        <div className="mt-2">
                            <input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                className="block w-full rounded-xl border-border bg-card py-4 px-4 text-foreground placeholder:text-zinc-600 shadow-sm focus:border-primary focus:ring-primary focus:ring-2 sm:text-xs transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="block text-[10px] font-black uppercase tracking-widest text-text-secondary italic"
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
                                className="block w-full rounded-xl border-border bg-card py-4 px-4 text-foreground placeholder:text-zinc-600 shadow-sm focus:border-primary focus:ring-primary focus:ring-2 sm:text-xs transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-[10px] font-black uppercase tracking-widest text-text-secondary italic"
                        >
                            Password
                        </label>
                        <div className="mt-2">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="block w-full rounded-xl border-border bg-card py-4 px-4 text-foreground placeholder:text-zinc-600 shadow-sm focus:border-primary focus:ring-primary focus:ring-2 sm:text-xs transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex w-full justify-center rounded-xl bg-primary px-3 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white shadow-lg hover:bg-red-700 hover:shadow-primary/20 hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed italic"
                        >
                            {isLoading ? "Creating account..." : "Create account"}
                        </button>
                    </div>
                </form>

                <div className="mt-8">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-border" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-background px-2 text-[10px] uppercase font-bold tracking-[0.2em] text-text-secondary italic">
                                Or continue with
                            </span>
                        </div>
                    </div>

                    <div className="mt-6">
                        <button
                            onClick={async () => {
                                setIsLoading(true);
                                const result = await signInWithGoogle();
                                if (!result.success) {
                                    setError(result.error || "Failed to sign up with Google");
                                    setIsLoading(false);
                                }
                            }}
                            disabled={isLoading}
                            className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-card px-3 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-foreground hover:bg-card hover:-translate-y-0.5 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-50 disabled:cursor-not-allowed italic"
                        >
                            <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            <span className="text-foreground">Google</span>
                        </button>
                    </div>
                </div>

                <p className="mt-10 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">
                    Already have an account?{' '}
                    <Link
                        href="/login"
                        className="font-black leading-6 text-foreground hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary pb-1 italic"
                    >
                        Sign in instead
                    </Link>
                </p>
            </div>
        </div>
    );
}
