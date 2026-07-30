import React from 'react';
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../data';

interface NotFoundViewProps {
  setView: (view: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ setView, onSelectProduct }) => {
  const suggestions = INITIAL_PRODUCTS.slice(0, 3);

  return (
    <div id="not-found-container" className="max-w-4xl mx-auto px-4 py-16 text-center space-y-12 animate-fade-in">
      
      {/* 404 main header */}
      <div className="space-y-4">
        <h1 className="font-display text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-tr from-primary via-[#ccbeff] to-white leading-none">
          404
        </h1>
        <h2 className="font-display text-2xl font-extrabold text-white">Lost in the Cosmic Web</h2>
        <p className="text-xs md:text-sm text-on-surface-variant/60 max-w-md mx-auto leading-relaxed">
          The mechanical coordinates or page coordinates you requested do not exist in our active studio registry. Explore one of our trending instruments instead.
        </p>
      </div>

      {/* Suggestion catalog block */}
      <div className="space-y-4 max-w-2xl mx-auto border-t border-white/5 pt-8">
        <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider">
          Suggested Studio Integrations
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {suggestions.map(prod => (
            <div 
              key={prod.id}
              onClick={() => onSelectProduct(prod)}
              className="p-3 rounded-xl bg-white/[0.015] hover:bg-white/[0.03] border border-white/5 hover:border-[#d0bcff]/20 transition-all cursor-pointer flex flex-col justify-between h-full group text-left"
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-white/5 border border-white/5 relative">
                <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="mt-2">
                <h4 className="text-[11px] font-bold text-white leading-tight group-hover:text-primary transition-colors truncate">
                  {prod.name}
                </h4>
                <p className="font-mono text-[10px] text-primary font-bold mt-0.5">${prod.price.toFixed(0)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Return CTA */}
      <div className="pt-4">
        <button
          id="not-found-back"
          onClick={() => setView('home')}
          className="bg-primary hover:bg-[#a078ff] text-on-primary-container font-display text-xs font-bold px-8 py-3.5 rounded-xl transition-all shadow-lg glow-hover hover:scale-101"
        >
          Return to Studio Home
        </button>
      </div>

    </div>
  );
};
