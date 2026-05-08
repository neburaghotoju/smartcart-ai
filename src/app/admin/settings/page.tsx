'use client';

import React from 'react';

export default function SettingsPage() {
    return (
        <div className="max-w-[1440px] mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-headline-md text-display-lg text-on-surface">Admin Settings</h2>
                    <p className="font-body-md text-on-surface-variant">Configure your store, manage API keys, and customize AI model parameters.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-lg font-label-md shadow-soft hover:opacity-90 transition-opacity">
                        Save Changes
                    </button>
                </div>
            </div>

            <div className="bg-surface-container-lowest p-gutter rounded-xl shadow-soft border border-outline-variant/30 min-h-[400px] flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-surface-container-high text-on-surface-variant rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-5xl">settings</span>
                </div>
                <h3 className="text-headline-sm font-bold text-on-surface mb-2">Configuration Portal</h3>
                <p className="text-body-lg text-on-surface-variant max-w-md">
                    The settings panel is being prepared for secure configuration management. This is where you'll control every aspect of your SmartCart AI experience.
                </p>
            </div>
        </div>
    );
}
