'use client';

import React from 'react';

export default function InventoryPage() {
    return (
        <div className="max-w-[1440px] mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-headline-md text-display-lg text-on-surface">Inventory Management</h2>
                    <p className="font-body-md text-on-surface-variant">Track and manage your stock levels with real-time AI inventory forecasting.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg font-label-md text-on-surface hover:bg-surface-container transition-colors">
                        <span className="material-symbols-outlined text-[20px]">download</span>
                        Export Report
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-lg font-label-md shadow-soft hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        Update Stock
                    </button>
                </div>
            </div>

            <div className="bg-surface-container-lowest p-gutter rounded-xl shadow-soft border border-outline-variant/30 min-h-[400px] flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-primary-container/20 text-primary rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-5xl">inventory_2</span>
                </div>
                <h3 className="text-headline-sm font-bold text-on-surface mb-2">Inventory Module</h3>
                <p className="text-body-lg text-on-surface-variant max-w-md">
                    The inventory management system is being integrated with your Supabase backend. Soon you'll be able to track stock levels, set low-stock alerts, and view AI-predicted demand.
                </p>
            </div>
        </div>
    );
}
