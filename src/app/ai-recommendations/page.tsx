"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Product } from '@/types';
import Link from 'next/link';
import ProductCard from '@/components/product/ProductCard';

export default function AIRecommendationsPage() {
  const [budget, setBudget] = useState<number>(0);
  const [category, setCategory] = useState<string>('All');
  const [purpose, setPurpose] = useState<string>('Personal Use');
  const [preferences, setPreferences] = useState<string>('');
  const [isSearching, setIsSearching] = useState(false);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    async function fetchCategories() {
      const { data, error } = await supabase
        .from('products')
        .select('category');
      
      if (!error && data) {
        const uniqueCategories = Array.from(new Set(data.map(p => p.category)));
        setCategories(['All', ...uniqueCategories]);
      }
    }
    fetchCategories();
  }, []);

  const handleRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setShowResults(false);
    setError(null);

    try {
      // 1. Initial Filtering from Supabase
      let query = supabase.from('products').select('*');
      
      if (budget > 0) {
        query = query.lte('price', budget);
      }
      
      if (category !== 'All') {
        query = query.eq('category', category);
      }

      const { data, error: dbError } = await query;

      if (dbError) throw dbError;

      if (data) {
        // 2. Smart Scoring & Ranking
        const prefKeywords = preferences.toLowerCase().split(/[ ,]+/).filter(k => k.length > 2);
        const purposeKeywords = purpose.toLowerCase().split(/[ ,]+/).filter(k => k.length > 2);
        const allKeywords = [...prefKeywords, ...purposeKeywords];

        const scored = data.map(product => {
          let score = (product.rating || 0) * 2; // Baseline score from rating
          let matchedKeywords: string[] = [];

          const textToSearch = `${product.name} ${product.description} ${product.category}`.toLowerCase();
          
          allKeywords.forEach(keyword => {
            if (textToSearch.includes(keyword)) {
              score += 10;
              matchedKeywords.push(keyword);
            }
          });

          // Generate dynamic explanation
          let explanation = `Recommended for your ₦${budget.toLocaleString()} budget.`;
          if (matchedKeywords.length > 0) {
            explanation += ` It perfectly matches your interest in ${matchedKeywords.slice(0, 2).join(' and ')}.`;
          } else {
            explanation += ` This is a top-rated choice for ${purpose.toLowerCase()}.`;
          }

          return { ...product, ai_explanation: explanation, _score: score };
        });

        // Sort by score and take top 4
        const ranked = scored
          .sort((a, b) => b._score - a._score)
          .slice(0, 4);

        setRecommendations(ranked);
      }
      
      // Simulate "AI Processing" time for better UX
      await new Promise(resolve => setTimeout(resolve, 1500));
      setShowResults(true);

    } catch (err: any) {
      console.error('Error calculating recommendations:', err);
      setError('Unable to process recommendations. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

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
              <h1 className="text-3xl md:text-4xl font-bold text-primary">Personalized Picks</h1>
              <p className="text-on-surface-variant leading-relaxed">
                Enter your preferences and our AI will find the best matches from our live inventory.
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
                      value={budget || ''}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-stack-xs">
                  <label className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">CATEGORY</label>
                  <select 
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary appearance-none outline-none cursor-pointer"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-stack-xs">
                  <label className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">SHOPPING PURPOSE</label>
                  <select 
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary appearance-none outline-none cursor-pointer"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                  >
                    <option>Personal Use</option>
                    <option>Gift for Someone</option>
                    <option>Home Office Upgrade</option>
                    <option>Professional Gear</option>
                    <option>Health & Fitness</option>
                  </select>
                </div>

                <div className="flex flex-col gap-stack-xs">
                  <label className="font-bold text-[10px] text-on-surface-variant uppercase tracking-widest">ADDITIONAL PREFERENCES</label>
                  <textarea 
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary outline-none min-h-[100px] resize-none text-body-md" 
                    placeholder="e.g., I love minimalist designs, white color, and portability is key."
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                  />
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-xl text-center">
                    {error}
                  </div>
                )}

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
                      Analyzing Data...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined">bolt</span>
                      Find My Matches
                    </>
                  )}
                </button>
              </form>
            </section>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-7 flex flex-col gap-stack-lg">
            {!showResults && !isSearching ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-stack-xl border-2 border-dashed border-outline-variant rounded-2xl bg-white/30">
                 <span className="material-symbols-outlined text-outline text-6xl mb-4 animate-pulse">psychology</span>
                 <h2 className="text-xl font-bold text-on-surface mb-2">Ready to Assist</h2>
                 <p className="text-on-surface-variant max-w-xs">Adjust your preferences and click the button to see real-time suggestions.</p>
              </div>
            ) : isSearching ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-stack-xl">
                <div className="animate-bounce mb-4">
                  <span className="material-symbols-outlined text-6xl text-primary">auto_awesome</span>
                </div>
                <h2 className="text-xl font-bold text-on-surface">Curating your selection...</h2>
                <p className="text-on-surface-variant">Cross-referencing budget and category in our inventory.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2 text-on-surface">
                    <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                    Recommended for You
                  </h2>
                  <span className="text-xs text-on-surface-variant">{recommendations.length} Items Found</span>
                </div>

                {recommendations.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                    {recommendations.map((product) => (
                      <div key={product.id} className="flex flex-col gap-2">
                        <ProductCard product={product} />
                        {product.ai_explanation && (
                          <div className="bg-tertiary-container/10 border border-tertiary-container/20 p-3 rounded-xl">
                            <p className="text-[11px] text-tertiary leading-relaxed font-medium">
                              <span className="font-bold">AI INSIGHT:</span> {product.ai_explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {/* Advice Banner */}
                    <div className="md:col-span-2 bg-gradient-to-r from-primary-container to-tertiary-container rounded-2xl p-stack-lg flex flex-col md:flex-row items-center gap-gutter text-on-primary overflow-hidden relative">
                      <div className="flex-1 flex flex-col gap-2 relative z-10">
                        <div className="bg-white/20 w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase">AI Strategy</div>
                        <h3 className="text-xl font-bold leading-tight">Optimized for your {purpose.toLowerCase()}</h3>
                        <p className="text-sm opacity-90">These products match your budget and category preferences perfectly.</p>
                      </div>
                      <div className="w-16 h-16 hidden md:block relative z-10">
                        <span className="material-symbols-outlined text-[48px] opacity-40">tips_and_updates</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-surface-container-low p-stack-xl rounded-2xl text-center flex flex-col items-center gap-4">
                    <span className="material-symbols-outlined text-5xl text-outline">search_off</span>
                    <h3 className="text-xl font-bold">No exact matches found</h3>
                    <p className="text-on-surface-variant">Try increasing your budget or changing the category for more results.</p>
                    <button 
                      onClick={() => { setShowResults(false); setBudget(0); }}
                      className="text-primary font-bold hover:underline"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
