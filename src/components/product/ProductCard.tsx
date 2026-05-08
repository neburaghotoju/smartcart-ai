"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'featured';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'grid' }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className={`group bg-surface-container-lowest rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-premium border border-outline-variant/30 hover:border-primary/20 ${variant === 'grid' ? '' : ''}`}>
      <Link href={`/products/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-surface-container-low">
        <ProductImage 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          src={product.image} 
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {product.isAiRecommended && (
          <div className="absolute top-4 right-4 bg-tertiary/90 backdrop-blur-md text-on-tertiary px-3 py-1.5 rounded-full font-bold flex items-center gap-1.5 text-[10px] shadow-lg animate-pulse-glow">
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            AI RECOMMENDED
          </div>
        )}
        
        {product.isTopSeller && (
           <div className="absolute top-4 left-4 bg-secondary-container/90 backdrop-blur-md text-on-primary px-3 py-1.5 rounded-full font-bold text-[10px] shadow-lg">
             BEST SELLER
           </div>
        )}

        {/* Quick Action Button */}
        <div className="absolute bottom-4 right-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <button 
            onClick={(e) => { e.preventDefault(); handleAddToCart(); }}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-300 active:scale-90 ${
              added ? 'bg-secondary text-on-secondary rotate-[360deg]' : 'bg-white text-primary hover:bg-primary hover:text-on-primary'
            }`}
          >
            <span className="material-symbols-outlined text-2xl font-bold">
              {added ? 'done_all' : 'shopping_bag'}
            </span>
          </button>
        </div>
      </Link>
      
      <div className="p-6 flex flex-col h-full">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-black tracking-widest text-on-surface-variant/60 uppercase">{product.category}</span>
          {product.rating !== undefined && (
            <div className="flex items-center gap-1 bg-surface-container px-2 py-0.5 rounded-full">
              <span className="material-symbols-outlined text-[14px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="text-[11px] font-bold text-on-surface">{product.rating}</span>
            </div>
          )}
        </div>

        <Link href={`/products/${product.id}`}>
          <h4 className="font-bold text-lg text-on-surface mb-4 line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h4>
        </Link>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-on-surface-variant/60">Price</span>
            <span className="text-xl font-black text-on-surface tracking-tight">₦{product.price.toLocaleString()}</span>
          </div>
          
          <Link href={`/products/${product.id}`} className="text-primary font-bold text-xs flex items-center gap-1 hover:translate-x-1 transition-transform">
            Details
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
