"use client";

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, signOut } = useAuth();

  return (
    <ProtectedRoute>
      <div className="bg-background min-h-screen">
        <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
          <div className="flex flex-col gap-stack-lg">
            <header className="flex flex-col gap-stack-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-container/10 border border-primary-container/20 rounded-full w-fit">
                <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
                <span className="text-primary font-bold text-[10px] uppercase tracking-wider">YOUR ACCOUNT</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-primary">Member Profile</h1>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
              {/* User Card */}
              <div className="lg:col-span-1">
                <section className="bg-white/80 backdrop-blur-md p-stack-lg rounded-2xl shadow-sm border border-white/30 flex flex-col items-center text-center gap-stack-md">
                  <div className="w-24 h-24 bg-surface-container-highest rounded-full flex items-center justify-center text-primary border-4 border-white shadow-sm">
                    <span className="material-symbols-outlined text-5xl">person</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-bold text-on-surface truncate w-full max-w-[200px]">
                      {user?.email?.split('@')[0]}
                    </h2>
                    <p className="text-on-surface-variant text-sm">{user?.email}</p>
                  </div>
                  <div className="bg-primary-container/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase">
                    Verified Member
                  </div>
                  <button 
                    onClick={() => signOut()}
                    className="mt-4 w-full py-3 border-2 border-error text-error rounded-xl font-bold hover:bg-error/5 transition-all active:scale-[0.98]"
                  >
                    Log Out
                  </button>
                </section>
              </div>

              {/* Account Details & Recent Activity */}
              <div className="lg:col-span-2 flex flex-col gap-gutter">
                <section className="bg-white/80 backdrop-blur-md p-stack-lg rounded-2xl shadow-sm border border-white/30 flex flex-col gap-stack-lg">
                  <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
                    <h2 className="text-xl font-bold text-on-surface">Account Details</h2>
                    <button className="text-primary text-sm font-bold hover:underline flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">edit</span> Edit
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-outline uppercase tracking-widest">USER ID</span>
                      <p className="text-on-surface font-mono text-xs truncate bg-surface-container-low p-2 rounded-lg">
                        {user?.id}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-outline uppercase tracking-widest">JOINED ON</span>
                      <p className="text-on-surface font-medium">
                        {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-outline uppercase tracking-widest">EMAIL STATUS</span>
                      <div className="flex items-center gap-1 text-green-600 font-medium">
                        <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                        Verified
                      </div>
                    </div>
                  </div>
                </section>

                <section className="bg-white/80 backdrop-blur-md p-stack-lg rounded-2xl shadow-sm border border-white/30 flex flex-col gap-stack-lg">
                  <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
                    <h2 className="text-xl font-bold text-on-surface">Recent Shopping</h2>
                  </div>
                  
                  <div className="flex flex-col items-center justify-center py-8 text-center text-on-surface-variant gap-2">
                    <span className="material-symbols-outlined text-4xl opacity-20">shopping_bag</span>
                    <p>No recent orders found.</p>
                    <Link href="/products" className="text-primary font-bold hover:underline">
                      Start Shopping
                    </Link>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
