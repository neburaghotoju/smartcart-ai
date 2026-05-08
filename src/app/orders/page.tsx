"use client";

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import Link from 'next/link';
import ProductImage from '@/components/product/ProductImage';

interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  product_details?: {
    name: string;
    image: string;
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

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOrders() {
      // 1. Ensure user is authenticated
      if (authLoading) return;
      if (!user) {
        console.log("No authenticated user found while fetching orders.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        console.log(`Fetching orders for user: ${user.id}`);

        // 2. Exact requested query structure
        const { data: ordersData, error: ordersError } = await supabase
          .from("orders")
          .select(`
            *,
            order_items (*)
          `)
          .eq('user_id', user.id) // Filter by authenticated user
          .order("created_at", { ascending: false });

        if (ordersError) {
          console.error("Supabase Error fetching orders:", ordersError.message, ordersError.details);
          throw new Error(ordersError.message);
        }

        if (!ordersData) {
          console.log("No orders data returned from Supabase.");
          setOrders([]);
          setLoading(false);
          return;
        }

        console.log(`Successfully fetched ${ordersData.length} orders.`);

        // 3. Fetch Product Details separately to ensure UI is complete
        // Gather all unique product IDs
        const productIds = Array.from(new Set(
          ordersData.flatMap(order => 
            (order.order_items || []).map((item: any) => item.product_id)
          )
        )).filter(Boolean);

        let productMap: Record<string, { name: string, image: string }> = {};

        if (productIds.length > 0) {
          console.log(`Fetching product details for ${productIds.length} products...`);
          const { data: productsData, error: productsError } = await supabase
            .from('products')
            .select('id, name, image')
            .in('id', productIds);

          if (productsError) {
            console.warn("Error fetching product details, order items may lack names/images:", productsError.message);
          } else if (productsData) {
            productMap = productsData.reduce((acc, p) => ({
              ...acc,
              [p.id]: { name: p.name, image: p.image }
            }), {});
          }
        }

        // 4. Combine data
        const formattedOrders = ordersData.map((order: any) => ({
          ...order,
          order_items: (order.order_items || []).map((item: any) => ({
            ...item,
            product_details: productMap[item.product_id] || { name: 'Unknown Product', image: '' }
          }))
        }));

        setOrders(formattedOrders);
      } catch (err: any) {
        console.error("Order Fetching Process Failed:", err.message);
        setError(err.message || "Failed to load orders. Please check your connection.");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [user, authLoading]);

  return (
    <ProtectedRoute>
      <div className="bg-background min-h-screen">
        <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
          <div className="flex flex-col gap-stack-lg">
            <header className="flex flex-col gap-stack-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container/10 border border-secondary-container/20 rounded-full w-fit">
                <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>receipt_long</span>
                <span className="text-secondary font-bold text-[10px] uppercase tracking-wider">YOUR PURCHASES</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-primary">Order History</h1>
              <p className="text-on-surface-variant">View and track all your previous orders with SmartCart AI.</p>
            </header>

            {error && (
              <div className="bg-error-container text-on-error-container p-6 rounded-2xl flex items-center gap-4 border border-error/20">
                <span className="material-symbols-outlined text-3xl">error</span>
                <div className="flex-1">
                  <h3 className="font-bold">Error Fetching Orders</h3>
                  <p className="text-sm opacity-90">{error}</p>
                </div>
                <button 
                  onClick={() => window.location.reload()}
                  className="bg-error text-on-error px-4 py-2 rounded-lg font-bold text-sm hover:opacity-90 transition-all"
                >
                  Retry
                </button>
              </div>
            )}

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                <p className="text-on-surface-variant font-medium">Retrieving your secure order history...</p>
              </div>
            ) : orders.length === 0 && !error ? (
              <div className="bg-white/80 backdrop-blur-md p-stack-xl rounded-2xl shadow-sm border border-white/30 text-center flex flex-col items-center gap-4 py-20">
                <div className="w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center text-outline">
                  <span className="material-symbols-outlined text-5xl">order_approve</span>
                </div>
                <h2 className="text-2xl font-bold text-on-surface">No orders yet</h2>
                <p className="text-on-surface-variant max-w-sm mx-auto">
                  It looks like you haven&apos;t placed any orders yet. Start shopping and our AI will help you find the perfect items!
                </p>
                <Link href="/products">
                  <button className="mt-4 bg-primary text-on-primary px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all active:scale-95">
                    Browse Products
                  </button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter">
                {orders.map((order) => (
                  <section key={order.id} className="bg-white rounded-2xl shadow-sm border border-surface-variant/30 overflow-hidden hover:shadow-md transition-all">
                    {/* Order Header */}
                    <div className="bg-surface-container-low px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-surface-variant/30">
                      <div className="flex flex-wrap gap-x-gutter gap-y-2">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-outline uppercase tracking-widest">ORDER PLACED</span>
                          <span className="text-on-surface font-medium">
                            {order.created_at ? new Date(order.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-outline uppercase tracking-widest">TOTAL AMOUNT</span>
                          <span className="text-primary font-bold">₦{order.total_price?.toLocaleString() || '0'}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-outline uppercase tracking-widest">STATUS</span>
                          <div className="flex items-center gap-1">
                            <span className={`w-2 h-2 rounded-full ${order.status === 'completed' ? 'bg-green-500' : 'bg-secondary'}`}></span>
                            <span className="text-on-surface font-medium capitalize">{order.status || 'Pending'}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] font-bold text-outline uppercase tracking-widest">ORDER #</span>
                        <span className="text-on-surface-variant font-mono text-xs">
                          {order.id?.toString().slice(0, 8).toUpperCase() || 'N/A'}
                        </span>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="p-6">
                      <div className="flex flex-col gap-6">
                        {order.order_items?.map((item) => (
                          <div key={item.id} className="flex gap-4 items-center">
                            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-low">
                              {item.product_details?.image ? (
                                <ProductImage className="w-full h-full object-cover" src={item.product_details.image} alt={item.product_details.name} />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-outline">
                                  <span className="material-symbols-outlined">image</span>
                                </div>
                              )}
                            </div>
                            <div className="flex-1 flex flex-col md:flex-row justify-between md:items-center gap-2">
                              <div>
                                <h4 className="font-bold text-on-surface line-clamp-1">{item.product_details?.name || 'Loading product...'}</h4>
                                <p className="text-xs text-on-surface-variant">Quantity: {item.quantity}</p>
                              </div>
                              <div className="text-right">
                                <span className="font-bold text-on-surface">₦{item.price?.toLocaleString() || '0'}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-8 pt-6 border-t border-outline-variant/30 flex justify-end gap-4">
                        <button className="text-primary font-bold text-sm hover:underline">Track Package</button>
                        <button className="text-primary font-bold text-sm hover:underline">View Receipt</button>
                      </div>
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
