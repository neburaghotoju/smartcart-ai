"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import productsData from '@/data/products.json';
import ProductCard from '@/components/product/ProductCard';
import FadeIn from '@/components/layout/FadeIn';

const heroImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCeMiELQ2NHzhgzy_U9G0T9BJGC_klF6noUt9tQY00gIAU8Q30ffMuPSOfLTN9qCqGWZ3T3eizBpHgxtQMy_IzqW0Ge0p8ePMfG7oi9xjDigcfr_FMbRPyrpMf3QDL7StKmDYAPMgaCDOkjJdngpt651XQpT7Np7BQmDAC86q9w8ffBVhIOg16-QLw9Iicl3-DIsNGZGsJFx44qKFyKV2rS0VAdjq2AsetMHM8ECYv9IMx0PU3XGiL2r7qOz1BjneW2VLl2SCD0aOM7",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB8FFKbDYhRi03A7q1sPmtOEL-5OpckIo8RlXF32tvnJBIV2hn8iduqxQVJWZlkpmZdH3HJeVyTjM1-m0sGPiXnyUAYU92AHT47fs6Si54jYk5ucGrU3qHq3gAoKZxJ-owovoaiihV_nCtzXe9mTfudRLZskLnxDJkE31wkGG2CvFK9Q9EhnboaxNRKqmwK-DUPrdUa5UvfOBObthsmvLDyOhgqwNS_zXno28Kv4ajlygFJRC6JpQbhucHO_4E0_HJdp_H0Q0RGl6lp",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBADxYRBxlIFaTkSXKHe3-jtSqfvKT_KnhgR3v-iNt37SLPZdfeLWGFAbqktn0T5MTvJUUZcbeRtzvYN9vcOXLL-9L-kEdaa4NURx3fV90FanZP_Qzy3Mlt7Je8COAHHfRFgQXQRL352-zEBu4Ybzs1WP_C6PdlYrYUmqFIFwIDrWZ7VLtyXw-8b5nDniXI1j9XWKWILYLueuq-ttJWiGeYaYcBNpVRC3HYD4Lv9XrEvjEnQ0KUZfTvxWQ4pN84DVEb7NoVpOLwbhhW",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDxctNblOvqVFJdFXGuCbbsk7_OfLpmIQznqauBJuEFUEGJ9JK-cpHcgvLnpg-9AC-g29qMsMDJ8-YL3xjv2gfcfFXE_tlqZtYMIuj8zMooeLiKOGBf4_d_OE_m4GatjNJk0LKnfXzmAv0WS3JQgchCBXSbRQMdsofCEiBSTb0rBllvlSLCzVJvpgP82XCPiWiW4zb8GKpTMRsm91GH0flZHeMARJYRxZ3xbqjXH-qED9tjMliRlZwyQc4cwSa2Z3_oxMwSInVXld-f"
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const featuredProducts = productsData.slice(0, 4);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-surface-container-lowest overflow-hidden">
        {/* Subtle Gradient Lighting Effects */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full mix-blend-multiply filter blur-[128px] opacity-70 animate-pulse-glow pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-tertiary/20 rounded-full mix-blend-multiply filter blur-[128px] opacity-70 animate-pulse-glow pointer-events-none" style={{ animationDelay: '1.5s' }}></div>

        <div className="relative max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl flex flex-col md:flex-row items-center gap-stack-xl min-h-[650px] z-10">
          <div className="flex-1 text-center md:text-left z-10 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 border border-primary/20 backdrop-blur-sm shadow-sm">
              <span className="material-symbols-outlined text-[18px]">bolt</span>
              <span>Next-Gen Shopping Experience</span>
            </div>
            <h1 className="font-display-lg text-5xl md:text-6xl lg:text-7xl text-on-surface mb-6 leading-[1.1] font-black tracking-tight">
              Find the Right <br className="hidden md:block" /> Product <span className="text-gradient">Faster with AI</span>
            </h1>
            <p className="font-body-lg text-lg md:text-xl text-on-surface-variant mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Let our advanced AI help you choose the best products based on your exact needs, preferences, and budget. Personalized shopping tailored perfectly for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/products">
                <button className="btn-primary w-full sm:w-auto px-8 py-4 text-lg">
                  Shop Now
                </button>
              </Link>
              <Link href="/ai-recommendations">
                <button className="btn-secondary w-full sm:w-auto px-8 py-4 text-lg">
                  <span className="material-symbols-outlined text-tertiary">auto_awesome</span>
                  Ask AI Assistant
                </button>
              </Link>
            </div>
          </div>
          
          <div className="flex-1 relative w-full aspect-square md:aspect-auto md:h-[550px] animate-float">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-tertiary/20 rounded-[48px] -rotate-6 blur-lg"></div>
            <div className="absolute inset-0 bg-gradient-to-bl from-primary/30 to-secondary/20 rounded-[48px] rotate-3 scale-105 opacity-50 backdrop-blur-3xl"></div>
            
            {/* Carousel Container */}
            <div className="relative w-full h-full rounded-[40px] shadow-premium overflow-hidden rotate-0 z-10 bg-surface-container border border-white/50 backdrop-blur-sm">
              {heroImages.map((src, index) => (
                <img 
                  key={src}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                    index === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                  }`}
                  alt={`SmartCart AI Featured ${index + 1}`}
                  src={src} 
                />
              ))}
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>

              {/* Indicator Dots */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20 glass-card px-4 py-2 rounded-full border border-white/20">
                {heroImages.map((_, index) => (
                  <button 
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      index === currentImageIndex ? 'w-8 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]' : 'w-2 bg-white/50 hover:bg-white/80'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop -mt-stack-xl relative z-20">
        <div className="bg-surface-container-lowest p-stack-sm rounded-2xl shadow-xl border border-outline-variant/30 flex items-center gap-stack-md max-w-3xl mx-auto">
          <div className="flex-1 flex items-center gap-2 px-4">
            <span className="material-symbols-outlined text-primary">search</span>
            <input 
              className="w-full bg-transparent border-none focus:ring-0 font-body-md text-on-surface py-4 outline-none" 
              placeholder="What are you looking for today?" 
              type="text" 
            />
          </div>
          <Link href="/products">
            <button className="btn-primary px-8 py-3">
              Search
            </button>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-xl">
        <div className="flex justify-between items-end mb-stack-lg">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-on-surface">Featured Products</h2>
            <p className="text-on-surface-variant">Top picks selected by our AI for you</p>
          </div>
          <Link href="/products" className="text-primary font-bold flex items-center gap-1 hover:underline">
            View All <span className="material-symbols-outlined">chevron_right</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {featuredProducts.map((product, index) => (
            <FadeIn key={product.id} delay={index * 100}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-surface-container-low py-stack-xl">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-stack-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-on-surface mb-stack-xs">Shop by Category</h2>
            <p className="text-on-surface-variant">Find exactly what you need in our curated collections</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Electronics */}
            <FadeIn delay={100}>
              <Link href="/products?category=Electronics" className="block relative h-64 rounded-3xl overflow-hidden group cursor-pointer shadow-sm">
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  alt="Electronics" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxctNblOvqVFJdFXGuCbbsk7_OfLpmIQznqauBJuEFUEGJ9JK-cpHcgvLnpg-9AC-g29qMsMDJ8-YL3xjv2gfcfFXE_tlqZtYMIuj8zMooeLiKOGBf4_d_OE_m4GatjNJk0LKnfXzmAv0WS3JQgchCBXSbRQMdsofCEiBSTb0rBllvlSLCzVJvpgP82XCPiWiW4zb8GKpTMRsm91GH0flZHeMARJYRxZ3xbqjXH-qED9tjMliRlZwyQc4cwSa2Z3_oxMwSInVXld-f" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-stack-lg text-white">
                  <h3 className="text-xl font-bold mb-1">Electronics</h3>
                  <p className="text-sm opacity-80">Smart tech for a smart life</p>
                </div>
              </Link>
            </FadeIn>
            {/* Fashion */}
            <FadeIn delay={200}>
              <Link href="/products?category=Fashion" className="block relative h-64 rounded-3xl overflow-hidden group cursor-pointer shadow-sm">
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  alt="Fashion" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC9t82hPJQbTdL4MMTP6RidWRZZdglf8VWhACKG6r-v81IwBKW2RHbb1WRnIwkGgG-oc3koIv3ShjEHYv6lHmutY-gHrrkbIsRl0v2MAOofE9bHC_Xgsiocotlw47gUgkvNfXGjNYIylOUjTOx_gKUEqqmbCmo_k8NuYyjU98mDQ7AuqvSvpD3fq1h4OVooGItQstuZg4DwPzBcsLSCgycVFZfJlx_iKDvvERmlL56ecZQZ6-X9OoDyaT9ngyae_sBfAc8eCEfhDuR" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-stack-lg text-white">
                  <h3 className="text-xl font-bold mb-1">Fashion</h3>
                  <p className="text-sm opacity-80">Express your unique style</p>
                </div>
              </Link>
            </FadeIn>
            {/* Accessories */}
            <FadeIn delay={300}>
              <Link href="/products?category=Accessories" className="block relative h-64 rounded-3xl overflow-hidden group cursor-pointer shadow-sm">
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  alt="Accessories" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf5Cic6DDlLoNUnZJqhAq6guhj-0zB6gVvX0Xva1c6o6s0XfzKEhJrHywLxpGI8cJ-sYxR81m2ZJd6SqsmBhgjuHZJtuFFtH9LEZpM6VjQh1vnFdXu50rk2FO1wyokV0R32PJ0lt3xIhOGuM2qIoBYNsQ4rAjPITPmiLvLVNpjPOfGUzx84W-wXCaK5knsko_7KBgFbwzNsc0_oy3L98EFkicYZSHQC-RVpMmGL9KpKAt0P9632hn_kHH7bzeGtuDIvhC1pIJ0eIVu" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-stack-lg text-white">
                  <h3 className="text-xl font-bold mb-1">Accessories</h3>
                  <p className="text-sm opacity-80">The perfect finishing touches</p>
                </div>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* AI Floating Button */}
      <Link href="/ai-recommendations" className="fixed bottom-margin-desktop right-margin-desktop bg-tertiary text-on-tertiary p-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-transform z-50 flex items-center justify-center group">
        <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
        <div className="absolute right-20 bg-surface-container-lowest border border-tertiary/20 px-4 py-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap text-on-surface text-sm">
          Need help? Ask AI!
        </div>
      </Link>
    </div>
  );
}
