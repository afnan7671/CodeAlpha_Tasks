import React from 'react';
import { CartItem, User } from '../types';

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
  cart: CartItem[];
  user: User | null;
  setQuickCartOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  favoritesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setView,
  cart,
  user,
  setQuickCartOpen,
  searchQuery,
  setSearchQuery,
  favoritesCount
}) => {
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#12131b]/65 backdrop-blur-xl border-b border-white/5 px-4 md:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Name */}
        <div 
          id="nav-logo"
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setView('home')}
        >
          <span className="material-symbols-outlined text-primary text-3xl font-light group-hover:rotate-12 transition-transform duration-300">
            auto_awesome
          </span>
          <span className="font-display text-xl font-bold tracking-tight bg-gradient-to-r from-white via-[#d0bcff] to-[#ccbeff] bg-clip-text text-transparent">
            ShopEase
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <button 
            id="nav-home"
            onClick={() => setView('home')}
            className={`font-display text-sm font-medium transition-colors ${currentView === 'home' ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-white'}`}
          >
            Home
          </button>
          <button 
            id="nav-shop"
            onClick={() => setView('home')}
            className="font-display text-sm font-medium text-on-surface-variant hover:text-white transition-colors"
          >
            Shop
          </button>
          <button 
            id="nav-collections"
            onClick={() => { setView('home'); setSearchQuery(''); }}
            className="font-display text-sm font-medium text-on-surface-variant hover:text-white transition-colors"
          >
            Collections
          </button>
        </nav>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-md hidden sm:block relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/70 text-lg">
            search
          </span>
          <input 
            id="nav-search-input"
            type="text"
            placeholder="Search premium digital crafts..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (currentView !== 'home') setView('home');
            }}
            className="w-full bg-white/[0.03] hover:bg-white/[0.05] focus:bg-white/[0.07] border border-white/10 focus:border-primary/40 rounded-full py-1.5 pl-10 pr-4 text-sm text-white placeholder-on-surface-variant/50 outline-none transition-all"
          />
          {searchQuery && (
            <button 
              id="clear-search-btn"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          )}
        </div>

        {/* Right Interactions */}
        <div className="flex items-center gap-4">
          {/* Wishlist Button */}
          <button 
            id="wishlist-btn"
            onClick={() => setView('home')}
            className="relative p-2 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-white transition-all group"
            title="Favorites"
          >
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">
              favorite
            </span>
            {favoritesCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button 
            id="header-cart-trigger"
            onClick={() => setQuickCartOpen(true)}
            className="relative p-2 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-white transition-all group"
            title="Shopping Cart"
          >
            <span className="material-symbols-outlined text-[22px] group-hover:scale-110 transition-transform">
              shopping_cart
            </span>
            {cartItemsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-on-primary-container text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center glow-hover shadow-md">
                {cartItemsCount}
              </span>
            )}
          </button>

          {/* User Account / Profile Button */}
          <div className="h-8 w-[1px] bg-white/10" />

          {user ? (
            <button 
              id="user-profile-btn"
              onClick={() => setView('account')}
              className="flex items-center gap-2 hover:bg-white/5 rounded-full p-1 pr-3 transition-all border border-white/5"
            >
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-7 h-7 rounded-full object-cover border border-primary/40"
                referrerPolicy="no-referrer"
              />
              <span className="text-xs font-medium text-on-surface hidden md:inline">
                {user.name.split(' ')[0]}
              </span>
            </button>
          ) : (
            <button 
              id="auth-nav-btn"
              onClick={() => setView('account')}
              className="flex items-center gap-1.5 bg-[#d0bcff]/10 hover:bg-[#d0bcff]/20 text-[#d0bcff] font-display text-xs font-semibold px-4 py-1.8 rounded-full border border-[#d0bcff]/20 transition-all"
            >
              <span className="material-symbols-outlined text-base">person</span>
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
