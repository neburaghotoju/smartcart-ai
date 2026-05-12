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
    <div className={`group bg-white rounded-3xl overflow-hidden transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-outline-variant/20 hover:border-primary/20 ${variant === 'grid' ? '' : ''}`}>
      <Link href={`/products/${product.id}`} className="block relative aspect-square overflow-hidden bg-surface-container-lowest">
        <ProductImage 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
          src={product.image} 
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {product.isAiRecommended && (
          <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md text-tertiary border border-white/50 px-3 py-1.5 rounded-full font-bold flex items-center gap-1.5 text-[10px] shadow-sm">
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            AI PICK
          </div>
        )}
        
        {product.isTopSeller && (
           <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-md text-white border border-primary/50 px-3 py-1.5 rounded-full font-bold text-[10px] shadow-sm">
             BEST SELLER
           </div>
        )}

        {/* Quick Action Button */}
        <div className="absolute bottom-4 right-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out z-10">
          <button 
            onClick={(e) => { e.preventDefault(); handleAddToCart(); }}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-md transition-all duration-300 active:scale-90 border border-white/50 ${
              added ? 'bg-secondary text-on-secondary rotate-[360deg]' : 'bg-white/90 text-primary hover:bg-primary hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-2xl font-bold">
              {added ? 'done_all' : 'shopping_bag'}
            </span>
          </button>
        </div>
      </Link>
      
      <div className="p-5 flex flex-col h-full bg-white">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[11px] font-bold tracking-widest text-on-surface-variant/50 uppercase">{product.category}</span>
          {product.rating !== undefined && (
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-[#f59e0b]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="text-xs font-bold text-on-surface-variant">{product.rating}</span>
            </div>
          )}
        </div>

        <Link href={`/products/${product.id}`}>
          <h4 className="font-semibold text-lg text-on-surface mb-4 line-clamp-1 group-hover:text-primary transition-colors leading-tight">
            {product.name}
          </h4>
        </Link>
        
        <div className="flex items-end justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-xl font-black text-on-surface tracking-tight">₦{product.price.toLocaleString()}</span>
          </div>
          
          <Link href={`/products/${product.id}`} className="text-on-surface-variant/70 font-semibold text-sm flex items-center gap-1 hover:text-primary hover:translate-x-1 transition-all">
            Details
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
