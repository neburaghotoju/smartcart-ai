"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  checkout: () => Promise<{ success: boolean; error?: string }>;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { user } = useAuth();

  // Load cart from localStorage on init
  useEffect(() => {
    const savedCart = localStorage.getItem('smartcart_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  // Save cart to localStorage on change
  useEffect(() => {
    localStorage.setItem('smartcart_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: any) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { 
        id: product.id, 
        name: product.name, 
        price: product.price, 
        image: product.image, 
        quantity: 1 
      }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('smartcart_cart');
  };

  const checkout = async () => {
    if (!user) {
      return { success: false, error: 'User not authenticated' };
    }

    if (cart.length === 0) {
      return { success: false, error: 'Cart is empty' };
    }

    try {
      console.log(`Starting checkout process for user: ${user.id}`);
      console.log(`Total price: ${cartTotal}, Total items: ${cart.length}`);

      // 1. Create the order
      // Schema: id, user_id, total_price, status, created_at
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          total_price: cartTotal,
          status: 'pending',
          created_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (orderError) {
        console.error("Order Creation Failed:", orderError.message, orderError.details);
        throw new Error(`Order creation failed: ${orderError.message}`);
      }

      console.log(`Order created successfully. Order ID: ${order.id}`);

      // 2. Create the order items
      // Schema: id, order_id, product_id, quantity, price
      const orderItems = cart.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) {
        console.error("Order Items Insertion Failed:", itemsError.message, itemsError.details);
        // Note: In a production app, you might want to rollback the order here
        throw new Error(`Failed to save order items: ${itemsError.message}`);
      }

      console.log(`Successfully saved ${orderItems.length} order items.`);

      // 3. Clear the cart
      clearCart();
      console.log("Checkout process completed successfully.");
      return { success: true };

    } catch (error: any) {
      console.error('Critical Checkout Error:', error.message);
      return { success: false, error: error.message };
    }
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      checkout,
      cartTotal, 
      cartCount 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
