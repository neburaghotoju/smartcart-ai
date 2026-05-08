'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

interface DashboardStats {
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
    monthlySales: number;
    pendingOrders: number;
}

interface RecentOrder {
    id: string;
    user_id: string;
    total_price: number;
    status: string;
    created_at: string;
    order_items: {
        products: {
            name: string;
        };
    }[];
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats>({
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
        monthlySales: 0,
        pendingOrders: 0
    });
    const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    async function fetchDashboardData() {
        try {
            setLoading(true);
            setError(null);

            // 1. Fetch Total Products
            const { count: productsCount, error: productsError } = await supabase
                .from('products')
                .select('*', { count: 'exact', head: true });
            
            if (productsError) throw productsError;

            // 2. Fetch Orders Data
            const { data: ordersData, error: ordersError } = await supabase
                .from('orders')
                .select('total_price, status, created_at');
            
            if (ordersError) throw ordersError;

            // 3. Fetch Recent Orders with product names
            const { data: recentData, error: recentError } = await supabase
                .from('orders')
                .select(`
                    id, 
                    user_id, 
                    total_price, 
                    status, 
                    created_at,
                    order_items!order_id (
                        products!product_id (name)
                    )
                `)
                .order('created_at', { ascending: false })
                .limit(5);

            if (recentError) throw recentError;

            // Calculate Stats
            const totalOrders = ordersData?.length || 0;
            const totalRevenue = ordersData?.reduce((acc, order) => acc + (order.total_price || 0), 0) || 0;
            const pendingOrders = ordersData?.filter(o => o.status === 'pending').length || 0;
            
            // Monthly Sales (Simple estimate for current month)
            const now = new Date();
            const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            const monthlySales = ordersData?.filter(o => new Date(o.created_at) >= startOfMonth)
                .reduce((acc, order) => acc + (order.total_price || 0), 0) || 0;

            setStats({
                totalProducts: productsCount || 0,
                totalOrders,
                totalRevenue,
                monthlySales,
                pendingOrders
            });

            setRecentOrders(recentData as any || []);

        } catch (err: any) {
            console.error('Error fetching dashboard data:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-error-container/10 border border-error/20 p-6 rounded-xl text-center">
                <span className="material-symbols-outlined text-error text-5xl mb-4">error</span>
                <h3 className="text-xl font-bold text-on-surface mb-2">Failed to load dashboard</h3>
                <p className="text-on-surface-variant mb-6">{error}</p>
                <button 
                    onClick={fetchDashboardData}
                    className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold hover:opacity-90"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <>
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-display-lg text-display-lg text-on-surface">Dashboard Overview</h2>
                    <p className="text-body-md text-on-surface-variant">Welcome back. Here's what's happening with your store today.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-outline-variant bg-surface hover:bg-surface-container transition-colors text-label-md font-label-md">
                        <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                        Last 30 Days
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary hover:opacity-90 transition-all text-label-md font-label-md shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">download</span>
                        Export Report
                    </button>
                </div>
            </div>

            {/* KPI Cards Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-stack-lg mb-8">
                {/* Total Revenue */}
                <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-soft border border-outline-variant/30">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-primary-container/10 rounded-lg">
                            <span className="material-symbols-outlined text-primary">payments</span>
                        </div>
                        <span className="text-label-md font-label-md text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">trending_up</span>
                            Live
                        </span>
                    </div>
                    <p className="text-label-md font-label-md uppercase text-on-surface-variant tracking-wider mb-1">Total Revenue</p>
                    <h3 className="text-headline-md font-headline-md font-bold text-on-surface">₦{stats.totalRevenue.toLocaleString()}</h3>
                </div>

                {/* Monthly Sales */}
                <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-soft border border-outline-variant/30">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-secondary-container/10 rounded-lg">
                            <span className="material-symbols-outlined text-secondary">bar_chart</span>
                        </div>
                        <span className="text-label-md font-label-md text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                            Month
                        </span>
                    </div>
                    <p className="text-label-md font-label-md uppercase text-on-surface-variant tracking-wider mb-1">Monthly Sales</p>
                    <h3 className="text-headline-md font-headline-md font-bold text-on-surface">₦{stats.monthlySales.toLocaleString()}</h3>
                </div>

                {/* Orders Count */}
                <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-soft border border-outline-variant/30">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-tertiary-container/10 rounded-lg">
                            <span className="material-symbols-outlined text-tertiary">shopping_cart</span>
                        </div>
                        <span className="text-label-md font-label-md text-primary bg-primary-container/20 px-2 py-1 rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">list_alt</span>
                            {stats.pendingOrders} Pending
                        </span>
                    </div>
                    <p className="text-label-md font-label-md uppercase text-on-surface-variant tracking-wider mb-1">Orders Count</p>
                    <h3 className="text-headline-md font-headline-md font-bold text-on-surface">{stats.totalOrders}</h3>
                </div>

                {/* Products Count */}
                <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-soft border border-outline-variant/30">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-green-100 rounded-lg">
                            <span className="material-symbols-outlined text-green-700">inventory_2</span>
                        </div>
                    </div>
                    <p className="text-label-md font-label-md uppercase text-on-surface-variant tracking-wider mb-1">Total Products</p>
                    <h3 className="text-headline-md font-headline-md font-bold text-on-surface">{stats.totalProducts}</h3>
                </div>
            </section>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-stack-lg mb-8">
                {/* Recent Orders Table */}
                <div className="lg:col-span-2 bg-surface-container-lowest rounded-xl shadow-soft border border-outline-variant/30 overflow-hidden">
                    <div className="p-stack-lg border-b border-outline-variant/30 flex justify-between items-center">
                        <h4 className="font-title-sm text-title-sm text-on-surface">Recent Orders</h4>
                        <Link href="/admin/orders" className="text-primary font-label-md hover:underline">View All Orders</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-surface-container-low">
                                <tr>
                                    <th className="px-6 py-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Order ID</th>
                                    <th className="px-6 py-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Items</th>
                                    <th className="px-6 py-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-4 text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-outline-variant/20">
                                {recentOrders.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-10 text-center text-on-surface-variant">No orders yet.</td>
                                    </tr>
                                ) : recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-surface-container-low/50 transition-colors">
                                        <td className="px-6 py-4 font-mono-data text-mono-data text-primary font-bold">#{order.id.substring(0, 8).toUpperCase()}</td>
                                        <td className="px-6 py-4 text-body-sm text-on-surface truncate max-w-[150px]">{order.user_id}</td>
                                        <td className="px-6 py-4 text-body-sm text-on-surface truncate max-w-[200px]">
                                            {order.order_items.map(item => item.products?.name).join(', ') || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 font-mono-data text-mono-data text-on-surface">₦{order.total_price.toLocaleString()}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase ${
                                                order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                                'bg-yellow-100 text-yellow-800'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Insights Panel */}
                <div className="flex flex-col gap-stack-lg">
                    {/* AI Insight Card */}
                    <div className="bg-primary p-stack-lg rounded-xl text-on-primary shadow-lg relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                                <h4 className="font-title-sm text-title-sm">AI Quick Insight</h4>
                            </div>
                            <p className="text-body-sm opacity-90 mb-4 leading-relaxed">
                                You have {stats.pendingOrders} pending orders. AI recommends prioritizing fulfillment for orders over ₦100k to maintain customer trust.
                            </p>
                            <Link href="/admin/orders" className="inline-block bg-white text-primary font-label-md px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all text-sm">
                                Manage Fulfillment
                            </Link>
                        </div>
                    </div>

                    {/* Store Health */}
                    <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant/30 shadow-soft">
                        <h4 className="font-title-sm text-title-sm text-on-surface mb-6">Store Health</h4>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-body-sm text-on-surface-variant">Inventory Level</span>
                                    <span className="text-label-md font-label-md text-on-surface">{Math.min(100, (stats.totalProducts / 50) * 100).toFixed(0)}%</span>
                                </div>
                                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500" style={{ width: `${Math.min(100, (stats.totalProducts / 50) * 100)}%` }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-body-sm text-on-surface-variant">Order Conversion</span>
                                    <span className="text-label-md font-label-md text-on-surface">92%</span>
                                </div>
                                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                                    <div className="h-full bg-primary w-[92%]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
