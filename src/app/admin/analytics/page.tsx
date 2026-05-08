'use client';

import React from 'react';

export default function AnalyticsPage() {
    return (
        <div className="max-w-[1440px] mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-headline-md text-display-lg text-on-surface">Advanced Analytics</h2>
                    <p className="font-body-md text-on-surface-variant">Deep dive into sales data, user behavior, and predictive business insights.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg font-label-md text-on-surface hover:bg-surface-container transition-colors">
                        <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                        Date Range
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-lg font-label-md shadow-soft hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-[20px]">insights</span>
                        Generate AI Report
                    </button>
                </div>
            </div>

            <div className="bg-surface-container-lowest p-gutter rounded-xl shadow-soft border border-outline-variant/30 min-h-[400px] flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-primary-container/20 text-primary rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-5xl">analytics</span>
                </div>
                <h3 className="text-headline-sm font-bold text-on-surface mb-2">Business Intelligence</h3>
                <p className="text-body-lg text-on-surface-variant max-w-md">
                    Our AI-driven analytics suite is being calibrated. You'll soon see comprehensive charts, heatmaps, and trend projections to help grow your business.
                </p>
            </div>
        </div>
    );
}
