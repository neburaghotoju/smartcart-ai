"use client";

import React, { useState } from 'react';
import productsData from '@/data/products.json';
import Link from 'next/link';

export default function AIAssistantPage() {
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleRecommend = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowResults(true);
    }, 1500);
  };

  const recommendedPicks = productsData.filter(p => p.isAiRecommended).slice(0, 3);

  return (
    <div className="bg-background min-h-screen">
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* AI Input Section */}
          <div className="lg:col-span-5 flex flex-col gap-stack-lg">
            <header className="flex flex-col gap-stack-sm text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-tertiary-container/10 border border-tertiary-container/20 rounded-full w-fit mx-auto lg:mx-0">
                <span className="material-symbols-outlined text-tertiary-container text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                <span className="text-tertiary-container font-bold text-[10px] uppercase tracking-wider">SMART AI RECOMMENDATIONS</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-primary">AI Shopping Assistant</h1>
              <p className="text-on-surface-variant leading-relaxed">
                Tell us what you&apos;re looking for, and our AI will curate the perfect selection from thousands of items.
              </p>
            </header>

            <section className="bg-white/80 backdrop-blur-md p-stack-lg rounded-2xl shadow-sm border border-white/30">
              <form className="flex flex-col gap-stack-lg" onSubmit={handleRecommend}>
                <div className="flex flex-col gap-stack-xs">
                  <label className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">MAXIMUM BUDGET (₦)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-primary">₦</span>
                    <input 
                      className="w-full pl-10 pr-4 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all outline-none" 
                      placeholder="e.g., 150,000" 
                      type="number"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-stack-xs">
                  <label className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">SHOPPING PURPOSE</label>
                  <select className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary appearance-none outline-none cursor-pointer">
                    <option>Personal Use</option>
                    <option>Gift for Someone</option>
                    <option>Home Office Upgrade</option>
                    <option>Professional Gear</option>
                    <option>Health & Fitness</option>
                  </select>
                </div>

                <div className="flex flex-col gap-stack-xs">
                  <label className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">PREFERENCES & INTERESTS</label>
                  <textarea 
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary transition-all outline-none resize-none" 
                    placeholder="e.g., minimalist design, sustainable materials, high durability..." 
                    rows={4}
                    required
                  ></textarea>
                </div>

                <button 
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-md flex items-center justify-center gap-2 ${
                    isSearching ? 'bg-surface-dim cursor-not-allowed' : 'bg-secondary-container text-on-primary hover:brightness-110 active:scale-[0.98]'
                  }`}
                  disabled={isSearching}
                  type="submit"
                >
                  {isSearching ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined">bolt</span>
                      Get Recommendations
                    </>
                  )}
                </button>
              </form>
            </section>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-7 flex flex-col gap-stack-lg">
            {!showResults ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-stack-xl border-2 border-dashed border-outline-variant rounded-2xl bg-white/30">
                 <span className="material-symbols-outlined text-outline text-6xl mb-4 animate-pulse">psychology</span>
                 <h2 className="text-xl font-bold text-on-surface mb-2">Ready to Assist</h2>
                 <p className="text-on-surface-variant max-w-xs">Fill out the form to see your personalized AI-driven shopping list.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2 text-on-surface">
                    <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    AI Suggested Picks
                  </h2>
                  <span className="text-xs text-on-surface-variant">{recommendedPicks.length} Items Found</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                  {recommendedPicks.map((product, idx) => (
                    <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group flex flex-col border border-surface-variant/30">
                      <Link href={`/products/${product.id}`} className="relative h-48 w-full overflow-hidden">
                        <div className="absolute top-3 left-3 z-10 bg-tertiary text-on-tertiary px-2 py-1 rounded text-[10px] font-bold">
                          {90 + idx * 3}% MATCH
                        </div>
                        <img 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                          src={product.image} 
                          alt={product.name}
                        />
                      </Link>
                      <div className="p-stack-md flex flex-col gap-2">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-bold text-on-surface line-clamp-1">{product.name}</h3>
                          <span className="font-bold text-primary shrink-0">₦{product.price.toLocaleString()}</span>
                        </div>
                        <p className="text-xs text-on-surface-variant line-clamp-2">
                          Matches your preference for high quality and great value in {product.category}.
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          <span className="bg-tertiary-container/10 text-tertiary px-2 py-0.5 rounded-full text-[10px] font-semibold">AI Pick</span>
                          <span className="bg-tertiary-container/10 text-tertiary px-2 py-0.5 rounded-full text-[10px] font-semibold">{product.category}</span>
                        </div>
                        <Link href={`/products/${product.id}`} className="mt-stack-md">
                          <button className="w-full border-2 border-primary text-primary py-2 rounded-lg font-bold text-sm hover:bg-primary hover:text-on-primary transition-all active:scale-95">
                            View Details
                          </button>
                        </Link>
                      </div>
                    </div>
                  ))}

                  {/* AI Bonus Pick Banner */}
                  <div className="md:col-span-2 bg-gradient-to-r from-primary-container to-tertiary-container rounded-2xl p-stack-lg flex flex-col md:flex-row items-center gap-gutter text-on-primary overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                    <div className="flex-1 flex flex-col gap-2 relative z-10">
                      <div className="bg-white/20 w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase">AI Bonus Pick</div>
                      <h3 className="text-xl md:text-2xl font-bold leading-tight">Unlock Exclusive Bundle Deals</h3>
                      <p className="text-sm opacity-90">Based on your interests, we&apos;ve found hidden discounts you qualify for today.</p>
                      <div className="mt-4">
                        <Link href="/products">
                          <button className="bg-white text-primary px-6 py-2 rounded-full font-bold text-sm hover:bg-primary-fixed transition-all active:scale-95">
                            Explore Now
                          </button>
                        </Link>
                      </div>
                    </div>
                    <div className="w-32 h-32 hidden md:block relative z-10">
                      <span className="material-symbols-outlined text-[100px] opacity-20">celebration</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
