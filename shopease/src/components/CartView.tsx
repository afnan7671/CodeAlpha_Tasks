import React, { useState } from 'react';
import { CartItem, Product } from '../types';
import { INITIAL_PRODUCTS } from '../data';

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, color: string, quantity: number) => void;
  onRemoveItem: (id: string, color: string) => void;
  setView: (view: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, color: string) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  discount: number;
  setDiscount: (percent: number) => void;
}

export const CartView: React.FC<CartViewProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  setView,
  onSelectProduct,
  onAddToCart,
  promoCode,
  setPromoCode,
  discount,
  setDiscount
}) => {
  const [promoInput, setPromoInput] = useState<string>(promoCode);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState<string | null>(discount > 0 ? 'Coupon active!' : null);

  // Computations
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const subtotalAfterDiscount = subtotal - discountAmount;
  
  const FREE_SHIPPING_THRESHOLD = 150;
  const shippingCost = subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD || subtotalAfterDiscount === 0 ? 0 : 15.00;
  const estimatedTax = subtotalAfterDiscount * 0.08;
  const finalTotal = subtotalAfterDiscount + shippingCost + estimatedTax;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalAfterDiscount);
  const freeShippingPercentage = Math.min(100, (subtotalAfterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

  // Promo Code Validation
  const handleApplyPromo = () => {
    setPromoError(null);
    setPromoSuccess(null);
    const cleanedCode = promoInput.trim().toUpperCase();

    if (cleanedCode === 'CRAFT20') {
      setDiscount(0.20);
      setPromoCode('CRAFT20');
      setPromoSuccess('Promo CRAFT20 Applied (20% Off entire setup!)');
    } else if (cleanedCode === 'SHOPEASE') {
      setDiscount(0.10);
      setPromoCode('SHOPEASE');
      setPromoSuccess('Promo SHOPEASE Applied (10% Off!)');
    } else if (cleanedCode === '') {
      setPromoError('Please enter a coupon code.');
    } else {
      setPromoError('Invalid promotion code. Try "CRAFT20" for 20% off!');
    }
  };

  // Cross sell items (excluding items already in cart)
  const crossSellRecommendations = INITIAL_PRODUCTS.filter(p => 
    !cart.some(item => item.product.id === p.id)
  ).slice(0, 3);

  return (
    <div id="cart-view-container" className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-12">
      
      {/* Navigation Line */}
      <div className="flex items-center gap-3">
        <button 
          id="cart-back-btn"
          onClick={() => setView('home')}
          className="flex items-center gap-1.5 text-xs font-mono text-primary hover:underline font-semibold"
        >
          <span className="material-symbols-outlined text-sm font-bold">arrow_back</span>
          <span>Return to Studio</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* LEFT COLUMN: Items Listing Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-baseline justify-between border-b border-white/5 pb-4">
            <h1 className="font-display font-extrabold text-2xl text-white tracking-tight">
              Selected Equipment
            </h1>
            <span className="text-xs text-on-surface-variant/50 font-mono">
              {cart.reduce((sum, item) => sum + item.quantity, 0)} items in workspace
            </span>
          </div>

          {/* Shipping Goal Progress Bar */}
          {cart.length > 0 && (
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
              {remainingForFreeShipping > 0 ? (
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  You are <span className="font-mono text-primary font-bold">${remainingForFreeShipping.toFixed(2)}</span> away from unlocking <span className="text-white font-semibold">Complimentary Insured Delivery</span>
                </p>
              ) : (
                <p className="text-xs text-green-400 font-semibold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm">verified</span>
                  <span>Your setup qualifies for free shipping!</span>
                </p>
              )}
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-[#ccbeff] transition-all duration-500"
                  style={{ width: `${freeShippingPercentage}%` }}
                />
              </div>
            </div>
          )}

          {cart.length === 0 ? (
            <div id="cart-empty-block" className="rounded-2xl border border-white/5 bg-white/[0.01] p-12 text-center flex flex-col items-center justify-center min-h-[320px]">
              <span className="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-3 animate-bounce">
                shopping_cart
              </span>
              <p className="font-display font-semibold text-white">Your Workspace is Empty</p>
              <p className="text-xs text-on-surface-variant/60 mt-1 max-w-sm">
                You haven't added any high-fidelity instruments to your setup yet.
              </p>
              <button
                id="cart-empty-shop"
                onClick={() => setView('home')}
                className="mt-6 bg-[#d0bcff] hover:bg-[#a078ff] text-[#340080] font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md glow-hover"
              >
                Explore Premium Catalog
              </button>
            </div>
          ) : (
            <div id="cart-items-table" className="space-y-4">
              {cart.map((item, idx) => (
                <div 
                  key={`${item.product.id}-${item.selectedColor}-${idx}`}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  {/* Item Image and Title details */}
                  <div className="flex gap-4 items-center">
                    <div 
                      className="w-20 h-20 rounded-xl overflow-hidden bg-white/5 border border-white/5 flex-shrink-0 cursor-pointer"
                      onClick={() => onSelectProduct(item.product)}
                    >
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="space-y-1">
                      <h3 
                        onClick={() => onSelectProduct(item.product)}
                        className="font-display font-semibold text-sm text-white group-hover:text-primary transition-colors cursor-pointer leading-tight"
                      >
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-on-surface-variant/60">
                        Finish: <span className="text-white/80 font-medium">{item.selectedColor}</span>
                      </p>
                      <span className="text-xs font-mono text-on-surface-variant/40">
                        ${item.product.price.toFixed(2)} each
                      </span>
                    </div>
                  </div>

                  {/* Quantity Stepper & Computations */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                    
                    {/* Stepper block */}
                    <div className="flex items-center bg-white/[0.03] border border-white/5 rounded-full p-1 scale-95">
                      <button 
                        id={`cart-dec-${item.product.id}`}
                        disabled={item.quantity <= 1}
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.quantity - 1)}
                        className="w-7 h-7 rounded-full text-on-surface-variant hover:text-white flex items-center justify-center transition-colors disabled:opacity-20"
                      >
                        <span className="material-symbols-outlined text-xs">remove</span>
                      </button>
                      <span className="font-mono text-xs font-bold text-white w-6 text-center">{item.quantity}</span>
                      <button 
                        id={`cart-inc-${item.product.id}`}
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.quantity + 1)}
                        className="w-7 h-7 rounded-full text-on-surface-variant hover:text-white flex items-center justify-center transition-colors"
                      >
                        <span className="material-symbols-outlined text-xs">add</span>
                      </button>
                    </div>

                    {/* Price total */}
                    <div className="text-right">
                      <span className="font-mono text-sm font-semibold text-white leading-none block">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        id={`cart-remove-item-${item.product.id}`}
                        onClick={() => onRemoveItem(item.product.id, item.selectedColor)}
                        className="text-[10px] text-on-surface-variant/40 hover:text-red-400 font-mono mt-1.5 transition-colors underline"
                      >
                        Remove
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CROSS-SELL COMPONENT RECOMMENDATIONS */}
          {crossSellRecommendations.length > 0 && (
            <div id="cross-sell-section" className="pt-8 border-t border-white/5 space-y-4">
              <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider">
                Complete Your Setup
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {crossSellRecommendations.map(prod => (
                  <div 
                    key={prod.id}
                    className="p-3 rounded-xl bg-white/[0.015] border border-white/5 flex gap-3 items-center hover:border-white/10 transition-all cursor-pointer"
                    onClick={() => onSelectProduct(prod)}
                  >
                    <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded-lg object-cover bg-white/5 flex-shrink-0" referrerPolicy="no-referrer" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[11px] font-bold text-white truncate leading-tight group-hover:text-primary">{prod.name}</h4>
                      <p className="text-[10px] font-mono text-on-surface-variant/50 mt-0.5">${prod.price.toFixed(0)}</p>
                      <button
                        id={`cross-sell-add-${prod.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(prod, prod.colors[0] || 'Default');
                        }}
                        className="text-[9px] text-primary hover:underline font-semibold mt-1"
                      >
                        + Add to Setup
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Order Summary computations */}
        <aside id="cart-summary-sidebar" className="lg:col-span-1">
          <div className="rounded-2xl glass-panel p-5 border border-white/5 space-y-6 sticky top-24 bg-[#0f1017]">
            
            <h2 className="font-display font-bold text-sm text-white uppercase tracking-wider border-b border-white/5 pb-3">
              Order Computations
            </h2>

            {/* Calculations specs */}
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-on-surface-variant/60">
                <span>Items Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex items-center justify-between text-green-400">
                  <span>Promo Discount ({(discount * 100)}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-on-surface-variant/60">
                <span>Insured Shipping</span>
                <span className="text-white">
                  {shippingCost === 0 ? 'COMPLIMENTARY' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>

              <div className="flex items-center justify-between text-on-surface-variant/60">
                <span>Est. Local Tax (8%)</span>
                <span className="text-white">${estimatedTax.toFixed(2)}</span>
              </div>

              <div className="border-t border-white/5 pt-3.5 flex items-center justify-between text-sm">
                <span className="font-display font-semibold text-white">Final Order Value</span>
                <span className="font-mono font-extrabold text-base text-primary">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Promos Form */}
            <div className="space-y-2 pt-2 border-t border-white/5">
              <label className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-widest block">Promo Coupon</label>
              <div className="flex gap-2">
                <input 
                  id="promo-code-input"
                  type="text"
                  placeholder="e.g. CRAFT20"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="flex-1 bg-white/[0.03] border border-white/10 rounded-xl px-3 py-1.8 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 uppercase font-mono"
                />
                <button
                  id="apply-promo-btn"
                  onClick={handleApplyPromo}
                  className="bg-white/5 hover:bg-white/10 text-white font-mono px-4 rounded-xl border border-white/10 text-xs font-semibold transition-all"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[10px] text-red-400 font-mono mt-1">{promoError}</p>}
              {promoSuccess && <p className="text-[10px] text-green-400 font-semibold font-mono mt-1">{promoSuccess}</p>}
            </div>

            {/* Checkout Action Button */}
            {cart.length > 0 && (
              <button
                id="cart-proceed-checkout"
                onClick={() => setView('checkout')}
                className="w-full bg-primary hover:bg-[#a078ff] text-on-primary-container py-3.5 rounded-xl font-display text-xs font-bold transition-all shadow-lg glow-hover flex items-center justify-center gap-2 hover:scale-101"
              >
                <span>Proceed to Secure Checkout</span>
                <span className="material-symbols-outlined text-sm">lock</span>
              </button>
            )}

            <div className="flex items-center justify-center gap-2.5 text-[10px] text-on-surface-variant/40 pt-2 border-t border-white/5">
              <span className="material-symbols-outlined text-sm">verified_user</span>
              <span>Fully Encrypted SSL Checkout Security</span>
            </div>

          </div>
        </aside>

      </div>

    </div>
  );
};
