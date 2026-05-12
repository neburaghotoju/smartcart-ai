"use client";

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Product } from '@/types';
import ProductCard from '@/components/product/ProductCard';
import { useCart } from '@/context/CartContext';
import { notFound } from 'next/navigation';
import ProductImage from '@/components/product/ProductImage';
import FadeIn from '@/components/layout/FadeIn';
import { Skeleton, TextSkeleton } from '@/components/ui/Skeleton';

export default function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  useEffect(() => {
    async function fetchProductDetails() {
      try {
        setIsLoading(true);
        
        // Fetch current product
        const { data: productData, error: productError } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single();

        if (productError) throw productError;
        if (!productData) {
          setProduct(null);
          return;
        }

        setProduct(productData);

        // Fetch related products
        const { data: relatedData, error: relatedError } = await supabase
          .from('products')
          .select('*')
          .eq('category', productData.category)
          .neq('id', id)
          .limit(4);

        if (relatedError) console.error('Error fetching related products:', relatedError);
        setRelatedProducts(relatedData || []);

      } catch (err: any) {
        console.error('Error fetching product:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (id) {
      fetchProductDetails();
    }
  }, [id]);

  if (isLoading) {
    return (
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
        <nav className="flex items-center gap-2 mb-stack-lg">
          <Skeleton className="w-40 h-4" />
        </nav>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-xl items-start">
          <Skeleton className="w-full aspect-square rounded-xl" />
          <div className="flex flex-col gap-4">
            <Skeleton className="w-20 h-4" />
            <Skeleton className="w-3/4 h-10" />
            <Skeleton className="w-1/3 h-8" />
            <TextSkeleton lines={5} className="mt-4" />
            <Skeleton className="w-full h-32 rounded-xl mt-6" />
            <div className="flex gap-4 mt-8">
              <Skeleton className="flex-1 h-14 rounded-xl" />
              <Skeleton className="w-16 h-14 rounded-xl" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !product) {
    if (!product && !isLoading) notFound();
    return (
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-40">
        <div className="flex flex-col items-center justify-center text-center">
          <span className="material-symbols-outlined text-6xl text-error mb-4">error</span>
          <h3 className="text-xl font-bold mb-2">Error loading product</h3>
          <p className="text-on-surface-variant mb-6">{error}</p>
          <Link href="/products" className="text-primary font-bold hover:underline">Back to products</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-stack-lg text-on-surface-variant text-sm">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="text-on-surface font-semibold truncate max-w-[200px] md:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* Product Detail Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-xl items-start">
        {/* Left Column: Product Image */}
        <FadeIn delay={100} className="space-y-stack-md">
          <div className="bg-white rounded-xl overflow-hidden shadow-sm aspect-square relative border border-surface-container">
            <ProductImage 
              className="w-full h-full object-cover" 
              alt={product.name} 
              src={product.image} 
            />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isTopSeller && (
                <span className="bg-secondary-container text-on-primary px-3 py-1 rounded-full font-bold text-xs">BEST SELLER</span>
              )}
              {product.isAiRecommended && (
                <span className="bg-tertiary text-on-tertiary px-3 py-1 rounded-full font-bold text-xs flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  AI RECOMMENDED
                </span>
              )}
            </div>
          </div>
          {/* Mock Gallery Thumbs */}
          <div className="flex gap-stack-sm overflow-x-auto pb-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`w-20 h-20 rounded-lg border ${i === 1 ? 'border-primary' : 'border-outline-variant'} bg-white flex-shrink-0 cursor-pointer overflow-hidden`}>
                <ProductImage className="w-full h-full object-cover opacity-80 hover:opacity-100" src={product.image} alt={`Gallery ${i}`} />
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Right Column: Product Info */}
        <FadeIn delay={200} className="flex flex-col">
          <p className="text-primary font-bold uppercase tracking-widest text-xs mb-2">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-on-surface mb-stack-sm leading-tight">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-stack-md mb-stack-md">
            <span className="text-2xl font-bold text-on-surface">₦{product.price.toLocaleString()}</span>
            <div className="flex items-center text-secondary">
              {[...Array(5)].map((_, i) => (
                <span 
                  key={i} 
                  className="material-symbols-outlined text-sm" 
                  style={{ fontVariationSettings: i < Math.floor(product.rating || 0) ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {i < Math.floor(product.rating || 0) ? 'star' : 'star_outline'}
                </span>
              ))}
              <span className="text-sm ml-2 text-on-surface-variant">({product.reviews} Reviews)</span>
            </div>
          </div>

          <p className="text-lg text-on-surface-variant mb-stack-lg leading-relaxed">
            {product.description}
          </p>

          {/* AI Insight Box */}
          <div className="bg-tertiary-fixed rounded-xl p-stack-lg mb-stack-lg border border-tertiary-container ai-glow">
            <div className="flex items-center gap-2 mb-stack-sm">
              <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              <span className="font-bold text-xs text-tertiary uppercase tracking-wider">SmartCart AI Insight</span>
            </div>
            <h3 className="font-bold text-on-tertiary-fixed mb-2">Why this product matches your needs?</h3>
            <p className="text-sm text-on-tertiary-fixed-variant">
              This {product.name} offers premium features in the {product.category} category. Based on your current browsing session, this is a highly optimized pick for performance and value.
            </p>
          </div>

          <div className="flex flex-col gap-stack-md">
            <div className="flex gap-stack-md">
              <button 
                onClick={handleAddToCart}
                className={`flex-1 w-full text-lg py-4 shadow-lg ${
                  isAdded ? 'btn-secondary text-secondary' : 'btn-primary'
                }`}
              >
                <span className="material-symbols-outlined">
                  {isAdded ? 'check_circle' : 'shopping_cart'}
                </span>
                {isAdded ? 'Added to Cart' : 'Add to Cart'}
              </button>
              <button className="btn-secondary px-6 text-on-surface-variant hover:text-error hover:border-error transition-colors">
                <span className="material-symbols-outlined text-2xl">favorite</span>
              </button>
            </div>
          </div>

          <div className="mt-stack-lg pt-stack-lg border-t border-outline-variant grid grid-cols-2 gap-stack-md">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">local_shipping</span>
              <div>
                <p className="font-bold text-sm text-on-surface">Free Delivery</p>
                <p className="text-xs text-on-surface-variant">Available for this item</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">verified_user</span>
              <div>
                <p className="font-bold text-sm text-on-surface">1-Year Warranty</p>
                <p className="text-xs text-on-surface-variant">Official Brand Cover</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <FadeIn delay={300} className="mt-stack-xl pt-stack-xl border-t border-outline-variant">
          <div className="flex justify-between items-end mb-stack-lg">
            <div>
              <h2 className="text-2xl font-bold text-on-surface">Related Products</h2>
              <p className="text-on-surface-variant text-sm">Handpicked by SmartCart AI to complement your style.</p>
            </div>
            <Link href="/products" className="text-primary font-bold hover:underline flex items-center gap-1 text-sm">
              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {relatedProducts.map((p, index) => (
              <FadeIn key={p.id} delay={index * 100}>
                <ProductCard product={p} />
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      )}
    </main>
  );
}
