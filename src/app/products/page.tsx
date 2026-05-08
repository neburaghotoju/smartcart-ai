"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Product } from '@/types';
import ProductCard from '@/components/product/ProductCard';

const categories = ["Electronics", "Fashion", "Accessories", "Home"];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState(500000);
  const [sortBy, setSortBy] = useState('Newest Arrivals');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchProducts() {
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*');

        if (error) throw error;
        setProducts(data || []);
      } catch (err: any) {
        console.error('Error fetching products:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProducts();
  }, []);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesPrice = product.price <= priceRange;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      if (sortBy === 'Customer Ratings') return (b.rating || 0) - (a.rating || 0);
      return 0; // Default: Newest (unsorted in mock)
    });
  }, [products, selectedCategories, priceRange, sortBy, searchQuery]);

  return (
    <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
      <div className="flex flex-col md:flex-row gap-gutter">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-stack-lg">
            {/* Category Filter */}
            <section>
              <h3 className="font-bold text-lg mb-stack-md text-on-surface">Category</h3>
              <div className="space-y-stack-sm">
                {categories.map(cat => (
                  <label key={cat} className="flex items-center gap-stack-sm group cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="rounded border-outline-variant text-primary focus:ring-primary bg-surface-container-low h-5 w-5 cursor-pointer"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                    />
                    <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">
                      {cat}
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* Price Range Filter */}
            <section>
              <h3 className="font-bold text-lg mb-stack-md text-on-surface">Price Range (₦)</h3>
              <div className="space-y-stack-md">
                <input 
                  type="range" 
                  min="5000" 
                  max="500000" 
                  step="5000"
                  className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                />
                <div className="flex justify-between text-xs text-outline font-medium">
                  <span>₦5,000</span>
                  <span>₦500,000+</span>
                </div>
                <div className="grid grid-cols-2 gap-stack-sm mt-stack-md">
                  <div className="bg-surface-container-low p-stack-sm rounded-lg">
                    <span className="block text-[10px] text-outline uppercase font-bold">Max Limit</span>
                    <span className="font-bold text-sm">₦{priceRange.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* AI Suggestion Prompt */}
            <section className="bg-tertiary-container/10 border border-tertiary/20 p-stack-md rounded-xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center gap-stack-xs text-tertiary mb-stack-sm">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  <span className="font-bold text-xs uppercase tracking-wider">AI SMART PICK</span>
                </div>
                <p className="text-xs text-on-surface-variant mb-stack-md">Finding it hard to choose? Let me curate a list based on your budget and tech needs.</p>
                <button className="w-full py-2 bg-tertiary text-on-tertiary rounded-lg font-bold text-sm hover:opacity-90 transition-opacity">
                  Personalize Store
                </button>
              </div>
            </section>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-1">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-stack-lg gap-stack-md">
            <div>
              <h1 className="text-3xl font-bold text-on-surface">All Products</h1>
              <p className="text-on-surface-variant">Showing {filteredProducts.length} products found for you.</p>
            </div>
            <div className="flex gap-stack-sm items-center w-full md:w-auto">
              <div className="relative flex-grow md:flex-grow-0">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">search</span>
                <input 
                  className="pl-9 pr-4 py-2 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary w-full md:w-64 text-sm" 
                  placeholder="Search products..." 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <select 
                className="bg-surface-container-lowest border-outline-variant rounded-lg text-sm px-4 py-2 focus:ring-primary focus:border-primary outline-none"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option>Newest Arrivals</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Customer Ratings</option>
              </select>
            </div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
              <p className="text-on-surface-variant font-medium">Curating products for you...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="material-symbols-outlined text-6xl text-error mb-4">error</span>
              <h3 className="text-xl font-bold mb-2">Failed to load products</h3>
              <p className="text-on-surface-variant mb-6">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold hover:opacity-90"
              >
                Try Again
              </button>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="material-symbols-outlined text-6xl text-outline mb-4">search_off</span>
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-on-surface-variant">Try adjusting your filters or search query.</p>
              <button 
                onClick={() => {setSelectedCategories([]); setPriceRange(500000); setSearchQuery('');}}
                className="mt-6 text-primary font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
