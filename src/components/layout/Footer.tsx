import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-surface-container-low dark:bg-on-background border-t border-outline-variant dark:border-outline w-full mt-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-stack-lg max-w-container-max mx-auto">
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-headline-sm font-headline-sm font-bold text-primary dark:text-primary-fixed-dim mb-stack-md">SmartCart AI</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-on-surface-variant mb-stack-lg">
            Experience the future of shopping with our intelligent recommendation engine. Personalized, fast, and simple.
          </p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-primary cursor-pointer">social_leaderboard</span>
            <span className="material-symbols-outlined text-primary cursor-pointer">brand_awareness</span>
            <span className="material-symbols-outlined text-primary cursor-pointer">public</span>
          </div>
        </div>
        <div>
          <h4 className="font-label-lg text-label-lg text-on-surface mb-stack-md uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-stack-sm font-body-sm text-body-sm">
            <li><Link href="/" className="text-on-surface-variant hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/products" className="text-on-surface-variant hover:text-primary transition-colors">Products</Link></li>
            <li><Link href="/ai-assistant" className="text-on-surface-variant hover:text-primary transition-colors">AI Assistant</Link></li>
            <li><Link href="/cart" className="text-on-surface-variant hover:text-primary transition-colors">Cart</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-lg text-label-lg text-on-surface mb-stack-md uppercase tracking-wider">Categories</h4>
          <ul className="space-y-stack-sm font-body-sm text-body-sm">
            <li><Link href="/products?category=Electronics" className="text-on-surface-variant hover:text-primary transition-colors">Electronics</Link></li>
            <li><Link href="/products?category=Fashion" className="text-on-surface-variant hover:text-primary transition-colors">Fashion</Link></li>
            <li><Link href="/products?category=Home" className="text-on-surface-variant hover:text-primary transition-colors">Home & Decor</Link></li>
            <li><Link href="/products?category=Accessories" className="text-on-surface-variant hover:text-primary transition-colors">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-lg text-label-lg text-on-surface mb-stack-md uppercase tracking-wider">Contact</h4>
          <ul className="space-y-stack-sm font-body-sm text-body-sm">
            <li className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">mail</span>
              hello@smartcart.ai
            </li>
            <li className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">phone</span>
              +234 800 SMART AI
            </li>
            <li className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              Lagos, Nigeria
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-outline-variant/30 py-6 text-center">
        <p className="font-body-sm text-body-sm text-on-surface-variant">© 2024 SmartCart AI. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
