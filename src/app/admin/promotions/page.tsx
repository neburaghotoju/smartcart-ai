'use client';

import React from 'react';

export default function PromotionsPage() {
    return (
        <div className="max-w-[1440px] mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-headline-md text-display-lg text-on-surface">Promotions & Offers</h2>
                    <p className="font-body-md text-on-surface-variant">Create and manage discount codes, seasonal sales, and AI-optimized pricing.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-lg font-label-md shadow-soft hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        New Promotion
                    </button>
                </div>
            </div>

            <div className="bg-surface-container-lowest p-gutter rounded-xl shadow-soft border border-outline-variant/30 min-h-[400px] flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-tertiary-container/20 text-tertiary rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-5xl">sell</span>
                </div>
                <h3 className="text-headline-sm font-bold text-on-surface mb-2">Promotions Engine</h3>
                <p className="text-body-lg text-on-surface-variant max-w-md">
                    The promotions engine is currently under development. This module will allow you to run dynamic pricing campaigns and track their effectiveness in real-time.
                </p>
            </div>
        </div>
    );
}
