"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { useRouter } from 'next/navigation';
import ProductImage from '@/components/product/ProductImage';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount, checkout } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);
    
    const result = await checkout();
    
    if (result.success) {
      setSuccess(true);
      // Optional: redirect to home or orders page after delay
      setTimeout(() => {
        router.push('/');
      }, 3000);
    } else {
      setError(result.error || 'Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <ProtectedRoute>
      {cartCount === 0 ? (
        <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl text-center flex flex-col items-center justify-center min-h-[60vh]">
          <div className="bg-surface-container-low p-stack-xl rounded-full mb-stack-lg">
            <span className="material-symbols-outlined text-6xl text-outline">shopping_cart_off</span>
          </div>
          <h1 className="text-3xl font-bold text-on-surface mb-stack-sm">Your cart is empty</h1>
          <p className="text-on-surface-variant max-w-md mb-stack-xl leading-relaxed">
            Looks like you haven&apos;t added any products to your cart yet. Explore our curated selections and let AI find the perfect match for you.
          </p>
          <Link href="/products">
            <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-lg hover:shadow-md transition-all active:scale-95">
              Start Shopping
            </button>
          </Link>
        </main>
      ) : (
        <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
          <div className="flex flex-col gap-stack-md mb-stack-xl">
            <h1 className="text-3xl md:text-4xl font-bold text-on-surface">Shopping Cart</h1>
            <p className="text-on-surface-variant">Review your items before proceeding to secure checkout.</p>
          </div>

          {success && (
            <div className="bg-primary/10 border border-primary/20 p-6 rounded-2xl mb-8 flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-on-primary">
                <span className="material-symbols-outlined">check</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-primary">Order Placed Successfully!</h2>
                <p className="text-on-surface-variant text-sm">Thank you for your purchase. We&apos;re processing your order now.</p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-error-container text-on-error-container p-4 rounded-xl mb-8 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">error</span>
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-stack-xl items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-stack-md">
              {cart.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-surface-variant/30 flex flex-col md:flex-row gap-gutter group hover:shadow-md transition-all">
                  <div className="w-full md:w-32 aspect-square rounded-xl overflow-hidden bg-surface-container-low flex-shrink-0">
                    <ProductImage className="w-full h-full object-cover" src={item.image} alt={item.name} />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link href={`/products/${item.id}`}>
                          <h3 className="text-lg md:text-xl font-bold text-on-surface group-hover:text-primary transition-colors">{item.name}</h3>
                        </Link>
                        <p className="text-sm text-on-surface-variant mt-1">Free Delivery Available</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-outline hover:text-error transition-colors p-2"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>

                    <div className="flex justify-between items-center mt-6">
                      <div className="flex items-center bg-surface-container-low rounded-lg p-1">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white rounded transition-colors text-on-surface-variant"
                        >
                          <span className="material-symbols-outlined text-[18px]">remove</span>
                        </button>
                        <span className="w-10 text-center font-bold text-on-surface">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white rounded transition-colors text-on-surface-variant"
                        >
                          <span className="material-symbols-outlined text-[18px]">add</span>
                        </button>
                      </div>
                      <span className="font-bold text-xl text-primary">₦{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}

              <Link href="/products" className="inline-flex items-center gap-2 text-primary font-bold hover:underline py-4">
                <span className="material-symbols-outlined">arrow_back</span>
                Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <aside className="space-y-stack-md">
              <div className="bg-surface-container-lowest rounded-2xl p-stack-lg shadow-lg border border-outline-variant/30 sticky top-24">
                <h2 className="text-xl font-bold text-on-surface mb-stack-lg">Order Summary</h2>
                
                <div className="space-y-stack-md border-b border-outline-variant pb-stack-lg mb-stack-lg">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Subtotal ({cartCount} items)</span>
                    <span>₦{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Estimated Shipping</span>
                    <span className="text-primary font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Tax Estimations</span>
                    <span>₦0</span>
                  </div>
                </div>

                <div className="flex justify-between text-xl font-bold text-on-surface mb-stack-xl">
                  <span>Total Amount</span>
                  <span className="text-primary">₦{cartTotal.toLocaleString()}</span>
                </div>

                <button 
                  onClick={handleCheckout}
                  disabled={loading || success}
                  className={`w-full font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mb-stack-md ${
                    loading || success 
                      ? 'bg-surface-container-highest text-on-surface-variant cursor-not-allowed' 
                      : 'bg-primary text-on-primary hover:opacity-90 active:scale-95'
                  }`}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-on-primary border-t-transparent"></div>
                      Processing...
                    </>
                  ) : success ? (
                    'Order Confirmed'
                  ) : (
                    <>
                      <span className="material-symbols-outlined">lock</span>
                      Secure Checkout
                    </>
                  )}
                </button>

                <div className="flex flex-col gap-stack-sm items-center py-stack-md">
                  <p className="text-[10px] text-outline uppercase font-bold tracking-widest mb-stack-sm">We Accept</p>
                  <div className="flex gap-4 opacity-40">
                    <span className="material-symbols-outlined">payments</span>
                    <span className="material-symbols-outlined">account_balance_wallet</span>
                    <span className="material-symbols-outlined">credit_card</span>
                  </div>
                </div>

                {/* AI Savings Tip */}
                <div className="mt-stack-lg bg-tertiary/5 rounded-xl p-stack-md border border-tertiary/10">
                  <div className="flex items-center gap-2 text-tertiary mb-1">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">AI Shopping Tip</span>
                  </div>
                  <p className="text-[11px] text-on-surface-variant">You&apos;re qualified for free shipping on all items in your cart based on current brand promos!</p>
                </div>
              </div>
            </aside>
          </div>
        </main>
      )}
    </ProtectedRoute>
  );
}
