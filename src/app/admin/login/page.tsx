'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { error: loginError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (loginError) throw loginError;

            // Check if user is admin (this will be double checked by the protected route)
            const adminEmails = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || '').split(',').map(e => e.trim().toLowerCase());
            if (!adminEmails.includes(email.toLowerCase())) {
                await supabase.auth.signOut();
                throw new Error('Access denied. This account is not an authorized administrator.');
            }

            router.push('/admin');
            router.refresh();
        } catch (err: any) {
            setError(err.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-surface flex items-center justify-center p-gutter relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-tertiary/5 rounded-full blur-[100px]"></div>

            <div className="w-full max-w-md z-10">
                <div className="bg-surface-container-lowest p-8 md:p-10 rounded-[2rem] border border-outline-variant shadow-xl shadow-primary/5 ai-glow">
                    <div className="flex flex-col items-center mb-8 text-center">
                        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-on-primary mb-4 shadow-lg shadow-primary/20">
                            <span className="material-symbols-outlined text-4xl">shopping_cart</span>
                        </div>
                        <h1 className="text-headline-md font-headline-md font-extrabold text-primary">SmartCart AI</h1>
                        <p className="text-on-surface-variant font-medium mt-2">Admin Dashboard Access</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && (
                            <div className="bg-error-container text-on-error-container p-4 rounded-xl text-body-sm flex items-start gap-3 border border-error/20">
                                <span className="material-symbols-outlined text-xl flex-shrink-0">error</span>
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-label-md font-label-md text-on-surface ml-1">Email Address</label>
                            <div className="relative group">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">mail</span>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@smartcart.ai"
                                    className="w-full bg-surface-container border border-outline-variant rounded-2xl pl-12 pr-4 py-3.5 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-body-md"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-label-md font-label-md text-on-surface">Password</label>
                                <a href="#" className="text-label-sm text-primary hover:underline">Forgot?</a>
                            </div>
                            <div className="relative group">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">lock</span>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-surface-container border border-outline-variant rounded-2xl pl-12 pr-4 py-3.5 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-body-md"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-on-primary py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <span>Sign In to Dashboard</span>
                                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 pt-6 border-t border-outline-variant text-center">
                        <Link href="/" className="text-label-md text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">arrow_back</span>
                            Back to Storefront
                        </Link>
                    </div>
                </div>
                
                <p className="text-center text-on-surface-variant/60 text-label-sm mt-8">
                    © 2026 SmartCart AI Admin System. Protected Area.
                </p>
            </div>
        </div>
    );
}
