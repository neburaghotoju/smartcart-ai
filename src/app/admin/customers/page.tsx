'use client';

import React from 'react';

export default function CustomersPage() {
    return (
        <div className="max-w-[1440px] mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-headline-md text-display-lg text-on-surface">Customer Relations</h2>
                    <p className="font-body-md text-on-surface-variant">View customer profiles, purchase history, and AI-generated sentiment analysis.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg font-label-md text-on-surface hover:bg-surface-container transition-colors">
                        <span className="material-symbols-outlined text-[20px]">filter_list</span>
                        Filter Segments
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-lg font-label-md shadow-soft hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-[20px]">mail</span>
                        Send Campaign
                    </button>
                </div>
            </div>

            <div className="bg-surface-container-lowest p-gutter rounded-xl shadow-soft border border-outline-variant/30 min-h-[400px] flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-secondary-container/20 text-secondary rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-5xl">group</span>
                </div>
                <h3 className="text-headline-sm font-bold text-on-surface mb-2">Customer CRM</h3>
                <p className="text-body-lg text-on-surface-variant max-w-md">
                    We're finalizing the Customer Relationship Management module. You'll soon have access to detailed customer insights and personalized marketing tools.
                </p>
            </div>
        </div>
    );
}
