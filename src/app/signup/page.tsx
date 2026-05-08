"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError(null);

    const { error: signupError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/login`,
      }
    });

    if (signupError) {
      setError(signupError.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
      // Wait a bit then redirect
      setTimeout(() => {
        router.push('/login');
      }, 3000);
    }
  };

  return (
    <div className="bg-background min-h-screen flex items-center justify-center px-margin-mobile">
      <div className="max-w-md w-full flex flex-col gap-stack-lg">
        <header className="flex flex-col gap-stack-sm text-center">
          <Link href="/" className="inline-block mx-auto mb-4">
            <img 
              alt="SmartCart AI" 
              className="h-12 w-auto" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCqovQQ6tW9Vx31zmeqmkOB0bsocNOfdi4XKaA6Vj8B0K3gCezN5Gdt-TZvSSmQwIUk_VWXBKZ6l-TlenG7X2shNkzbZsM0JCXB3EgIyuu1QpzS4qF8IgADImuz6jwdYFwmQMXIob9mDc73wZ6kODB4Vw22937V8HMOfkJTNe-VwqfPxQaxMLRjwHaeazpdOna8f7YFZ7bYDN22lK8BppYckRnJCFHR6kLJTcNcs-l-99ok8maX6nxKbGd1j9ZEEwir-NIyogcN1Ci" 
            />
          </Link>
          <h1 className="text-3xl font-bold text-primary">Create Account</h1>
          <p className="text-on-surface-variant">
            Join SmartCart AI and find the best products faster.
          </p>
        </header>

        <section className="bg-white/80 backdrop-blur-md p-stack-lg rounded-2xl shadow-sm border border-white/30">
          {success ? (
            <div className="flex flex-col items-center gap-4 text-center py-8">
              <div className="w-16 h-16 bg-primary-container/20 rounded-full flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <h2 className="text-xl font-bold text-on-surface">Registration Successful!</h2>
              <p className="text-on-surface-variant">
                We&apos;ve sent a confirmation email to <span className="font-bold text-primary">{email}</span>. Please check your inbox to activate your account.
              </p>
              <p className="text-xs text-outline mt-4">Redirecting you to login page...</p>
            </div>
          ) : (
            <form className="flex flex-col gap-stack-lg" onSubmit={handleSignup}>
              {error && (
                <div className="bg-error-container text-on-error-container p-4 rounded-xl text-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">error</span>
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-stack-xs">
                <label className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">EMAIL ADDRESS</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-lg">mail</span>
                  <input 
                    className="w-full pl-12 pr-4 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all outline-none" 
                    placeholder="your@email.com" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-stack-xs">
                <label className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">PASSWORD</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-lg">lock</span>
                  <input 
                    className="w-full pl-12 pr-4 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all outline-none" 
                    placeholder="••••••••" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-stack-xs">
                <label className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">CONFIRM PASSWORD</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-lg">lock_reset</span>
                  <input 
                    className="w-full pl-12 pr-4 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all outline-none" 
                    placeholder="••••••••" 
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button 
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-md flex items-center justify-center gap-2 ${
                  loading ? 'bg-surface-dim cursor-not-allowed text-on-surface-variant' : 'bg-primary text-on-primary hover:brightness-110 active:scale-[0.98]'
                }`}
                disabled={loading}
                type="submit"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent"></div>
                    Creating account...
                  </>
                ) : (
                  'Sign Up'
                )}
              </button>
            </form>
          )}

          {!success && (
            <div className="mt-8 pt-6 border-t border-outline-variant/30 text-center">
              <p className="text-on-surface-variant text-sm">
                Already have an account?{' '}
                <Link href="/login" className="text-primary font-bold hover:underline">
                  Log in
                </Link>
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
