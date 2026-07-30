import React from 'react';
import { Order, User } from '../types';

interface AccountViewProps {
  user: User | null;
  orders: Order[];
  onLogout: () => void;
  setView: (view: string) => void;
}

export const AccountView: React.FC<AccountViewProps> = ({
  user,
  orders,
  onLogout,
  setView
}) => {
  if (!user) return null;

  // Combine real orders with premium mock historical orders for maximum UI richness
  const mockHistoricalOrders: Order[] = [
    {
      id: 'SE-89104-2026',
      date: 'May 14, 2026',
      items: [
        {
          id: 'wa-05',
          name: 'Neo Watch 5 Titanium Edition',
          price: 399.00,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80',
          color: 'Ice Platinum'
        }
      ],
      subtotal: 399.00,
      tax: 31.92,
      total: 430.92,
      status: 'Delivered',
      shippingAddress: {
        firstName: user.name.split(' ')[0],
        lastName: user.name.split(' ')[1] || 'Workspace',
        address: '742 Silicon Valley Blvd, Apt 4B',
        city: 'San Francisco',
        postalCode: '94016'
      },
      paymentMethod: 'Credit Card'
    }
  ];

  const allOrders = [...orders, ...mockHistoricalOrders];

  return (
    <div id="account-view-container" className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-10 animate-fade-in">
      
      {/* Welcome header row with logout */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-4">
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-14 h-14 rounded-full object-cover border-2 border-primary/40 shadow-md"
            referrerPolicy="no-referrer"
          />
          <div>
            <span className="text-xs font-mono text-primary font-bold uppercase tracking-widest">Active Studio Member</span>
            <h1 className="font-display font-extrabold text-2xl text-white tracking-tight mt-0.5">
              Welcome back, {user.name}
            </h1>
          </div>
        </div>

        <button
          id="dashboard-logout"
          onClick={() => { onLogout(); setView('home'); }}
          className="bg-white/5 hover:bg-red-400/10 hover:text-red-400 text-white font-mono text-[10px] font-bold uppercase tracking-wider px-5 py-2 rounded-xl border border-white/10 hover:border-red-400/20 transition-all self-start sm:self-center"
        >
          Sign Out of Studio
        </button>
      </div>

      {/* BENTO STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Points Block */}
        <div className="rounded-2xl glass-panel p-5 border border-white/5 flex items-center justify-between relative overflow-hidden bg-gradient-to-tr from-white/[0.01] to-[#d0bcff]/[0.05]">
          <div className="space-y-1 z-10">
            <span className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-widest block">Accrued Points</span>
            <h3 className="font-display text-3xl font-extrabold text-white">{user.points}</h3>
            <p className="text-[10px] text-primary font-semibold font-mono">Unlock $25 off next drops</p>
          </div>
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" className="stroke-white/5 fill-none" strokeWidth="3" />
              <circle cx="32" cy="32" r="28" className="stroke-primary fill-none" strokeWidth="3" strokeDasharray="175" strokeDashoffset="45" />
            </svg>
            <span className="material-symbols-outlined text-primary absolute text-xl animate-pulse">auto_awesome</span>
          </div>
        </div>

        {/* Orders Block */}
        <div className="rounded-2xl glass-panel p-5 border border-white/5 space-y-1 bg-gradient-to-tr from-white/[0.01] to-[#ccbeff]/[0.03]">
          <span className="text-[10px] font-mono text-on-surface-variant/50 uppercase tracking-widest block">Studio Fulfillments</span>
          <h3 className="font-display text-3xl font-extrabold text-white">
            {allOrders.length} <span className="text-xs font-mono text-on-surface-variant/40 font-normal">total operations</span>
          </h3>
          <p className="text-[10px] text-on-surface-variant/60 font-mono">1 active tracking cycle pending</p>
        </div>

        {/* Dynamic promotional custom panel */}
        <div className="rounded-2xl glass-panel p-5 border border-primary/20 bg-primary/[0.02] flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-40 blur-lg pointer-events-none" />
          <div className="space-y-1 z-10">
            <span className="bg-primary/20 text-primary text-[9px] font-bold px-2 py-0.5 rounded-full border border-primary/10 uppercase tracking-wider">MEMBER BENEFIT</span>
            <h4 className="font-display font-bold text-white text-sm mt-2">Active Care protection enabled</h4>
            <p className="text-[10px] text-on-surface-variant/70 leading-normal font-light">Complimentary 2-Year support coverage is synchronized on all active setups.</p>
          </div>
          <span className="material-symbols-outlined text-primary text-3xl absolute bottom-3 right-4 opacity-15 group-hover:scale-110 transition-transform">verified_user</span>
        </div>

      </div>

      {/* TRACKING TIMELINE PANEL */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono text-primary font-bold uppercase tracking-widest">Active Ledger Tracking</span>
          <h2 className="font-display font-extrabold text-xl text-white tracking-tight mt-0.5">Order Histories</h2>
        </div>

        <div className="space-y-6">
          {allOrders.map((order, index) => (
            <div 
              key={order.id}
              id={`order-card-${order.id}`}
              className="rounded-2xl border border-white/5 bg-white/[0.015] p-5 sm:p-6 space-y-6"
            >
              {/* Order top attributes */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-on-surface-variant/40">Fulfillment Date: {order.date}</span>
                  <h3 className="font-mono text-sm font-bold text-white flex items-center gap-2">
                    <span>Reference: {order.id}</span>
                    <span className="text-[9px] font-mono bg-white/5 border border-white/10 text-on-surface-variant px-1.8 py-0.5 rounded-full">
                      {order.paymentMethod}
                    </span>
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-on-surface-variant/40 block">Final Total Value</span>
                    <span className="font-mono text-sm font-bold text-primary">${order.total.toFixed(2)}</span>
                  </div>
                  {/* Status badge */}
                  <span className={`text-[10px] font-bold font-mono px-3 py-1 rounded-full border ${order.status === 'Delivered' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-[#d0bcff]/10 text-primary border-primary/20 animate-pulse'}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Order items listing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left: Items list */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-mono text-on-surface-variant/40 uppercase tracking-widest">Selected Equipment</h4>
                  <div className="space-y-2">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex gap-3 items-center bg-white/[0.01] border border-white/5 p-2 rounded-xl">
                        <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-white/5 flex-shrink-0" referrerPolicy="no-referrer" />
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold text-white truncate leading-tight">{item.name}</h5>
                          <p className="text-[10px] text-on-surface-variant/50 font-mono mt-0.5">Finish: {item.color} | Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Timeline tracker */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-mono text-on-surface-variant/40 uppercase tracking-widest">Active Status Timeline</h4>
                  <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 space-y-3 relative pl-6">
                    <div className="absolute left-[11px] top-1.5 bottom-1.5 w-[2.5px] bg-white/5" />

                    {/* Timeline stage 1 */}
                    <div className="relative">
                      <div className="absolute -left-[20px] top-0.5 w-2 h-2 rounded-full bg-primary ring-4 ring-[#d0bcff]/20" />
                      <div>
                        <h5 className="text-[11px] font-bold text-white leading-tight">Ledger Registration Authorized</h5>
                        <p className="text-[9px] text-on-surface-variant/45 mt-0.5 font-mono">Frictionless studio security cleared</p>
                      </div>
                    </div>

                    {/* Timeline stage 2 */}
                    <div className="relative">
                      <div className={`absolute -left-[20px] top-0.5 w-2 h-2 rounded-full ${order.status !== 'Order Placed' ? 'bg-primary ring-4 ring-[#d0bcff]/20' : 'bg-white/10'}`} />
                      <div>
                        <h5 className={`text-[11px] font-semibold leading-tight ${order.status !== 'Order Placed' ? 'text-white' : 'text-white/40'}`}>Acoustic Laser Calibration</h5>
                        <p className="text-[9px] text-on-surface-variant/45 mt-0.5 font-mono">Auditory calibration sweeps and mechanical profiling</p>
                      </div>
                    </div>

                    {/* Timeline stage 3 */}
                    <div className="relative">
                      <div className={`absolute -left-[20px] top-0.5 w-2 h-2 rounded-full ${order.status === 'Delivered' ? 'bg-green-400 ring-4 ring-green-400/20' : 'bg-white/10'}`} />
                      <div>
                        <h5 className={`text-[11px] font-semibold leading-tight ${order.status === 'Delivered' ? 'text-green-400' : 'text-white/40'}`}>Insured DHL Delivery Duty</h5>
                        <p className="text-[9px] text-on-surface-variant/45 mt-0.5 font-mono">Final handoff block to customer coordinates</p>
                      </div>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>
      </section>

      {/* FOOTER ACTION TO RETURN TO CATALOG */}
      <div className="text-center pt-4">
        <button
          id="dashboard-back-home"
          onClick={() => setView('home')}
          className="bg-primary hover:bg-[#a078ff] text-on-primary-container font-display text-xs font-bold px-8 py-3 rounded-xl transition-all shadow-md glow-hover"
        >
          Explore More High-Fidelity Equipment
        </button>
      </div>

    </div>
  );
};
