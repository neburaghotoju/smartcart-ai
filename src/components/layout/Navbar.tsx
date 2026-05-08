"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { user, signOut } = useAuth();
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'AI Assistant', href: '/ai-recommendations' },
    { name: 'Orders', href: '/orders' },
    { name: 'Cart', href: '/cart', icon: 'shopping_cart' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="mx-auto w-full max-w-container-max px-margin-mobile md:px-margin-desktop py-4">
        <nav className="glass-card rounded-[2rem] px-6 py-3 flex justify-between items-center shadow-premium">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-1.5 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-on-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
              </div>
              <span className="text-xl font-black text-primary tracking-tight">SmartCart <span className="text-on-surface">AI</span></span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.name}
                  href={link.href}
                  className={`relative font-label-lg text-label-lg transition-all duration-300 flex items-center gap-1.5 group ${
                    isActive 
                      ? 'text-primary font-bold' 
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {link.name}
                  {link.icon && (
                    <div className="relative flex items-center">
                      <span className={`material-symbols-outlined text-[22px] transition-transform group-hover:scale-110 ${isActive ? 'fill-1' : ''}`}>{link.icon}</span>
                      {link.name === 'Cart' && cartCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 bg-secondary text-on-secondary text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                          {cartCount}
                        </span>
                      )}
                    </div>
                  )}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full shadow-[0_0_8px_rgba(0,74,198,0.5)]"></span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-stack-md">
            {user ? (
              <div className="flex items-center gap-4">
                <Link href="/profile" className="hidden sm:flex items-center gap-2 text-on-surface-variant hover:text-primary transition-all hover:translate-x-1">
                  <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center border border-outline-variant">
                    <span className="material-symbols-outlined text-[20px]">person</span>
                  </div>
                  <span className="font-bold text-label-md truncate max-w-[100px]">
                    {user.email?.split('@')[0]}
                  </span>
                </Link>
                <button 
                  onClick={() => signOut()}
                  className="text-on-surface-variant hover:text-error px-3 py-2 rounded-xl font-label-md text-label-md transition-all hover:bg-error/5"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login">
                <button className="bg-primary text-on-primary px-7 py-2.5 rounded-2xl font-bold text-label-lg shadow-lg shadow-primary/20 hover:bg-primary-container hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95">
                  Sign In
                </button>
              </Link>
            )}
            <button 
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-surface-container transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="material-symbols-outlined text-2xl">{isMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-2 glass-card rounded-3xl p-6 flex flex-col gap-3 shadow-premium animate-fade-in-up">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.name}
                  href={link.href}
                  className={`flex justify-between items-center px-4 py-3 rounded-xl transition-colors ${
                    isActive ? 'bg-primary/10 text-primary font-bold' : 'text-on-surface-variant hover:bg-surface-container'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="flex items-center gap-3">
                    {link.icon && <span className="material-symbols-outlined">{link.icon}</span>}
                    {link.name}
                  </span>
                  {link.name === 'Cart' && cartCount > 0 && (
                    <span className="bg-secondary text-on-secondary text-xs font-bold px-2.5 py-1 rounded-full">
                      {cartCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
