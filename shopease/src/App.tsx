import React, { useState, useEffect } from 'react';
import { LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LoginSignup from './components/LoginSignup';
import CustomerDashboard from './components/CustomerDashboard';
import SellerDashboard from './components/SellerDashboard';
import { Product, Order, User } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Fetch Products from real API
  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setProducts(data);
        }
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  // Fetch Orders from real API
  const fetchOrders = async () => {
    if (!user) return;
    try {
      const queryParam = user.role === 'customer' ? `customerId=${user.id}` : `sellerId=${user.id}`;
      const res = await fetch(`/api/orders?${queryParam}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setOrders(data);
        }
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    }
  };

  // On Mount: Load user session and fetch data
  useEffect(() => {
    const savedUser = localStorage.getItem('shopease_session_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    fetchProducts();
  }, []);

  // Sync data on user state change and background poll
  useEffect(() => {
    if (user) {
      fetchOrders();
    } else {
      setOrders([]);
    }

    // Set up continuous background live syncing (polling) every 4 seconds
    const interval = setInterval(() => {
      fetchProducts();
      if (user) {
        fetchOrders();
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [user]);

  // Login handler
  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    localStorage.setItem('shopease_session_user', JSON.stringify(loggedUser));
  };

  // Logout triggers confirmation modal
  const handleLogoutTrigger = () => {
    setShowLogoutConfirm(true);
  };

  // Actual logout confirmation
  const handleLogoutConfirm = () => {
    setUser(null);
    localStorage.removeItem('shopease_session_user');
    setShowLogoutConfirm(false);
  };

  // Update products state and sync live with Firestore
  const handleUpdateProducts = async (updatedProducts: Product[]) => {
    const existingIds = new Set(products.map(p => p.id));
    const updatedIds = new Set(updatedProducts.map(p => p.id));

    // 1. Deleted products diff
    const deleted = products.filter(p => !updatedIds.has(p.id));
    for (const p of deleted) {
      try {
        await fetch(`/api/products/${p.id}`, { method: 'DELETE' });
      } catch (err) {
        console.error("Failed to sync deleted product:", err);
      }
    }

    // 2. Added products diff
    const added = updatedProducts.filter(p => !existingIds.has(p.id));
    for (const p of added) {
      try {
        await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(p)
        });
      } catch (err) {
        console.error("Failed to sync added product:", err);
      }
    }

    // 3. Updated products diff
    const updated = updatedProducts.filter(p => {
      const ep = products.find(existingProd => existingProd.id === p.id);
      if (!ep) return false;
      return ep.stock !== p.stock || 
             ep.price !== p.price || 
             ep.name !== p.name || 
             ep.description !== p.description ||
             ep.category !== p.category ||
             ep.image !== p.image ||
             ep.rating !== p.rating ||
             ep.reviewCount !== p.reviewCount;
    });

    for (const p of updated) {
      try {
        await fetch(`/api/products/${p.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(p)
        });
      } catch (err) {
        console.error("Failed to sync updated product:", err);
      }
    }

    // Force pull updated data
    await fetchProducts();
  };

  // Add a new order (with stock updates & notification triggers on backend)
  const handleAddOrder = async (newOrder: Order) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: newOrder })
      });
      if (res.ok) {
        await fetchOrders();
        await fetchProducts(); // stock level sync
      }
    } catch (err) {
      console.error("Failed to save order in DB:", err);
    }
  };

  // Update order status diff
  const handleUpdateOrders = async (updatedOrders: Order[]) => {
    for (const o of updatedOrders) {
      const existing = orders.find(eo => eo.id === o.id);
      if (existing && existing.status !== o.status) {
        try {
          await fetch(`/api/orders/${o.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: o.status })
          });
        } catch (err) {
          console.error("Failed to sync order status update:", err);
        }
      }
    }
    await fetchOrders();
  };

  return (
    <div className="relative min-h-screen bg-slate-950 font-sans selection:bg-violet-600 selection:text-white" id="shopease-app">
      {!user ? (
        <LoginSignup onLogin={handleLogin} />
      ) : user.role === 'customer' ? (
        <CustomerDashboard
          user={user}
          products={products}
          onUpdateProducts={handleUpdateProducts}
          orders={orders} // let CustomerDashboard receive all orders; it will filter them internally
          onAddOrder={handleAddOrder}
          onLogout={handleLogoutTrigger}
        />
      ) : (
        <SellerDashboard
          user={user}
          products={products.filter(p => p.sellerId === user.id || p.sellerId === 'sell_1')} // support preset seller
          onUpdateProducts={handleUpdateProducts}
          orders={orders}
          onUpdateOrders={handleUpdateOrders}
          onLogout={handleLogoutTrigger}
        />
      )}

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutConfirm(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            {/* Modal Glass Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md p-6 rounded-3xl bg-slate-900/90 border border-white/10 backdrop-blur-2xl shadow-2xl text-center space-y-6"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <LogOut className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white font-display">Confirm Logout</h3>
                <p className="text-sm text-slate-400 leading-relaxed">Are you sure you want to log out of your ShopEase session? You will need to sign back in to view your cart, wishlist, and active trades.</p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-semibold text-sm transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleLogoutConfirm}
                  className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-semibold text-sm transition-all shadow-lg shadow-rose-950/40 border border-rose-500/30"
                >
                  Confirm Log Out
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
