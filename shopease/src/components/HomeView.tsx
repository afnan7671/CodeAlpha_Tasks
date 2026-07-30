import React, { useState, useMemo, useRef } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { INITIAL_PRODUCTS, REVIEWS } from '../data';

interface HomeViewProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, color: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  searchQuery: string;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onSelectProduct,
  onAddToCart,
  favorites,
  onToggleFavorite,
  searchQuery
}) => {
  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(500);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const trendingCarouselRef = useRef<HTMLDivElement>(null);

  // Available Tags in data
  const allTags = ['Minimalist', 'Titanium', 'Smartwear', 'Active', 'Security', 'Premium', 'Ergonomics'];

  // Toggle filter tag
  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Reset Filters
  const handleClearFilters = () => {
    setSelectedCategory('All');
    setMaxPrice(500);
    setSelectedTags([]);
  };

  // Memoized filtered products list
  const filteredProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter(product => {
      // Search matching
      const matchesSearch = searchQuery 
        ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
        : true;

      // Category matching
      const matchesCategory = selectedCategory === 'All' ? true : product.category === selectedCategory;

      // Price matching
      const matchesPrice = product.price <= maxPrice;

      // Tags matching
      const matchesTags = selectedTags.length === 0 ? true : product.tags.some(t => selectedTags.includes(t));

      return matchesSearch && matchesCategory && matchesPrice && matchesTags;
    });
  }, [selectedCategory, maxPrice, selectedTags, searchQuery]);

  // Carousel Scroll Action
  const scrollCarousel = (direction: 'left' | 'right') => {
    if (trendingCarouselRef.current) {
      const scrollAmt = direction === 'left' ? -320 : 320;
      trendingCarouselRef.current.scrollBy({ left: scrollAmt, behavior: 'smooth' });
    }
  };

  return (
    <div id="home-view" className="space-y-16 pb-16 px-4 md:px-8">
      
      {/* 1. IMMERSIVE HERO STAGE */}
      <section 
        id="hero-stage"
        className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden glass-panel border border-white/5 p-8 md:p-12 lg:p-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 mt-6"
      >
        {/* Glow behind hero */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-primary/5 blur-[120px] pointer-events-none rounded-full" />

        {/* Hero Left Info */}
        <div className="max-w-xl space-y-6 z-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 bg-[#d0bcff]/10 border border-[#d0bcff]/20 px-3 py-1 rounded-full">
            <span className="material-symbols-outlined text-sm text-[#d0bcff] animate-spin">progress_activity</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#d0bcff]">Summer Solstice Drop</span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
            Future of <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-primary via-[#ccbeff] to-white bg-clip-text text-transparent">
              Aesthetic Craft.
            </span>
          </h1>

          <p className="text-on-surface-variant text-sm md:text-base leading-relaxed font-light">
            We engineer high-fidelity, desktop components and lifestyle instruments that fuse premium, medical-grade materials, mechanical luxury, and tactile beauty into a unified visual experience.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              id="hero-explore-cta"
              onClick={() => {
                const catalog = document.getElementById('catalog-anchor');
                if (catalog) catalog.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto bg-primary hover:bg-[#a078ff] text-on-primary-container hover:scale-102 font-display text-xs font-bold px-8 py-3.5 rounded-xl shadow-lg glow-hover transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Collection</span>
              <span className="material-symbols-outlined text-sm">arrow_downward</span>
            </button>
            <button
              id="hero-details-cta"
              onClick={() => {
                const kb = INITIAL_PRODUCTS.find(p => p.id === 'kb-01');
                if (kb) onSelectProduct(kb);
              }}
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 text-white font-display text-xs font-semibold px-8 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <span>View Core Piece</span>
              <span className="material-symbols-outlined text-sm">explore</span>
            </button>
          </div>

          {/* Quick specs banner */}
          <div className="pt-6 grid grid-cols-3 gap-6 border-t border-white/5">
            <div>
              <p className="font-display font-bold text-white text-lg">99.2%</p>
              <p className="text-[10px] text-on-surface-variant/50 uppercase tracking-wider">Acoustic Score</p>
            </div>
            <div>
              <p className="font-display font-bold text-white text-lg">Titanium</p>
              <p className="text-[10px] text-on-surface-variant/50 uppercase tracking-wider">Medical Base</p>
            </div>
            <div>
              <p className="font-display font-bold text-white text-lg">Qi2 Hub</p>
              <p className="text-[10px] text-on-surface-variant/50 uppercase tracking-wider">Wireless Standard</p>
            </div>
          </div>
        </div>

        {/* Hero Right Visual */}
        <div className="relative w-full max-w-[420px] aspect-square flex-shrink-0 group z-10">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent blur-2xl rounded-full opacity-60 group-hover:scale-110 transition-transform duration-700" />
          
          {/* Main Hero Product Stage */}
          <div className="w-full h-full rounded-2xl border border-white/10 overflow-hidden bg-white/[0.02] shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80" 
              alt="Premium Mechanical Keyboard" 
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            
            {/* Ambient vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Glowing Price Card Tag Overlay */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#12131b]/80 backdrop-blur-xl border border-white/10 rounded-xl p-3.5 flex items-center justify-between shadow-xl">
              <div>
                <span className="text-[9px] font-mono text-primary font-bold uppercase tracking-wider">Featured Masterpiece</span>
                <h4 className="font-display font-semibold text-white text-xs leading-tight">Ergonomic Gasket Keyboard</h4>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-[#d0bcff]/20 text-primary text-[10px] font-bold px-2 py-1 rounded-lg">
                  $299.00
                </span>
                <button
                  id="hero-buy-overlay"
                  onClick={() => {
                    const kb = INITIAL_PRODUCTS.find(p => p.id === 'kb-01');
                    if (kb) onAddToCart(kb, 'Space Gray');
                  }}
                  className="p-1.5 rounded-lg bg-[#d0bcff] hover:bg-[#a078ff] text-[#340080] transition-colors"
                >
                  <span className="material-symbols-outlined text-sm font-bold">add_shopping_cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRENDING NOW CAROUSEL */}
      <section id="trending-section" className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs font-mono text-primary font-bold uppercase tracking-widest">Selected Ensembles</span>
            <h2 className="font-display font-extrabold text-2xl text-white tracking-tight mt-1">Trending Innovations</h2>
          </div>
          <div className="flex gap-2">
            <button
              id="trending-prev"
              onClick={() => scrollCarousel('left')}
              className="p-2 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white border border-white/5 transition-all"
            >
              <span className="material-symbols-outlined text-sm font-bold">chevron_left</span>
            </button>
            <button
              id="trending-next"
              onClick={() => scrollCarousel('right')}
              className="p-2 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white border border-white/5 transition-all"
            >
              <span className="material-symbols-outlined text-sm font-bold">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Carousel Outer */}
        <div 
          id="trending-carousel-container"
          ref={trendingCarouselRef}
          className="flex gap-5 overflow-x-auto hide-scrollbar pb-4 scroll-smooth snap-x snap-mandatory"
        >
          {INITIAL_PRODUCTS.filter(p => p.isTrending).map(product => (
            <div 
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="flex-shrink-0 w-72 bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl p-3 scroll-snap-align-start hover:scale-[1.01] cursor-pointer transition-all duration-300 relative group snap-start"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-white/5 border border-white/5">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 left-2 text-[9px] font-mono bg-black/60 text-white/90 px-1.8 py-0.5 rounded-full border border-white/5">
                  {product.category}
                </span>
              </div>

              {/* Specs and details */}
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-medium text-white/90 text-sm group-hover:text-primary transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <span className="text-sm font-bold text-white font-mono">${product.price.toFixed(0)}</span>
                </div>
                <p className="text-[11px] text-on-surface-variant/50 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex gap-1 pt-1">
                  {product.tags.slice(0, 2).map((tag, i) => (
                    <span key={i} className="text-[9px] font-mono text-on-surface-variant/50 bg-white/[0.02] px-1.5 py-0.5 rounded border border-white/5">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CATALOG GRID & INTEGRATED FILTER SIDEBAR */}
      <div id="catalog-anchor" className="scroll-mt-24" />
      <section className="max-w-7xl mx-auto space-y-8">
        
        {/* Header line */}
        <div className="border-b border-white/5 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-primary font-bold uppercase tracking-widest">Build Your Workspace</span>
            <h2 className="font-display font-extrabold text-2xl text-white tracking-tight mt-1">Full Craft Catalog</h2>
          </div>
          <span className="text-xs text-on-surface-variant/60 font-mono">
            Showing {filteredProducts.length} premium selections
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* FILTER SIDEBAR */}
          <aside id="sidebar-filters" className="lg:col-span-1 space-y-6">
            <div className="rounded-2xl glass-panel p-5 border border-white/5 space-y-6 sticky top-24">
              
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">filter_list</span>
                  <span>Refine Studio</span>
                </span>
                {(selectedCategory !== 'All' || maxPrice !== 500 || selectedTags.length > 0) && (
                  <button
                    id="clear-filters-btn"
                    onClick={handleClearFilters}
                    className="text-[10px] text-primary hover:underline font-semibold"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Categories check filters */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-mono text-on-surface-variant/50 uppercase tracking-widest">Collections</h4>
                <div className="flex flex-col gap-2">
                  {['All', 'New In', 'Featured', 'On Sale'].map(cat => (
                    <button
                      key={cat}
                      id={`filter-cat-${cat.toLowerCase().replace(' ', '-')}`}
                      onClick={() => setSelectedCategory(cat)}
                      className={`flex items-center justify-between text-xs px-3 py-2 rounded-xl transition-all ${selectedCategory === cat ? 'bg-primary/10 text-primary font-semibold border border-primary/25' : 'bg-transparent text-on-surface-variant hover:bg-white/5'}`}
                    >
                      <span>{cat}</span>
                      <span className="text-[10px] font-mono opacity-55">
                        ({cat === 'All' ? INITIAL_PRODUCTS.length : INITIAL_PRODUCTS.filter(p => p.category === cat).length})
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Functional Price Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-[11px] font-mono text-on-surface-variant/50 uppercase tracking-widest">Price Limit</h4>
                  <span className="text-xs font-semibold text-white font-mono">${maxPrice}</span>
                </div>
                <div className="space-y-2">
                  <input 
                    id="price-range-slider"
                    type="range"
                    min="50"
                    max="500"
                    step="10"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-1 bg-white/5 rounded-full appearance-none cursor-pointer accent-primary border border-white/5 focus:outline-none"
                  />
                  <div className="flex items-center justify-between text-[10px] text-on-surface-variant/40 font-mono">
                    <span>$50</span>
                    <span>$500</span>
                  </div>
                </div>
              </div>

              {/* Filter Tag Checkboxes */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-mono text-on-surface-variant/50 uppercase tracking-widest">Specs Tags</h4>
                <div className="flex flex-wrap gap-1.5">
                  {allTags.map(tag => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        id={`filter-tag-${tag.toLowerCase()}`}
                        onClick={() => handleTagToggle(tag)}
                        className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-all ${active ? 'bg-primary text-on-primary-container border-primary font-semibold' : 'bg-white/5 border-white/5 text-on-surface-variant hover:border-white/10'}`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Aura Color Swatches */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-mono text-on-surface-variant/50 uppercase tracking-widest">Aura Finish</h4>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-gray-700 to-gray-500 border border-white/20 cursor-pointer hover:scale-110 transition-transform" title="Satin Obsidian" />
                  <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-purple-800 to-indigo-500 border border-white/20 cursor-pointer hover:scale-110 transition-transform" title="Aura Violet" />
                  <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-yellow-600 to-amber-500 border border-white/20 cursor-pointer hover:scale-110 transition-transform" title="Desert Gold" />
                  <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-blue-700 to-cyan-500 border border-white/20 cursor-pointer hover:scale-110 transition-transform" title="Ice Platinum" />
                </div>
              </div>

            </div>
          </aside>

          {/* CATALOG PRODUCTS GRID */}
          <main className="lg:col-span-3 space-y-8">
            {filteredProducts.length === 0 ? (
              <div id="catalog-empty-state" className="rounded-2xl border border-white/5 bg-white/[0.01] p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant/30 mb-2">
                  search_off
                </span>
                <p className="font-display font-medium text-white">No products match your criteria</p>
                <p className="text-xs text-on-surface-variant/50 mt-1 max-w-sm">
                  Try adjusting your price filters, selecting a different collection category, or clearing active search keywords.
                </p>
                <button
                  id="reset-catalog-btn"
                  onClick={handleClearFilters}
                  className="mt-6 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs px-5 py-2 rounded-xl border border-white/10 transition-all"
                >
                  Clear Refinement Parameters
                </button>
              </div>
            ) : (
              <div id="catalog-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id}
                    product={product}
                    onSelect={onSelectProduct}
                    onAddToCart={onAddToCart}
                    isFavorite={favorites.includes(product.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            )}
          </main>

        </div>
      </section>

      {/* 4. PREMIUM CRAFT DETAILS / SOCIAL PROOF */}
      <section className="max-w-7xl mx-auto rounded-3xl overflow-hidden glass-panel border border-white/5 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-tr from-white/[0.01] to-[#d0bcff]/[0.02]">
        <div className="space-y-4 max-w-lg">
          <span className="text-xs font-mono text-primary font-bold uppercase tracking-widest">Guaranteed Care</span>
          <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight">The Premium Standard</h2>
          <p className="text-xs md:text-sm text-on-surface-variant/80 leading-relaxed font-light">
            Each ShopEase instrument undergoes continuous auditory tests, laser surface calibration, and mechanical stress evaluations before leaving our design studio. Every shipment is fully insured.
          </p>
          <div className="flex items-center gap-6 pt-2">
            <span className="text-xs font-mono text-white/90 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-base">local_shipping</span>
              <span>Express Delivery</span>
            </span>
            <span className="text-xs font-mono text-white/90 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-primary text-base">verified_user</span>
              <span>2-Year Full Care Care</span>
            </span>
          </div>
        </div>

        {/* Carousel feedback testimonial display */}
        <div className="w-full max-w-sm rounded-2xl bg-white/[0.02] border border-white/5 p-5 space-y-4">
          <p className="text-xs text-on-surface-variant font-light italic leading-relaxed">
            "The typing acoustics are majestic. ShopEase has perfectly captured premium craft with an organic aesthetic that fits beautifully."
          </p>
          <div className="flex items-center gap-3">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
              alt="Reviewer" 
              className="w-8 h-8 rounded-full object-cover border border-primary/30"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-xs font-bold text-white leading-none">Sarah M.</p>
              <p className="text-[10px] text-on-surface-variant/50 uppercase tracking-wider mt-0.5">Visual Architect</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
