'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface OrderItem {
    id: string;
    product_id: string;
    quantity: number;
    price: number;
    products?: {
        name: string;
    };
}

interface Order {
    id: string;
    user_id: string;
    total_price: number;
    status: string;
    created_at: string;
    order_items: OrderItem[];
}

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    async function fetchOrders() {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('orders')
                .select(`
                    *,
                    order_items!order_id (
                        *,
                        products!product_id (name)
                    )
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setOrders(data || []);
        } catch (err: any) {
            console.error('Error fetching orders:', err);
        } finally {
            setLoading(false);
        }
    }

    async function updateStatus(orderId: string, newStatus: string) {
        try {
            const { error } = await supabase
                .from('orders')
                .update({ status: newStatus })
                .eq('id', orderId);

            if (error) throw error;
            setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
        } catch (err: any) {
            console.error('Error updating order status:', err);
            alert('Failed to update status');
        }
    }

    return (
        <div className="max-w-[1440px] mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="font-headline-md text-display-lg text-on-surface">Order Fulfillment</h2>
                    <p className="font-body-md text-on-surface-variant">Manage and process incoming retail orders with AI-powered fulfillment suggestions.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg font-label-md text-on-surface hover:bg-surface-container transition-colors">
                        <span className="material-symbols-outlined text-[20px]">filter_list</span>
                        Filter
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-lg font-label-md shadow-soft hover:opacity-90 transition-opacity">
                        <span className="material-symbols-outlined text-[20px]">bolt</span>
                        AI Batch Process
                    </button>
                </div>
            </div>

            {/* Bento Grid Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter mb-8">
                <div className="bg-surface-container-lowest p-stack-lg rounded-xl shadow-soft border border-outline-variant/30">
                    <p className="text-label-md text-on-surface-variant mb-1 uppercase">Pending Orders</p>
                    <div className="flex items-baseline gap-2">
                        <h3 className="text-headline-md font-bold text-on-surface">
                            {orders.filter(o => o.status === 'pending').length}
                        </h3>
                    </div>
                </div>
                {/* Other stats can be added */}
            </div>

            {/* Orders Table */}
            <div className="bg-surface-container-lowest rounded-xl shadow-soft border border-outline-variant/50 overflow-hidden">
                <div className="px-gutter py-stack-md border-b border-outline-variant/30 bg-surface-container-low flex justify-between items-center">
                    <div className="flex gap-4">
                        <button className="text-primary font-bold border-b-2 border-primary pb-stack-md -mb-[17px]">All Orders</button>
                        <button className="text-on-surface-variant hover:text-primary transition-colors pb-stack-md">Pending</button>
                    </div>
                    <div className="flex items-center gap-2 text-label-md text-on-surface-variant">
                        <span>Showing {orders.length} orders</span>
                    </div>
                </div>
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-surface-container-low/50">
                            <th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Order ID</th>
                            <th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Customer ID</th>
                            <th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Items</th>
                            <th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Total (₦)</th>
                            <th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
                            <th className="px-gutter py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/30">
                        {loading ? (
                            <tr>
                                <td colSpan={6} className="px-gutter py-20 text-center">
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                                        <p className="text-on-surface-variant font-medium">Fetching orders...</p>
                                    </div>
                                </td>
                            </tr>
                        ) : orders.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-gutter py-20 text-center">
                                    <div className="flex flex-col items-center gap-3">
                                        <span className="material-symbols-outlined text-outline text-5xl">receipt_long</span>
                                        <h3 className="text-lg font-bold text-on-surface">No orders found</h3>
                                        <p className="text-on-surface-variant max-w-xs mx-auto">When customers place orders, they will appear here for processing.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : orders.map((order) => (
                            <tr key={order.id} className="hover:bg-surface-container-lowest transition-colors group">
                                <td className="px-gutter py-5 font-mono-data text-primary font-bold">#{order.id.substring(0, 8).toUpperCase()}</td>
                                <td className="px-gutter py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-secondary-container/20 text-secondary flex items-center justify-center font-bold text-[12px]">
                                            {order.user_id.substring(0, 2).toUpperCase()}
                                        </div>
                                        <span className="font-body-md text-on-surface truncate max-w-[150px]">{order.user_id}</span>
                                    </div>
                                </td>
                                <td className="px-gutter py-5 text-body-sm text-on-surface-variant">
                                    {order.order_items.map(item => item.products?.name).join(', ')}
                                </td>
                                <td className="px-gutter py-5 text-right font-mono-data text-on-surface">₦{order.total_price.toLocaleString()}</td>
                                <td className="px-gutter py-5">
                                    <span className={`px-3 py-1 rounded-full text-label-md font-bold uppercase tracking-tighter ${
                                        order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-gutter py-5 text-right">
                                    <div className="flex justify-end gap-2">
                                        {order.status === 'pending' && (
                                            <button 
                                                onClick={() => updateStatus(order.id, 'shipped')}
                                                className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors" 
                                                title="Ship Order"
                                            >
                                                <span className="material-symbols-outlined">local_shipping</span>
                                            </button>
                                        )}
                                        {order.status === 'shipped' && (
                                            <button 
                                                onClick={() => updateStatus(order.id, 'delivered')}
                                                className="p-2 text-tertiary hover:bg-tertiary/10 rounded-lg transition-colors" 
                                                title="Mark Delivered"
                                            >
                                                <span className="material-symbols-outlined">check_circle</span>
                                            </button>
                                        )}
                                        <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors">
                                            <span className="material-symbols-outlined">more_vert</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
