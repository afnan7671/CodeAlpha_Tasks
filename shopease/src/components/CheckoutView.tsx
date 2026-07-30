import React, { useState } from 'react';
import { CartItem, Order, User } from '../types';

interface CheckoutViewProps {
  cart: CartItem[];
  user: User | null;
  discount: number;
  promoCode: string;
  onClearCart: () => void;
  onAddOrder: (order: Order) => void;
  setView: (view: string) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cart,
  user,
  discount,
  promoCode,
  onClearCart,
  onAddOrder,
  setView
}) => {
  const [step, setStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [orderConfirmed, setOrderConfirmed] = useState<Order | null>(null);

  // Form Fields State
  const [shippingForm, setShippingForm] = useState({
    firstName: user ? user.name.split(' ')[0] : '',
    lastName: user ? user.name.split(' ')[1] || '' : '',
    address: '',
    city: '',
    postalCode: '',
    email: user ? user.email : '',
    phone: ''
  });

  const [paymentForm, setPaymentForm] = useState({
    cardName: user ? user.name : '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<string>('credit_card');

  // Calculations
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const subtotalAfterDiscount = subtotal - discountAmount;
  const shippingCost = subtotalAfterDiscount >= 150 || subtotalAfterDiscount === 0 ? 0 : 15.00;
  const estimatedTax = subtotalAfterDiscount * 0.08;
  const finalTotal = subtotalAfterDiscount + shippingCost + estimatedTax;

  // Step Nav validation
  const validateShipping = () => {
    return shippingForm.firstName && shippingForm.lastName && shippingForm.address && shippingForm.city && shippingForm.postalCode && shippingForm.email;
  };

  const validatePayment = () => {
    if (paymentMethod !== 'credit_card') return true;
    return paymentForm.cardName && paymentForm.cardNumber && paymentForm.expiry && paymentForm.cvc;
  };

  // Run secure processing simulation
  const handleProcessOrder = () => {
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      
      const uniqueId = `SE-${Math.floor(10000 + Math.random() * 90000)}-${new Date().getFullYear()}`;
      
      const newOrder: Order = {
        id: uniqueId,
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        items: cart.map(item => ({
          id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          image: item.product.image,
          color: item.selectedColor
        })),
        subtotal,
        tax: estimatedTax,
        total: finalTotal,
        status: 'Order Placed',
        shippingAddress: {
          firstName: shippingForm.firstName,
          lastName: shippingForm.lastName,
          address: shippingForm.address,
          city: shippingForm.city,
          postalCode: shippingForm.postalCode
        },
        paymentMethod: paymentMethod === 'credit_card' ? 'Credit Card' : paymentMethod === 'crypto' ? 'Digital Ethereum Ledger' : 'Apple Pay'
      };

      onAddOrder(newOrder);
      setOrderConfirmed(newOrder);
      onClearCart();
      setStep(4);
    }, 2500);
  };

  return (
    <div id="checkout-view-container" className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-10 relative">
      
      {/* Dynamic Full-page Processing Overlay */}
      {loading && (
        <div id="checkout-loader-overlay" className="fixed inset-0 z-50 bg-[#0c0d14]/90 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 animate-fade-in">
          <div className="relative w-24 h-24 mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
            <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin" />
            <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary text-3xl animate-pulse">lock</span>
          </div>
          <h2 className="font-display font-bold text-lg text-white mb-2">Processing Secure Transaction</h2>
          <p className="text-xs text-on-surface-variant/60 max-w-xs leading-relaxed font-mono">
            Authorizing secure handshake... <br />
            Encrypting payment tokens... <br />
            Broadcasting checkout block signals.
          </p>
        </div>
      )}

      {/* Breadcrumb line back to cart */}
      {step < 4 && (
        <button 
          id="checkout-back"
          onClick={() => setView('cart')}
          className="flex items-center gap-1.5 text-xs font-mono text-primary hover:underline font-semibold"
        >
          <span className="material-symbols-outlined text-sm font-bold">arrow_back</span>
          <span>Edit Shopping Cart</span>
        </button>
      )}

      {/* PROGRESS TRACKER */}
      {step < 4 && (
        <div id="checkout-stepper" className="max-w-xl mx-auto flex items-center justify-between relative px-2">
          <div className="absolute h-[1px] bg-white/10 left-0 right-0 top-1/2 -translate-y-1/2 -z-10" />
          
          <button 
            onClick={() => step > 1 && setStep(1)}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all border ${step >= 1 ? 'bg-primary border-primary text-[#340080] font-extrabold shadow-md glow-hover' : 'bg-[#1a1b23] border-white/10 text-on-surface-variant'}`}
          >
            1
          </button>
          
          <button 
            onClick={() => step > 2 && validateShipping() && setStep(2)}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all border ${step >= 2 ? 'bg-primary border-primary text-[#340080] font-extrabold shadow-md glow-hover' : 'bg-[#1a1b23] border-white/10 text-on-surface-variant'}`}
            disabled={!validateShipping()}
          >
            2
          </button>
          
          <button 
            onClick={() => step > 3 && validateShipping() && validatePayment() && setStep(3)}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all border ${step >= 3 ? 'bg-primary border-primary text-[#340080] font-extrabold shadow-md glow-hover' : 'bg-[#1a1b23] border-white/10 text-on-surface-variant'}`}
            disabled={!validateShipping() || !validatePayment()}
          >
            3
          </button>
        </div>
      )}

      {step < 4 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* LEFT COMPONENT: Steps forms */}
          <div className="lg:col-span-2 rounded-2xl glass-panel p-6 border border-white/5 space-y-6">
            
            {/* STEP 1: Shipping Form */}
            {step === 1 && (
              <div id="checkout-step-1" className="space-y-6">
                <div>
                  <h2 className="font-display font-extrabold text-xl text-white">Shipping Coordinates</h2>
                  <p className="text-xs text-on-surface-variant/50">Enter the dispatch destination for your setup</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">First Name</label>
                    <input 
                      id="shipping-first-name"
                      type="text"
                      placeholder="Jane"
                      value={shippingForm.firstName}
                      onChange={(e) => setShippingForm(prev => ({ ...prev, firstName: e.target.value }))}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Last Name</label>
                    <input 
                      id="shipping-last-name"
                      type="text"
                      placeholder="Doe"
                      value={shippingForm.lastName}
                      onChange={(e) => setShippingForm(prev => ({ ...prev, lastName: e.target.value }))}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Delivery Address</label>
                  <input 
                    id="shipping-address"
                    type="text"
                    placeholder="742 Silicon Valley Blvd, Apt 4B"
                    value={shippingForm.address}
                    onChange={(e) => setShippingForm(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">City</label>
                    <input 
                      id="shipping-city"
                      type="text"
                      placeholder="San Francisco"
                      value={shippingForm.city}
                      onChange={(e) => setShippingForm(prev => ({ ...prev, city: e.target.value }))}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Postal Code</label>
                    <input 
                      id="shipping-postal-code"
                      type="text"
                      placeholder="94016"
                      value={shippingForm.postalCode}
                      onChange={(e) => setShippingForm(prev => ({ ...prev, postalCode: e.target.value }))}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Email Contact</label>
                    <input 
                      id="shipping-email"
                      type="email"
                      placeholder="jane@studio.com"
                      value={shippingForm.email}
                      onChange={(e) => setShippingForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Phone (Optional)</label>
                    <input 
                      id="shipping-phone"
                      type="tel"
                      placeholder="+1 (555) 019-2831"
                      value={shippingForm.phone}
                      onChange={(e) => setShippingForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
                    />
                  </div>
                </div>

                <button
                  id="checkout-shipping-proceed"
                  onClick={() => validateShipping() && setStep(2)}
                  disabled={!validateShipping()}
                  className="w-full bg-primary hover:bg-[#a078ff] text-on-primary-container disabled:opacity-20 py-3.5 rounded-xl font-display text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-lg glow-hover"
                >
                  <span>Proceed to Payment Methods</span>
                  <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
                </button>
              </div>
            )}

            {/* STEP 2: Payment options */}
            {step === 2 && (
              <div id="checkout-step-2" className="space-y-6">
                <div>
                  <h2 className="font-display font-extrabold text-xl text-white">Payment Method</h2>
                  <p className="text-xs text-on-surface-variant/50">Authorize the transaction with secure ledger checks</p>
                </div>

                {/* Swapper triggers */}
                <div className="grid grid-cols-3 gap-3">
                  <button
                    id="pay-trigger-card"
                    onClick={() => setPaymentMethod('credit_card')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${paymentMethod === 'credit_card' ? 'bg-primary/10 text-primary border-primary font-bold' : 'bg-white/5 border-white/5 text-on-surface-variant hover:border-white/10'}`}
                  >
                    <span className="material-symbols-outlined">credit_card</span>
                    <span className="text-[10px] uppercase font-mono">Credit Card</span>
                  </button>
                  <button
                    id="pay-trigger-apple"
                    onClick={() => setPaymentMethod('apple_pay')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${paymentMethod === 'apple_pay' ? 'bg-primary/10 text-primary border-primary font-bold' : 'bg-white/5 border-white/5 text-on-surface-variant hover:border-white/10'}`}
                  >
                    <span className="material-symbols-outlined">brand_awareness</span>
                    <span className="text-[10px] uppercase font-mono">Apple Pay</span>
                  </button>
                  <button
                    id="pay-trigger-crypto"
                    onClick={() => setPaymentMethod('crypto')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${paymentMethod === 'crypto' ? 'bg-primary/10 text-primary border-primary font-bold' : 'bg-white/5 border-white/5 text-on-surface-variant hover:border-white/10'}`}
                  >
                    <span className="material-symbols-outlined">token</span>
                    <span className="text-[10px] uppercase font-mono">Ethereum</span>
                  </button>
                </div>

                {paymentMethod === 'credit_card' ? (
                  <div className="space-y-4 animate-fade-in">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Cardholder Name</label>
                      <input 
                        id="card-name"
                        type="text"
                        placeholder="Jane Doe"
                        value={paymentForm.cardName}
                        onChange={(e) => setPaymentForm(prev => ({ ...prev, cardName: e.target.value }))}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Card Number</label>
                      <input 
                        id="card-number"
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        value={paymentForm.cardNumber}
                        onChange={(e) => setPaymentForm(prev => ({ ...prev, cardNumber: e.target.value }))}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Expiration (MM/YY)</label>
                        <input 
                          id="card-expiry"
                          type="text"
                          placeholder="12/28"
                          value={paymentForm.expiry}
                          onChange={(e) => setPaymentForm(prev => ({ ...prev, expiry: e.target.value }))}
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors font-mono"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Security CVC</label>
                        <input 
                          id="card-cvc"
                          type="password"
                          maxLength={4}
                          placeholder="***"
                          value={paymentForm.cvc}
                          onChange={(e) => setPaymentForm(prev => ({ ...prev, cvc: e.target.value }))}
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors font-mono"
                        />
                      </div>
                    </div>
                  </div>
                ) : paymentMethod === 'crypto' ? (
                  <div className="p-5 rounded-xl border border-primary/20 bg-primary/[0.02] text-center space-y-3 animate-fade-in">
                    <span className="material-symbols-outlined text-primary text-3xl">token</span>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Web3 Ether Dispatcher active</h4>
                    <p className="text-[11px] text-on-surface-variant/60 max-w-sm mx-auto">
                      Click confirm below to authorize transaction signature using default testing web3 browser connector keys.
                    </p>
                  </div>
                ) : (
                  <div className="p-5 rounded-xl border border-white/10 bg-white/[0.01] text-center space-y-3 animate-fade-in">
                    <span className="material-symbols-outlined text-[#ccbeff] text-3xl animate-pulse">brand_awareness</span>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Secure Apple Pay verification active</h4>
                    <p className="text-[11px] text-on-surface-variant/60 max-w-sm mx-auto">
                      Instantly connect and use biometric cards saved within Apple iCloud vault configurations.
                    </p>
                  </div>
                )}

                <div className="flex gap-4">
                  <button
                    id="checkout-payment-back"
                    onClick={() => setStep(1)}
                    className="w-1/3 bg-white/5 hover:bg-white/10 text-white font-semibold py-3.5 rounded-xl border border-white/10 text-xs transition-all"
                  >
                    Shipping back
                  </button>
                  <button
                    id="checkout-payment-proceed"
                    onClick={() => validatePayment() && setStep(3)}
                    disabled={!validatePayment()}
                    className="flex-1 bg-primary hover:bg-[#a078ff] text-on-primary-container py-3.5 rounded-xl font-display text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-lg glow-hover"
                  >
                    <span>Review Setup Order</span>
                    <span className="material-symbols-outlined text-sm font-bold">arrow_forward</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Confirmation Summary Recap */}
            {step === 3 && (
              <div id="checkout-step-3" className="space-y-6">
                <div>
                  <h2 className="font-display font-extrabold text-xl text-white">Review Studio Order</h2>
                  <p className="text-xs text-on-surface-variant/50">Recalibrate details before broadcasting final authorization</p>
                </div>

                {/* Grid info blocks */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.015] border border-white/5 space-y-1">
                    <h4 className="text-[10px] font-mono text-primary font-semibold uppercase tracking-wider">Shipping Coordinates</h4>
                    <p className="text-xs text-white leading-tight">
                      {shippingForm.firstName} {shippingForm.lastName}
                    </p>
                    <p className="text-[11px] text-on-surface-variant/70 leading-normal">
                      {shippingForm.address}, {shippingForm.city}, {shippingForm.postalCode}
                    </p>
                    <p className="text-[10px] text-on-surface-variant/40 font-mono pt-1">
                      {shippingForm.email}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.015] border border-white/5 space-y-1">
                    <h4 className="text-[10px] font-mono text-primary font-semibold uppercase tracking-wider">Ledger Payment Method</h4>
                    <p className="text-xs text-white leading-tight">
                      {paymentMethod === 'credit_card' ? 'Visa Credit Card' : paymentMethod === 'crypto' ? 'Ethereum Cryptographic Ledger' : 'iCloud Apple Pay'}
                    </p>
                    {paymentMethod === 'credit_card' && (
                      <p className="text-[11px] text-on-surface-variant/70 font-mono mt-1">
                        Card Ending: **** **** **** {paymentForm.cardNumber.replace(/\s+/g, '').slice(-4)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Items brief */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-widest block">Core Equipment Checklist</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-1">
                    {cart.map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-xs p-2.5 rounded-lg bg-white/[0.01] border border-white/5">
                        <span className="text-white font-medium truncate max-w-[280px]">
                          {item.product.name} <span className="text-[10px] font-mono text-primary uppercase ml-1">[{item.selectedColor}]</span>
                        </span>
                        <span className="font-mono text-on-surface-variant/60">
                          {item.quantity}x @ ${(item.product.price * item.quantity).toFixed(0)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    id="checkout-confirm-back"
                    onClick={() => setStep(2)}
                    className="w-1/3 bg-white/5 hover:bg-white/10 text-white font-semibold py-3.5 rounded-xl border border-white/10 text-xs transition-all"
                  >
                    Payment back
                  </button>
                  <button
                    id="checkout-authorize-pay"
                    onClick={handleProcessOrder}
                    className="flex-1 bg-primary hover:bg-[#a078ff] text-on-primary-container py-3.5 rounded-xl font-display text-xs font-bold transition-all shadow-lg glow-active flex items-center justify-center gap-1.5 hover:scale-101"
                  >
                    <span className="material-symbols-outlined text-sm font-bold">verified</span>
                    <span>Confirm & Pay Setup Order (${finalTotal.toFixed(2)})</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT COMPONENT: Computations panel sticky recap */}
          <aside className="lg:col-span-1">
            <div className="rounded-2xl glass-panel p-5 border border-white/5 space-y-4 sticky top-24 bg-[#0f1017]">
              <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider border-b border-white/5 pb-2.5">
                Cart Computations
              </h3>

              <div className="space-y-3 font-mono text-xs">
                {cart.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-[11px] text-on-surface-variant/60">
                    <span className="truncate max-w-[150px]">{item.product.name}</span>
                    <span>${(item.product.price * item.quantity).toFixed(0)}</span>
                  </div>
                ))}
                
                <div className="border-t border-white/5 pt-3 space-y-2">
                  <div className="flex justify-between text-on-surface-variant/50 text-[10px]">
                    <span>Items Total</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400 text-[10px]">
                      <span>Promo Discount ({discount * 100}%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-on-surface-variant/50 text-[10px]">
                    <span>Delivery Duty</span>
                    <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant/50 text-[10px]">
                    <span>Est. Taxes (8%)</span>
                    <span>${estimatedTax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-3 flex items-baseline justify-between">
                  <span className="text-white font-display font-bold">Final Cost</span>
                  <span className="text-sm font-bold text-primary font-mono">${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </aside>

        </div>
      ) : (
        /* STEP 4: ORDER CONFIRMED TIMELINE SCREEN */
        <div id="order-confirmed-panel" className="max-w-xl mx-auto rounded-3xl glass-panel border border-[#d0bcff]/20 p-8 space-y-8 bg-gradient-to-tr from-white/[0.01] to-[#d0bcff]/[0.05] animate-scale-up text-center">
          
          {/* Confetti Visual Blast */}
          <div className="space-y-3">
            <span className="material-symbols-outlined text-5xl text-green-400 animate-bounce">
              check_circle
            </span>
            <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-widest block leading-none">Authorization Success</span>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-white leading-tight">Your Setup is Reserved</h1>
            <p className="text-xs text-on-surface-variant/60 max-w-sm mx-auto font-light leading-relaxed">
              Your mechanical equipment has been successfully logged on our studio queue. Acoustic testing and laser calibration are pending scheduling.
            </p>
          </div>

          {/* Reference Card block */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex justify-between items-center max-w-md mx-auto text-left">
            <div>
              <p className="text-[10px] font-mono text-on-surface-variant/50 uppercase">Order Reference</p>
              <h4 className="font-mono text-sm font-bold text-white mt-0.5">{orderConfirmed?.id}</h4>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-mono text-on-surface-variant/50 uppercase">Order Value</p>
              <h4 className="font-mono text-sm font-bold text-primary mt-0.5">${orderConfirmed?.total.toFixed(2)}</h4>
            </div>
          </div>

          {/* ORDER STAGES CONFIRMED TIMELINE */}
          <div className="space-y-4 max-w-sm mx-auto text-left border-t border-white/5 pt-6">
            <h4 className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-widest">Fulfillment Timetable</h4>
            
            <div className="space-y-4 relative pl-5">
              <div className="absolute left-[5px] top-1 bottom-1 w-[2px] bg-white/10" />

              {/* Stage 1: Placed */}
              <div className="relative">
                <div className="absolute -left-[19px] top-0.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-[#d0bcff]/20" />
                <div>
                  <h5 className="text-xs font-bold text-white leading-tight">Order Placed</h5>
                  <p className="text-[10px] text-on-surface-variant/50 mt-0.5 font-mono">Completed today &mdash; Studio dispatch ledger recorded</p>
                </div>
              </div>

              {/* Stage 2: Calibration */}
              <div className="relative">
                <div className="absolute -left-[19px] top-0.5 w-2.5 h-2.5 rounded-full bg-white/10" />
                <div>
                  <h5 className="text-xs font-semibold text-white/50 leading-tight">Acoustic &amp; Laser Calibration</h5>
                  <p className="text-[10px] text-on-surface-variant/30 mt-0.5 font-mono">Pending scheduling &mdash; Est. 12 hrs queue wait</p>
                </div>
              </div>

              {/* Stage 3: Insured Dispatch */}
              <div className="relative">
                <div className="absolute -left-[19px] top-0.5 w-2.5 h-2.5 rounded-full bg-white/10" />
                <div>
                  <h5 className="text-xs font-semibold text-white/50 leading-tight">Insured DHL Cargo Dispatch</h5>
                  <p className="text-[10px] text-on-surface-variant/30 mt-0.5 font-mono">Pending pickup &mdash; Est. delivery in 2-3 business days</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions triggers */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/5 max-w-md mx-auto">
            <button
              id="confirm-go-dashboard"
              onClick={() => setView('account')}
              className="w-full bg-primary hover:bg-[#a078ff] text-on-primary-container font-bold text-xs py-3 rounded-xl transition-all shadow-md glow-hover"
            >
              Track Order in Dashboard
            </button>
            <button
              id="confirm-go-home"
              onClick={() => setView('home')}
              className="w-full bg-white/5 hover:bg-white/10 text-white font-semibold text-xs py-3 rounded-xl border border-white/10 transition-all"
            >
              Return to Catalog
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
