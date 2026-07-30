import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product, color: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <div 
      id={`product-card-${product.id}`}
      className="group relative flex flex-col justify-between rounded-2xl glass-panel p-3 hover:scale-[1.02] transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* Product Image Stage */}
      <div 
        className="relative aspect-square w-full rounded-xl overflow-hidden bg-white/[0.02] border border-white/5"
        onClick={() => onSelect(product)}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Hot Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1.5 pointer-events-none">
          {product.category && (
            <span className="bg-[#12131b]/80 backdrop-blur-md text-primary text-[10px] font-semibold px-2 py-0.5 rounded-full border border-primary/20 uppercase tracking-wider">
              {product.category}
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-red-500/20 backdrop-blur-md text-red-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-500/20">
              SALE
            </span>
          )}
        </div>

        {/* Interaction Overlays */}
        <div className="absolute inset-0 bg-[#0c0d14]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            id={`quick-view-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(product);
            }}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all hover:scale-115 border border-white/10"
            title="View Details"
          >
            <span className="material-symbols-outlined text-lg">visibility</span>
          </button>
        </div>
      </div>

      {/* Info & Metadata Panel */}
      <div className="mt-3.5 flex-1 flex flex-col" onClick={() => onSelect(product)}>
        {/* Rating Line */}
        <div className="flex items-center gap-1 text-amber-400 text-xs mb-1">
          <span className="material-symbols-outlined text-[14px] fill-current">star</span>
          <span className="font-semibold text-white/95">{product.rating}</span>
          <span className="text-on-surface-variant/50">({product.reviewsCount})</span>
        </div>

        {/* Name */}
        <h3 className="font-display font-medium text-white/90 text-sm leading-tight tracking-tight group-hover:text-primary transition-colors line-clamp-1">
          {product.name}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-1.5 mb-2.5">
          {product.tags.slice(0, 2).map((tag, i) => (
            <span key={i} className="text-[10px] font-mono text-on-surface-variant/60 bg-white/[0.03] px-1.5 py-0.5 rounded-md border border-white/5">
              #{tag}
            </span>
          ))}
        </div>

        {/* Price & Cart CTA */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-white/5">
          <div className="flex flex-col">
            <span className="text-white font-semibold font-mono text-sm">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-on-surface-variant/40 text-[10px] font-mono line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            id={`add-to-cart-quick-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, product.colors[0] || 'Default');
            }}
            className="flex items-center gap-1.5 bg-[#d0bcff]/15 hover:bg-[#d0bcff]/30 text-primary px-3.5 py-1.8 rounded-full border border-[#d0bcff]/20 hover:border-[#d0bcff]/40 transition-all text-xs font-semibold group-hover:scale-105"
          >
            <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Heart Toggle absolute */}
      <button
        id={`fav-btn-${product.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(product.id);
        }}
        className={`absolute top-4 right-4 p-1.8 rounded-full backdrop-blur-md border border-white/10 hover:scale-110 transition-all ${isFavorite ? 'bg-red-500/20 text-red-400' : 'bg-black/40 text-white/70 hover:text-white'}`}
      >
        <span className="material-symbols-outlined text-[18px] select-none" style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : undefined }}>
          favorite
        </span>
      </button>
    </div>
  );
};
