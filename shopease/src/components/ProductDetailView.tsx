import React, { useState } from 'react';
import { Product } from '../types';
import { REVIEWS } from '../data';

interface ProductDetailViewProps {
  product: Product;
  onBackToCatalog: () => void;
  onAddToCart: (product: Product, color: string, quantity: number) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onBackToCatalog,
  onAddToCart,
  isFavorite,
  onToggleFavorite
}) => {
  const [selectedImg, setSelectedImg] = useState<string>(product.image);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || 'Default');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'reviews'>('details');

  const handleAddToCart = () => {
    onAddToCart(product, selectedColor, quantity);
  };

  return (
    <div id="product-details-view" className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-12">
      
      {/* Breadcrumbs */}
      <nav id="detail-breadcrumbs" className="flex items-center gap-2 text-xs text-on-surface-variant/60 font-medium">
        <button onClick={onBackToCatalog} className="hover:text-white transition-colors">Studio</button>
        <span className="material-symbols-outlined text-[12px]">chevron_right</span>
        <span className="text-on-surface-variant/40">{product.category}</span>
        <span className="material-symbols-outlined text-[12px]">chevron_right</span>
        <span className="text-white font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Primary Split Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        
        {/* Left Side: Photo Stage */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-2xl group">
            <img 
              id="details-primary-image"
              src={selectedImg} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Interactive Badge overlays */}
            <div className="absolute bottom-4 left-4 flex gap-2">
              <button 
                id="details-360-view"
                onClick={() => alert('Rotating 360 degree mockup active in production!')}
                className="flex items-center gap-1 text-[10px] font-mono bg-black/75 border border-white/15 px-3 py-1.5 rounded-full text-white hover:bg-[#d0bcff] hover:text-[#340080] hover:border-[#d0bcff] transition-all"
              >
                <span className="material-symbols-outlined text-[14px]">360</span>
                <span>360 View</span>
              </button>
              <button 
                id="details-ar-view"
                onClick={() => alert('Spatial View in Room camera setup requested!')}
                className="flex items-center gap-1 text-[10px] font-mono bg-black/75 border border-white/15 px-3 py-1.5 rounded-full text-white hover:bg-[#d0bcff] hover:text-[#340080] hover:border-[#d0bcff] transition-all"
              >
                <span className="material-symbols-outlined text-[14px]">view_in_ar</span>
                <span>View in Room</span>
              </button>
            </div>

            {/* Heart Button inside details */}
            <button
              id={`details-fav-btn-${product.id}`}
              onClick={() => onToggleFavorite(product.id)}
              className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md border border-white/10 hover:scale-110 transition-all ${isFavorite ? 'bg-red-500/20 text-red-400' : 'bg-black/50 text-white/75 hover:text-white'}`}
            >
              <span className="material-symbols-outlined text-[20px] select-none" style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : undefined }}>
                favorite
              </span>
            </button>
          </div>

          {/* Thumbnails list */}
          {product.images.length > 1 && (
            <div id="details-thumbnails" className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  id={`details-thumb-${i}`}
                  onClick={() => setSelectedImg(img)}
                  className={`relative w-20 aspect-square rounded-xl overflow-hidden border transition-all ${selectedImg === img ? 'border-[#d0bcff] ring-2 ring-[#d0bcff]/20' : 'border-white/10 hover:border-white/20'}`}
                >
                  <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Control specifications Panel */}
        <div className="space-y-6">
          
          <div className="space-y-2">
            <span className="text-xs font-mono text-primary font-bold uppercase tracking-widest">{product.category} Series</span>
            <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight">
              {product.name}
            </h1>
            
            {/* Reviews line */}
            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center text-amber-400 text-sm">
                <span className="material-symbols-outlined text-[16px] fill-current">star</span>
                <span className="material-symbols-outlined text-[16px] fill-current">star</span>
                <span className="material-symbols-outlined text-[16px] fill-current">star</span>
                <span className="material-symbols-outlined text-[16px] fill-current">star</span>
                <span className="material-symbols-outlined text-[16px] fill-current">star_half</span>
              </div>
              <span className="text-xs font-semibold text-white/95 font-mono">{product.rating}</span>
              <span className="text-on-surface-variant/40 text-xs">|</span>
              <button onClick={() => setActiveTab('reviews')} className="text-xs text-primary hover:underline font-medium">
                {product.reviewsCount} verified reviews
              </button>
            </div>
          </div>

          {/* Pricing Panel */}
          <div className="flex items-baseline gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5 w-fit">
            <span className="text-2xl md:text-3xl font-bold text-white font-mono leading-none">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm font-mono text-on-surface-variant/40 line-through leading-none">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-on-surface-variant text-sm leading-relaxed font-light">
            {product.description}
          </p>

          {/* Color selectors */}
          {product.colors.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-mono text-on-surface-variant/50 uppercase tracking-wider">Select Color Finish: <span className="text-white font-medium">{selectedColor}</span></h4>
              <div className="flex items-center gap-2.5">
                {product.colors.map(color => (
                  <button
                    key={color}
                    id={`color-swatch-${color.toLowerCase().replace(' ', '-')}`}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.8 rounded-full border text-xs font-medium transition-all ${selectedColor === color ? 'bg-primary text-on-primary-container border-primary font-bold shadow-md' : 'bg-white/5 border-white/5 text-on-surface hover:border-white/15'}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Stepper & Add to Setup */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-white/5">
            {/* Stepper */}
            <div className="flex items-center bg-white/[0.03] border border-white/10 rounded-xl py-2 px-3 w-full sm:w-auto justify-between sm:justify-start gap-4">
              <span className="text-xs font-mono text-on-surface-variant/50 uppercase tracking-wider hidden sm:inline">QTY</span>
              <div className="flex items-center gap-3">
                <button 
                  id="details-qty-dec"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(prev => prev - 1)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-on-surface hover:text-white flex items-center justify-center transition-colors disabled:opacity-20"
                >
                  <span className="material-symbols-outlined text-sm font-bold">remove</span>
                </button>
                <span className="font-mono text-sm font-bold text-white w-6 text-center">{quantity}</span>
                <button 
                  id="details-qty-inc"
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-on-surface hover:text-white flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-sm font-bold">add</span>
                </button>
              </div>
            </div>

            {/* Main Action Button */}
            <button
              id="details-add-to-cart-btn"
              onClick={handleAddToCart}
              className="w-full sm:flex-1 bg-primary hover:bg-[#a078ff] text-on-primary-container py-3.5 rounded-xl font-display text-xs font-bold transition-all shadow-lg glow-hover flex items-center justify-center gap-2 hover:scale-[1.01]"
            >
              <span className="material-symbols-outlined text-base">shopping_cart</span>
              <span>Add Instrument to Setup</span>
            </button>
          </div>

          {/* Quality trust assurances */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.015] border border-white/5">
              <span className="material-symbols-outlined text-primary text-xl">local_shipping</span>
              <div>
                <h5 className="text-xs font-semibold text-white">Complimentary Delivery</h5>
                <p className="text-[10px] text-on-surface-variant/50">Expedited, fully-insured dispatch</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.015] border border-white/5">
              <span className="material-symbols-outlined text-primary text-xl">verified_user</span>
              <div>
                <h5 className="text-xs font-semibold text-white">2-Year ShopEase Care</h5>
                <p className="text-[10px] text-on-surface-variant/50">Full repair & swap protection</p>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Dynamic Spec/Reviews Tabbed Panels */}
      <section className="space-y-6 pt-6 border-t border-white/5">
        <div id="details-tabs" className="flex border-b border-white/5 gap-6">
          <button
            id="tab-details"
            onClick={() => setActiveTab('details')}
            className={`pb-3 text-xs font-mono font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'details' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-white'}`}
          >
            Technical Specifications
          </button>
          <button
            id="tab-reviews"
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-xs font-mono font-bold uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'reviews' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-white'}`}
          >
            Verified User Reviews ({product.reviewsCount})
          </button>
        </div>

        {/* Tab 1 Content: Technical Specs */}
        {activeTab === 'details' && (
          <div id="tab-content-details" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
            {product.specs.map((spec, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                <span className="material-symbols-outlined text-primary text-2xl">{spec.icon}</span>
                <p className="text-[10px] font-mono text-on-surface-variant/40 uppercase tracking-widest leading-none">{spec.label}</p>
                <p className="text-xs font-medium text-white leading-tight">{spec.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2 Content: Reviews feed */}
        {activeTab === 'reviews' && (
          <div id="tab-content-reviews" className="space-y-4 animate-fade-in">
            {REVIEWS.map(rev => (
              <div key={rev.id} className="p-5 rounded-2xl bg-white/[0.015] border border-white/5 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img 
                      src={rev.avatar} 
                      alt={rev.userName} 
                      className="w-10 h-10 rounded-full object-cover border border-primary/20"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white leading-none">{rev.userName}</h4>
                      <p className="text-[10px] text-on-surface-variant/50 uppercase tracking-widest mt-1">{rev.userRole}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-amber-400 justify-end mb-1">
                      {Array.from({ length: rev.rating }).map((_, j) => (
                        <span key={j} className="material-symbols-outlined text-[14px] fill-current">star</span>
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-on-surface-variant/40">{rev.date}</span>
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {rev.comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Sticky Bottom buying bar */}
      <div id="sticky-bottom-buy-bar" className="fixed bottom-0 left-0 right-0 z-30 bg-[#0f1017]/95 border-t border-white/10 p-3.5 backdrop-blur-md shadow-lg flex items-center justify-between sm:hidden">
        <div className="flex items-center gap-2 max-w-[50%]">
          <img src={product.image} alt={product.name} className="w-9 h-9 rounded-lg object-cover border border-white/5" />
          <div className="truncate">
            <h4 className="text-[11px] font-bold text-white truncate leading-none">{product.name}</h4>
            <span className="text-[9px] font-mono text-primary uppercase mt-0.5 inline-block">{selectedColor}</span>
          </div>
        </div>
        <button
          id="sticky-buy-btn"
          onClick={handleAddToCart}
          className="bg-primary hover:bg-[#a078ff] text-on-primary-container px-4 py-2 rounded-lg font-display text-[10px] font-bold transition-all flex items-center gap-1 glow-hover"
        >
          <span className="material-symbols-outlined text-xs">shopping_cart</span>
          <span>Add (${product.price.toFixed(0)})</span>
        </button>
      </div>

    </div>
  );
};
