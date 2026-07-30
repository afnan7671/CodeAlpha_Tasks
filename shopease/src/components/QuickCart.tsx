import React from 'react';
import { CartItem } from '../types';

interface QuickCartProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, color: string, quantity: number) => void;
  onRemoveItem: (id: string, color: string) => void;
  setView: (view: string) => void;
}

export const QuickCart: React.FC<QuickCartProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  setView
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const FREE_SHIPPING_THRESHOLD = 150;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingPercentage = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div id="quick-cart-overlay" className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        id="quick-cart-backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Panel */}
      <div 
        id="quick-cart-panel"
        className="relative w-full max-w-md h-full bg-[#12131b]/95 border-l border-white/10 flex flex-col justify-between shadow-2xl z-10 animate-slide-in"
      >
        {/* Header */}
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">shopping_bag</span>
            <h2 className="font-display font-bold text-lg text-white">Your Setup</h2>
            <span className="bg-white/10 text-xs px-2.5 py-0.5 rounded-full text-on-surface">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button 
            id="quick-cart-close"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Free Shipping target Progress Bar */}
        <div className="px-5 py-3.5 bg-white/[0.02] border-b border-white/5">
          {remainingForFreeShipping > 0 ? (
            <p className="text-xs text-on-surface-variant/80 mb-2">
              Add <span className="font-mono text-primary font-semibold">${remainingForFreeShipping.toFixed(2)}</span> more for <span className="text-white font-medium">Free Express Shipping</span>
            </p>
          ) : (
            <p className="text-xs text-green-400 font-medium flex items-center gap-1.5 mb-2">
              <span className="material-symbols-outlined text-base">verified</span>
              <span>Congrats! You have unlocked complimentary shipping</span>
            </p>
          )}
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-[#ccbeff] transition-all duration-500"
              style={{ width: `${freeShippingPercentage}%` }}
            />
          </div>
        </div>

        {/* Scrollable Items list */}
        <div className="flex-1 overflow-y-auto p-5 custom-scrollbar space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-80 py-10">
              <span className="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-3 animate-bounce">
                shopping_cart
              </span>
              <p className="font-display font-medium text-white/95">Your cart is empty</p>
              <p className="text-xs text-on-surface-variant/60 mt-1 max-w-[220px]">
                Explore our catalog to build your perfect workspace setup.
              </p>
              <button
                id="cart-empty-shop-now"
                onClick={() => { setView('home'); onClose(); }}
                className="mt-5 text-xs text-primary font-semibold hover:underline"
              >
                Shop New Arrivals &rarr;
              </button>
            </div>
          ) : (
            cart.map((item, index) => (
              <div 
                key={`${item.product.id}-${item.selectedColor}-${index}`}
                id={`quick-cart-item-${item.product.id}`}
                className="flex gap-4 p-3 bg-white/[0.015] border border-white/5 rounded-xl hover:border-white/10 transition-all group"
              >
                {/* Image */}
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-white/5 border border-white/5 flex-shrink-0">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-medium text-sm text-white/95 group-hover:text-primary transition-colors line-clamp-1">
                        {item.product.name}
                      </h4>
                      <button 
                        id={`quick-cart-remove-${item.product.id}`}
                        onClick={() => onRemoveItem(item.product.id, item.selectedColor)}
                        className="text-on-surface-variant/50 hover:text-red-400 transition-colors"
                        title="Delete Item"
                      >
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                    <p className="text-[11px] text-on-surface-variant/60 mt-0.5">
                      Color: {item.selectedColor}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-2">
                    {/* Quantity Stepper */}
                    <div className="flex items-center bg-white/[0.03] border border-white/5 rounded-full py-0.5 px-1.5 scale-90 origin-left">
                      <button 
                        id={`quick-cart-dec-${item.product.id}`}
                        disabled={item.quantity <= 1}
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.quantity - 1)}
                        className="p-1 text-on-surface-variant hover:text-white transition-colors disabled:opacity-30 disabled:pointer-events-none"
                      >
                        <span className="material-symbols-outlined text-xs">remove</span>
                      </button>
                      <span className="text-xs font-semibold px-2 text-white font-mono">{item.quantity}</span>
                      <button 
                        id={`quick-cart-inc-${item.product.id}`}
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.quantity + 1)}
                        className="p-1 text-on-surface-variant hover:text-white transition-colors"
                      >
                        <span className="material-symbols-outlined text-xs">add</span>
                      </button>
                    </div>
                    {/* Price */}
                    <span className="text-sm font-semibold text-white font-mono">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer computations & links */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-white/5 bg-[#0f1017]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-on-surface-variant/80">Est. Subtotal</span>
              <span className="text-lg font-bold text-white font-mono">${subtotal.toFixed(2)}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                id="quick-cart-view-all"
                onClick={() => { setView('cart'); onClose(); }}
                className="w-full bg-white/5 hover:bg-white/10 text-white py-3 rounded-xl border border-white/10 font-display text-xs font-semibold transition-all hover:scale-101"
              >
                View Full Cart
              </button>
              <button
                id="quick-cart-checkout"
                onClick={() => { setView('checkout'); onClose(); }}
                className="w-full bg-[#d0bcff] hover:bg-[#a078ff] text-[#340080] py-3 rounded-xl font-display text-xs font-bold transition-all shadow-lg glow-hover hover:scale-101"
              >
                Checkout Now
              </button>
            </div>
            <p className="text-center text-[10px] text-on-surface-variant/40 mt-3">
              Shipping & taxes calculated at complete checkout panel.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
