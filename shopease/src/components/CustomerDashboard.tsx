import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag, Heart, Search, Filter, Star, Eye, ShoppingCart, Trash2, Tag,
  X, Sparkles, CheckCircle, Clock, MapPin, CreditCard, Send, User, Bell,
  ArrowLeft, RefreshCw, MessageSquare, Truck, ShieldCheck, Ticket
} from 'lucide-react';
import { Product, Review, Coupon, User as UserType, CartItem, Order, SupportMessage, Notification } from '../types';
import { CATEGORIES, INITIAL_COUPONS } from '../mockData';

interface CustomerDashboardProps {
  user: UserType;
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
  orders: Order[];
  onAddOrder: (order: Order) => void;
  onLogout: () => void;
}

export default function CustomerDashboard({
  user,
  products,
  onUpdateProducts,
  orders,
  onAddOrder,
  onLogout
}: CustomerDashboardProps) {
  // Navigation / Tabs state
  const [activeTab, setActiveTab] = useState<'explore' | 'wishlist' | 'cart' | 'orders' | 'support' | 'account'>('explore');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<number>(20000);
  const [sortBy, setSortBy] = useState<'popular' | 'priceLow' | 'priceHigh'>('popular');

  // Interactive details & modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'wishlist' | 'cart' } | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Helper to trigger custom glassmorphic toasts
  const showToast = (message: string, type: 'success' | 'wishlist' | 'cart' = 'success') => {
    setToast({ message, type });
  };

  // Automatically dismiss toasts after 3 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Load Cart and Wishlist from backend database on mount
  useEffect(() => {
    const loadCartAndWishlist = async () => {
      try {
        const cartRes = await fetch(`/api/cart?userId=${user.id}`);
        if (cartRes.ok) {
          const cartData = await cartRes.json();
          if (Array.isArray(cartData)) {
            setCart(cartData);
          }
        }
        const wishlistRes = await fetch(`/api/wishlist?userId=${user.id}`);
        if (wishlistRes.ok) {
          const wishlistData = await wishlistRes.json();
          if (Array.isArray(wishlistData)) {
            setWishlist(wishlistData);
          }
        }
      } catch (err) {
        console.error("Failed to load user state from database:", err);
      } finally {
        setIsLoaded(true);
      }
    };
    loadCartAndWishlist();
  }, [user.id]);

  // Save Cart to DB on updates
  const saveCartToDb = async (updatedCart: CartItem[]) => {
    try {
      await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, items: updatedCart })
      });
    } catch (err) {
      console.error("Failed to save cart to DB:", err);
    }
  };

  // Save Wishlist to DB on updates
  const saveWishlistToDb = async (updatedWishlist: string[]) => {
    try {
      await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, productIds: updatedWishlist })
      });
    } catch (err) {
      console.error("Failed to save wishlist to DB:", err);
    }
  };

  useEffect(() => {
    if (!isLoaded) return;
    saveCartToDb(cart);
  }, [cart, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    saveWishlistToDb(wishlist);
  }, [wishlist, isLoaded]);

  // Checkout State
  const [isCheckout, setIsCheckout] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');

  // Shipping Address Form
  const [shippingAddress, setShippingAddress] = useState({
    fullName: user.savedAddress?.fullName || user.name || '',
    addressLine: user.savedAddress?.addressLine || '',
    city: user.savedAddress?.city || '',
    state: user.savedAddress?.state || '',
    postalCode: user.savedAddress?.postalCode || '',
    phone: user.savedAddress?.phone || user.phone || ''
  });

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [cardDetails, setCardDetails] = useState({ name: '', number: '', expiry: '', cvv: '' });
  const [upiId, setUpiId] = useState('');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [recentOrderId, setRecentOrderId] = useState('');

  // Product Reviews State
  const [allReviews, setAllReviews] = useState<Review[]>([]);
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  // Support Chat State
  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>([
    { id: '1', userId: user.id, sender: 'system', message: `Namaste ${user.name}! Welcome to ShopEase Support. How can we elevate your day?`, timestamp: '03:25 AM' }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Notifications State
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 'n1', title: 'Welcome to ShopEase', message: 'Enjoy premium glassmorphic shopping custom-styled in violet!', date: 'Today', read: false, type: 'system' },
    { id: 'n2', title: 'Festive Promo Active', message: 'Apply coupon code FESTIVE20 on orders above ₹5,000 for 20% Off!', date: 'Today', read: false, type: 'promo' }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Address Save State
  const [savedUser, setSavedUser] = useState<UserType>(user);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              p.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesPrice = p.price <= priceRange;
        return matchesSearch && matchesCategory && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'priceLow') return a.price - b.price;
        if (sortBy === 'priceHigh') return b.price - a.price;
        return b.rating - a.rating; // Default 'popular'
      });
  }, [products, searchQuery, selectedCategory, priceRange, sortBy]);

  // Wishlist Toggler
  const toggleWishlist = (productId: string) => {
    const isAdding = !wishlist.includes(productId);
    const prod = products.find(p => p.id === productId);
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    if (prod) {
      showToast(
        isAdding ? `"${prod.name}" saved to Wishlist!` : `"${prod.name}" removed from Wishlist`,
        'wishlist'
      );
    }
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1) => {
    if (product.stock <= 0) {
      showToast(`Sorry, "${product.name}" is currently out of stock.`, 'success');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        const newQty = Math.min(existing.quantity + quantity, product.stock);
        return prev.map((item) => item.product.id === product.id ? { ...item, quantity: newQty } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`"${product.name}" added to Cart!`, 'cart');
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: Math.min(Math.max(1, newQty), item.product.stock) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Cart financial totals
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.minPurchase && subtotal < appliedCoupon.minPurchase) return 0;

    if (appliedCoupon.discountType === 'percentage') {
      return Math.round((subtotal * appliedCoupon.discountValue) / 100);
    } else {
      return appliedCoupon.discountValue;
    }
  }, [appliedCoupon, subtotal]);

  const cartTotal = useMemo(() => {
    return Math.max(0, subtotal - discountAmount);
  }, [subtotal, discountAmount]);

  // Coupon apply
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const matched = INITIAL_COUPONS.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase());
    if (!matched) {
      setCouponError('Invalid coupon code.');
      setAppliedCoupon(null);
      return;
    }
    if (!matched.isActive) {
      setCouponError('This coupon has expired.');
      setAppliedCoupon(null);
      return;
    }
    if (matched.minPurchase && subtotal < matched.minPurchase) {
      setCouponError(`Minimum purchase of ₹${matched.minPurchase} required for this coupon.`);
      setAppliedCoupon(null);
      return;
    }
    setAppliedCoupon(matched);
  };

  // Submit Review
  const handleSubmitReview = (productId: string) => {
    if (!newReviewComment.trim()) return;
    const newRev: Review = {
      id: `rev_${Date.now()}`,
      productId,
      userName: user.name,
      userRating: newReviewRating,
      comment: newReviewComment,
      date: new Date().toISOString().split('T')[0]
    };

    setAllReviews(prev => [newRev, ...prev]);

    // Recalculate Product's overall rating & reviewCount
    const updatedProducts = products.map(prod => {
      if (prod.id === productId) {
        const currentReviews = allReviews.filter(r => r.productId === productId);
        const totalReviews = currentReviews.length + 1;
        const totalRatingSum = currentReviews.reduce((sum, r) => sum + r.userRating, 0) + newReviewRating;
        const averageRating = parseFloat((totalRatingSum / totalReviews).toFixed(1));
        return {
          ...prod,
          rating: averageRating,
          reviewCount: totalReviews
        };
      }
      return prod;
    });

    onUpdateProducts(updatedProducts);
    setNewReviewComment('');
  };

  // Complete Checkout Order
  const handlePlaceOrder = () => {
    if (!shippingAddress.fullName || !shippingAddress.addressLine || !shippingAddress.city || !shippingAddress.postalCode) {
      alert('Please fill in shipping address details.');
      return;
    }

    const orderId = `SE-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: Order = {
      id: orderId,
      customerId: user.id,
      customerName: user.name,
      items: [...cart],
      subtotal,
      discount: discountAmount,
      total: cartTotal,
      shippingAddress: { ...shippingAddress },
      paymentMethod,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      trackingNumber: `TRK${Math.floor(100000000 + Math.random() * 900000000)}`
    };

    onAddOrder(newOrder);

    // Subtract product stocks
    const updatedProducts = products.map((prod) => {
      const cartItem = cart.find((item) => item.product.id === prod.id);
      if (cartItem) {
        return {
          ...prod,
          stock: Math.max(0, prod.stock - cartItem.quantity)
        };
      }
      return prod;
    });
    onUpdateProducts(updatedProducts);

    // Success State
    setRecentOrderId(orderId);
    setCheckoutSuccess(true);
    setCart([]);
    setAppliedCoupon(null);
    setCouponCode('');

    // Trigger Notification
    setNotifications((prev) => [
      {
        id: `noti_${Date.now()}`,
        title: 'Order Placed Successfully!',
        message: `Your order #${orderId} for ₹${cartTotal} has been logged in Customer dashboard.`,
        date: 'Just now',
        read: false,
        type: 'order'
      },
      ...prev
    ]);
  };

  // Support automated quick reply bot
  const handleSendSupportMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: SupportMessage = {
      id: `msg_${Date.now()}`,
      userId: user.id,
      sender: 'user',
      message: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setSupportMessages((prev) => [...prev, userMsg]);
    const typedText = chatInput.toLowerCase();
    setChatInput('');

    // Simulate agent answering
    setTimeout(() => {
      let replyMessage = '';
      if (typedText.includes('order') || typedText.includes('track')) {
        if (orders.length > 0) {
          const lastOrder = orders[orders.length - 1];
          replyMessage = `I see your last order is #${lastOrder.id} status is "${lastOrder.status}". You can track it live in the "Orders" page!`;
        } else {
          replyMessage = "You haven't placed any orders yet! Explore our premium glassmorphic shop and order using ₹ prices.";
        }
      } else if (typedText.includes('coupon') || typedText.includes('discount')) {
        replyMessage = "Active promo code: FESTIVE20 gives 20% off on premium purchases above ₹5,000!";
      } else if (typedText.includes('payment') || typedText.includes('upi')) {
        replyMessage = "We support standard Indian payment options: Card (Credit/Debit with mock interactive templates), instant QR UPI codes, or COD.";
      } else {
        replyMessage = `Thank you for reaching out, ${user.name}. Your support query regarding "${typedText.slice(0, 30)}..." has been assigned to Vikram Dev (Merchant Admin). We will reach you back soon!`;
      }

      setSupportMessages((prev) => [
        ...prev,
        {
          id: `reply_${Date.now()}`,
          userId: user.id,
          sender: 'system',
          message: replyMessage,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1200);
  };

  // Count Unread Notifications
  const unreadNotis = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-x-hidden font-sans pb-12">
      {/* Dynamic Aesthetic Violet Light Blobs */}
      <div className="absolute top-12 left-10 w-96 h-96 rounded-full bg-violet-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />

      {/* --- CUSTOMER NAV BAR --- */}
      <header className="sticky top-0 z-40 bg-slate-950/70 border-b border-white/10 backdrop-blur-xl px-4 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-400">
            <ShoppingBag className="w-5 h-5 animate-bounce" style={{ animationDuration: '3s' }} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold font-display tracking-tight text-white flex items-center gap-1.5">
              Shop<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Ease</span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-violet-500/15 border border-violet-500/20 text-violet-300">Customer</span>
            </h1>
          </div>
        </div>

        {/* Desktop Tabs */}
        <nav className="hidden md:flex items-center gap-1 p-1 bg-white/5 rounded-xl border border-white/5">
          <button
            onClick={() => { setActiveTab('explore'); setIsCheckout(false); }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'explore' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Explore Shop
          </button>
          <button
            onClick={() => { setActiveTab('wishlist'); setIsCheckout(false); }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${activeTab === 'wishlist' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Wishlist {wishlist.length > 0 && <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">{wishlist.length}</span>}
          </button>
          <button
            onClick={() => { setActiveTab('cart'); }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${activeTab === 'cart' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Cart {cart.length > 0 && <span className="bg-violet-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">{cart.length}</span>}
          </button>
          <button
            onClick={() => { setActiveTab('orders'); setIsCheckout(false); }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1 ${activeTab === 'orders' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Orders {orders.length > 0 && <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">{orders.length}</span>}
          </button>
          <button
            onClick={() => { setActiveTab('support'); setIsCheckout(false); }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'support' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Support Chat
          </button>
          <button
            onClick={() => { setActiveTab('account'); setIsCheckout(false); }}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'account' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Profile
          </button>
        </nav>

        {/* Profile Avatar, Notifications & Logout */}
        <div className="flex items-center gap-3">
          {/* Notifications Button */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              {unreadNotis > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />}
            </button>

            {/* Notifications Dropdown */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-80 rounded-2xl bg-slate-900 border border-white/10 p-4 shadow-2xl backdrop-blur-xl z-50"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                    <span className="font-bold text-sm text-white">Inbox Updates</span>
                    <button
                      onClick={() => {
                        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
                      }}
                      className="text-[10px] text-violet-400 hover:text-violet-300 font-mono underline"
                    >
                      Clear Badge
                    </button>
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {notifications.map((n) => (
                      <div key={n.id} className={`p-2 rounded-xl border transition-colors ${n.read ? 'bg-slate-950/20 border-slate-800/40' : 'bg-violet-500/10 border-violet-500/20'}`}>
                        <div className="flex justify-between items-start gap-1">
                          <span className="text-xs font-bold text-violet-300">{n.title}</span>
                          <span className="text-[9px] text-slate-500 font-mono">{n.date}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2">
            <img src={savedUser.avatar} alt="avatar" className="w-8 h-8 rounded-full border border-violet-500/30 bg-slate-900" />
            <div className="hidden lg:block text-left">
              <div className="text-xs font-bold text-slate-200">{savedUser.name}</div>
              <div className="text-[10px] text-slate-400 font-mono">Noida, IN</div>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="hidden sm:inline-block px-3 py-1.5 text-xs font-bold font-mono rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-300 transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Mobile Nav Header */}
      <div className="flex md:hidden bg-slate-900/40 border-b border-white/5 py-2 px-3 overflow-x-auto gap-2 scrollbar-none">
        <button
          onClick={() => { setActiveTab('explore'); setIsCheckout(false); }}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'explore' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/20' : 'text-slate-400'}`}
        >
          Explore
        </button>
        <button
          onClick={() => { setActiveTab('wishlist'); setIsCheckout(false); }}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'wishlist' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/20' : 'text-slate-400'}`}
        >
          Wishlist ({wishlist.length})
        </button>
        <button
          onClick={() => { setActiveTab('cart'); }}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'cart' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/20' : 'text-slate-400'}`}
        >
          Cart ({cart.length})
        </button>
        <button
          onClick={() => { setActiveTab('orders'); setIsCheckout(false); }}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'orders' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/20' : 'text-slate-400'}`}
        >
          Orders ({orders.length})
        </button>
        <button
          onClick={() => { setActiveTab('support'); setIsCheckout(false); }}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'support' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/20' : 'text-slate-400'}`}
        >
          Support
        </button>
        <button
          onClick={() => { setActiveTab('account'); setIsCheckout(false); }}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'account' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/20' : 'text-slate-400'}`}
        >
          Profile
        </button>
      </div>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 mt-6">

        {/* ======================= EXPLORE TAB ======================= */}
        {!isCheckout && (
          <div>
            {/* Ambient Hero Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-violet-900/60 to-purple-950/60 border border-violet-500/20 p-6 md:p-10 mb-8 backdrop-blur-md shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />
              <div className="space-y-3 max-w-xl text-center md:text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-400/10 border border-violet-400/20 text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} /> Monsoon Spark Offer
                </span>
                <h2 className="text-3xl md:text-5xl font-black font-display leading-tight text-white">
                  Crafting Premium <br className="hidden md:block"/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Glassmorphic</span> Style
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Discover tactical mechanical gears, luxury custom apparel, and smart ambient accessories. All curated and shipped directly in India.
                </p>
                <div className="pt-2">
                  <span className="text-xs text-slate-400 font-mono">Use coupon <span className="text-violet-300 font-bold bg-violet-500/20 px-2 py-0.5 rounded border border-violet-500/30">SHOPEASE10</span> for instant flat 10% discount!</span>
                </div>
              </div>
              <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-500 to-fuchsia-500 rounded-3xl opacity-20 blur-xl animate-pulse" />
                <img
                  src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=350&q=80"
                  alt="premium model watch"
                  className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-2xl border border-white/20 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              </div>
            </div>

            {/* SEARCH AND FILTERS */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-8 backdrop-blur-md grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              {/* Search */}
              <div className="relative md:col-span-2">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, tech, fashion..."
                  className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 rounded-xl py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder-slate-500"
                />
              </div>

              {/* Price range */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>Max Price:</span>
                  <span className="text-violet-300 font-bold">₹{priceRange.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="20000"
                  step="500"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
                />
              </div>

              {/* Sort By */}
              <div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2.5 px-3 text-white text-sm outline-none transition-all"
                >
                  <option value="popular">Popularity (Best Rated)</option>
                  <option value="priceLow">Price: Low to High</option>
                  <option value="priceHigh">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* CATEGORY CAPSULES */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-thin">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                    selectedCategory === cat
                      ? 'bg-violet-600 text-white border-violet-500 shadow-lg shadow-violet-950/40'
                      : 'bg-white/5 text-slate-300 border-white/5 hover:border-white/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* PRODUCTS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => {
                  const isSaved = wishlist.includes(p.id);
                  return (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="group rounded-2xl bg-white/5 border border-white/5 hover:border-violet-500/30 p-4 backdrop-blur-md hover:bg-slate-900/40 transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-violet-950/20"
                    >
                      {/* Product Visual Container */}
                      <div className="relative rounded-xl overflow-hidden mb-3 aspect-square bg-slate-950">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />

                        {/* Top action flags */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex justify-between items-center">
                          {p.featured && (
                            <span className="px-2 py-0.5 rounded-md bg-violet-600/85 backdrop-blur-md text-[9px] uppercase font-bold tracking-wider text-white border border-violet-400/25">
                              FEATURED
                            </span>
                          )}
                          <button
                            onClick={() => toggleWishlist(p.id)}
                            className="p-1.5 rounded-lg bg-slate-950/60 backdrop-blur-md border border-white/10 hover:bg-slate-950/80 transition-all ml-auto text-rose-400 hover:scale-110"
                          >
                            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-300'}`} />
                          </button>
                        </div>

                        {/* Stock indicators */}
                        {p.stock === 0 && (
                          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center">
                            <span className="px-3 py-1 bg-rose-600/20 border border-rose-500/40 rounded-lg text-rose-300 text-xs font-bold uppercase tracking-wider">
                              Out of Stock
                            </span>
                          </div>
                        )}
                        {p.stock > 0 && p.stock <= 5 && (
                          <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-amber-600/80 backdrop-blur-md rounded-md text-[9px] font-bold text-amber-200 uppercase tracking-wide">
                            Only {p.stock} Left!
                          </div>
                        )}
                      </div>

                      {/* Info & pricing */}
                      <div className="space-y-1 text-left flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-slate-400 font-mono uppercase">{p.category}</span>
                            <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                              <Star className="w-3 h-3 fill-amber-400" />
                              <span className="font-semibold">{p.rating}</span>
                              <span className="text-slate-500">({p.reviewCount})</span>
                            </div>
                          </div>
                          <h3 className="font-semibold text-sm text-slate-100 group-hover:text-violet-300 transition-colors line-clamp-1 mt-1">{p.name}</h3>
                          <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">{p.description}</p>
                        </div>

                        <div className="pt-3">
                          <div className="flex items-center justify-between">
                            <span className="text-base font-extrabold text-white font-mono">₹{p.price.toLocaleString('en-IN')}</span>
                            <div className="flex items-center gap-1.5">
                              {/* Quick View */}
                              <button
                                onClick={() => {
                                  setSelectedProduct(p);
                                  setNewReviewComment('');
                                }}
                                className="p-2 rounded-xl bg-white/5 hover:bg-violet-500/20 text-slate-300 hover:text-violet-300 border border-white/5 transition-colors"
                                title="Quick Specs"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>

                              {/* Add to Cart */}
                              <button
                                onClick={() => addToCart(p)}
                                disabled={p.stock === 0}
                                className={`p-2 rounded-xl text-white font-semibold transition-all flex items-center justify-center ${
                                  p.stock === 0
                                    ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-white/5'
                                    : 'bg-violet-600 hover:bg-violet-500 active:scale-95 shadow-md shadow-violet-950/40 border border-violet-500/20'
                                }`}
                              >
                                <ShoppingCart className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="col-span-full py-16 text-center space-y-3">
                  <p className="text-slate-400 text-sm">No products found matching your current filters.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                      setPriceRange(20000);
                    }}
                    className="px-4 py-2 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-300 text-xs font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================= GLASSMORPHIC OVERLAYS FOR NON-EXPLORE TABS ======================= */}
        <AnimatePresence>
          {activeTab !== 'explore' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 30 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="w-full max-w-6xl max-h-[85vh] rounded-3xl bg-slate-900 border border-white/10 overflow-y-auto p-6 md:p-10 shadow-2xl relative text-left scrollbar-thin scrollbar-thumb-violet-600/30"
              >
                {/* Close Button */}
                <button
                  onClick={() => { setActiveTab('explore'); setIsCheckout(false); }}
                  className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all border border-white/10 z-10"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* ======================= WISHLIST TAB ======================= */}
                {activeTab === 'wishlist' && !isCheckout && (
          <div>
            <h2 className="text-2xl font-black font-display text-white mb-2 flex items-center gap-2">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500" /> My Saved Wishlist
            </h2>
            <p className="text-slate-400 text-sm mb-6">Quickly add saved custom aesthetic products straight to checkout.</p>

            {wishlist.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products
                  .filter((p) => wishlist.includes(p.id))
                  .map((p) => (
                    <div
                      key={p.id}
                      className="rounded-2xl bg-white/5 border border-white/5 p-4 backdrop-blur-md hover:bg-slate-900/40 transition-all flex flex-col justify-between"
                    >
                      <div className="relative rounded-xl overflow-hidden mb-3 aspect-square bg-slate-950">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        <button
                          onClick={() => toggleWishlist(p.id)}
                          className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-950/60 backdrop-blur-md text-rose-400 hover:scale-110"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="space-y-1 text-left">
                        <span className="text-[10px] text-slate-400 uppercase font-mono">{p.category}</span>
                        <h3 className="font-semibold text-sm text-slate-100 line-clamp-1">{p.name}</h3>
                        <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{p.description}</p>

                        <div className="pt-3 flex items-center justify-between">
                          <span className="text-sm font-bold text-white font-mono">₹{p.price.toLocaleString('en-IN')}</span>
                          <button
                            onClick={() => {
                              addToCart(p);
                              toggleWishlist(p.id); // Remove from wishlist on add to cart
                            }}
                            disabled={p.stock === 0}
                            className="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center gap-1.5"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="py-20 text-center space-y-4">
                <Heart className="w-12 h-12 text-slate-700 mx-auto" />
                <p className="text-slate-400 text-sm max-w-xs mx-auto">Your wishlist is empty. Add items from the Explore tab to save them here.</p>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="px-4 py-2 rounded-xl bg-violet-600/30 border border-violet-500/30 text-violet-300 text-xs font-bold"
                >
                  Explore Products
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================= CART / CHECKOUT TAB ======================= */}
        {activeTab === 'cart' && (
          <div>
            {!isCheckout ? (
              <div>
                <h2 className="text-2xl font-black font-display text-white mb-2 flex items-center gap-2">
                  <ShoppingCart className="w-6 h-6 text-violet-400" /> Shopping Cart
                </h2>
                <p className="text-slate-400 text-sm mb-6">Manage items, apply promotional coupon codes, and proceed to checkout.</p>

                {cart.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Items List */}
                    <div className="lg:col-span-2 space-y-4">
                      {cart.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md gap-4"
                        >
                          <div className="flex items-center gap-4">
                            <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded-xl border border-white/15 bg-slate-950" />
                            <div className="text-left">
                              <h3 className="font-bold text-sm text-slate-100">{item.product.name}</h3>
                              <p className="text-xs text-slate-400 mt-0.5">Category: {item.product.category}</p>
                              <div className="text-violet-300 font-bold text-sm font-mono mt-1">₹{item.product.price.toLocaleString('en-IN')} each</div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between w-full sm:w-auto gap-4 sm:gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-white/5">
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2 rounded-xl bg-slate-950/60 p-1 border border-slate-800">
                              <button
                                onClick={() => updateCartQty(item.product.id, -1)}
                                className="w-7 h-7 flex items-center justify-center text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5 font-bold"
                              >
                                -
                              </button>
                              <span className="w-6 text-center text-xs font-bold font-mono text-white">{item.quantity}</span>
                              <button
                                onClick={() => updateCartQty(item.product.id, 1)}
                                className="w-7 h-7 flex items-center justify-center text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5 font-bold"
                              >
                                +
                              </button>
                            </div>

                            {/* Total and Trash */}
                            <div className="text-right">
                              <div className="font-bold text-sm text-white font-mono">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</div>
                              <button
                                onClick={() => removeFromCart(item.product.id)}
                                className="text-xs text-rose-400 hover:text-rose-300 font-mono mt-0.5 flex items-center gap-1 ml-auto"
                              >
                                <Trash2 className="w-3 h-3" /> Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Summary panel */}
                    <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl h-fit space-y-6">
                      <h3 className="font-bold text-lg text-white font-display border-b border-slate-800 pb-3">Bill Summary</h3>

                      {/* Promo coupon form */}
                      <form onSubmit={handleApplyCoupon} className="space-y-2">
                        <label className="text-xs font-semibold text-slate-400 block text-left">Have a Promo Coupon?</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            placeholder="e.g. WELCOME500"
                            className="flex-1 bg-slate-950/50 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none uppercase font-mono"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-bold text-white transition-colors"
                          >
                            Apply
                          </button>
                        </div>
                        {couponError && <p className="text-[11px] text-rose-400 text-left">{couponError}</p>}
                        {appliedCoupon && (
                          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex justify-between items-center">
                            <span className="flex items-center gap-1 font-mono font-bold"><Ticket className="w-3.5 h-3.5" /> {appliedCoupon.code}</span>
                            <span>Applied successfully!</span>
                          </div>
                        )}
                      </form>

                      {/* Financial values */}
                      <div className="space-y-2 text-sm text-slate-300 font-mono">
                        <div className="flex justify-between">
                          <span>Subtotal:</span>
                          <span className="text-white font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        {appliedCoupon && (
                          <div className="flex justify-between text-emerald-400 font-bold">
                            <span>Promo Discount:</span>
                            <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Delivery Fee:</span>
                          <span className="text-emerald-400 font-bold uppercase text-[10px] tracking-wide border border-emerald-500/20 px-1.5 py-0.5 rounded bg-emerald-500/5">FREE</span>
                        </div>
                        <div className="h-px bg-slate-800 my-4" />
                        <div className="flex justify-between text-base font-extrabold text-white font-display">
                          <span>Total Amount:</span>
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setIsCheckout(true)}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold text-sm tracking-wide transition-all shadow-lg shadow-violet-950/50"
                      >
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-4">
                    <ShoppingCart className="w-12 h-12 text-slate-700 mx-auto" />
                    <p className="text-slate-400 text-sm max-w-xs mx-auto">Your cart is empty. Explore and add our premium products with customizable specifications.</p>
                    <button
                      onClick={() => setActiveTab('explore')}
                      className="px-4 py-2 rounded-xl bg-violet-600/30 border border-violet-500/30 text-violet-300 text-xs font-bold"
                    >
                      Browse Catalogue
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* --- INTEGRATED CHECKOUT FLOW --- */
              <div>
                <button
                  onClick={() => setIsCheckout(false)}
                  className="mb-6 flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Shopping Cart
                </button>

                {checkoutSuccess ? (
                  /* Success Screen */
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-md mx-auto rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-xl text-center space-y-6 shadow-2xl"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black font-display text-white">Order Confirmed!</h3>
                      <p className="text-xs text-slate-400 mt-2 font-mono">Reference ID: {recentOrderId}</p>
                      <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                        Your premium glassmorphic items have been booked. You can check dynamic delivery stages (Pending, Shipped, Delivered) in the Orders tab!
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-left text-xs font-mono space-y-1">
                      <div className="text-slate-400">Shipment address:</div>
                      <div className="text-white font-semibold">{shippingAddress.fullName}</div>
                      <div className="text-slate-300">{shippingAddress.addressLine}, {shippingAddress.city}</div>
                      <div className="text-slate-400 pt-1">Payment Method: <span className="text-violet-300 uppercase font-bold">{paymentMethod}</span></div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => {
                          setCheckoutSuccess(false);
                          setIsCheckout(false);
                          setActiveTab('orders');
                        }}
                        className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-bold text-white transition-colors"
                      >
                        Track Status
                      </button>
                      <button
                        onClick={() => {
                          setCheckoutSuccess(false);
                          setIsCheckout(false);
                          setActiveTab('explore');
                        }}
                        className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-300 transition-colors"
                      >
                        Browse More
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* Checkout Form details */
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Input Columns */}
                    <div className="lg:col-span-2 space-y-6">
                      {/* Shipping Address */}
                      <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-md space-y-4">
                        <h3 className="font-bold text-base text-white flex items-center gap-2"><MapPin className="w-4 h-4 text-violet-400" /> Shipping Address</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 text-left block">Full Name</label>
                            <input
                              type="text"
                              value={shippingAddress.fullName}
                              onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                              className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 text-left block">Phone Number</label>
                            <input
                              type="text"
                              value={shippingAddress.phone}
                              onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                              className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                            />
                          </div>
                          <div className="space-y-1 sm:col-span-2">
                            <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 text-left block">Address Line</label>
                            <input
                              type="text"
                              value={shippingAddress.addressLine}
                              onChange={(e) => setShippingAddress({ ...shippingAddress, addressLine: e.target.value })}
                              placeholder="House No, Apartment, Street"
                              className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 text-left block">City</label>
                            <input
                              type="text"
                              value={shippingAddress.city}
                              onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                              className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 text-left block">Postal Code</label>
                            <input
                              type="text"
                              value={shippingAddress.postalCode}
                              onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                              className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Payment Options */}
                      <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-md space-y-4">
                        <h3 className="font-bold text-base text-white flex items-center gap-2"><CreditCard className="w-4 h-4 text-violet-400" /> Secure Payment Gateway</h3>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            onClick={() => setPaymentMethod('card')}
                            className={`p-3 rounded-xl border text-xs font-bold transition-all ${paymentMethod === 'card' ? 'bg-violet-600/20 border-violet-500 text-violet-300' : 'bg-slate-950/40 border-slate-800 text-slate-400'}`}
                          >
                            Card (Mock)
                          </button>
                          <button
                            onClick={() => setPaymentMethod('upi')}
                            className={`p-3 rounded-xl border text-xs font-bold transition-all ${paymentMethod === 'upi' ? 'bg-violet-600/20 border-violet-500 text-violet-300' : 'bg-slate-950/40 border-slate-800 text-slate-400'}`}
                          >
                            UPI / QR Code
                          </button>
                          <button
                            onClick={() => setPaymentMethod('cod')}
                            className={`p-3 rounded-xl border text-xs font-bold transition-all ${paymentMethod === 'cod' ? 'bg-violet-600/20 border-violet-500 text-violet-300' : 'bg-slate-950/40 border-slate-800 text-slate-400'}`}
                          >
                            Cash on Delivery
                          </button>
                        </div>

                        {/* Card mock UI */}
                        {paymentMethod === 'card' && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            {/* Visual Card Glassmorphic */}
                            <div className="rounded-2xl bg-gradient-to-tr from-violet-600/30 to-fuchsia-600/30 border border-white/20 p-4 relative overflow-hidden flex flex-col justify-between h-36 backdrop-blur-md text-left">
                              <div className="flex justify-between items-start">
                                <span className="text-[10px] uppercase font-mono text-violet-200">ShopEase Gold Premium</span>
                                <CreditCard className="w-6 h-6 text-violet-200" />
                              </div>
                              <div className="text-sm font-mono text-white tracking-widest">{cardDetails.number || '•••• •••• •••• ••••'}</div>
                              <div className="flex justify-between items-center text-[10px] font-mono text-slate-300">
                                <div>
                                  <div>CARDHOLDER</div>
                                  <div className="text-white uppercase font-bold text-xs">{cardDetails.name || 'Your Name'}</div>
                                </div>
                                <div className="text-right">
                                  <div>EXPIRY</div>
                                  <div className="text-white font-bold">{cardDetails.expiry || 'MM/YY'}</div>
                                </div>
                              </div>
                            </div>

                            {/* Card inputs */}
                            <div className="space-y-3">
                              <input
                                type="text"
                                placeholder="Cardholder Name"
                                value={cardDetails.name}
                                onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                                className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                              />
                              <input
                                type="text"
                                placeholder="Card Number (16 digits)"
                                value={cardDetails.number}
                                onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                                className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                              />
                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  placeholder="MM/YY"
                                  value={cardDetails.expiry}
                                  onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                                  className="bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                                />
                                <input
                                  type="password"
                                  placeholder="CVV"
                                  maxLength={3}
                                  value={cardDetails.cvv}
                                  onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                                  className="bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {/* UPI QR Mock */}
                        {paymentMethod === 'upi' && (
                          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row items-center gap-4 justify-between">
                            <div className="space-y-2 text-left">
                              <h4 className="font-bold text-sm text-white">Instant UPI Check out</h4>
                              <p className="text-[11px] text-slate-400">Scan this secure QR code using GPay, PhonePe, or BHIM to pay instantly.</p>
                              <div className="relative pt-1.5">
                                <input
                                  type="text"
                                  placeholder="yourname@okhdfcbank"
                                  value={upiId}
                                  onChange={(e) => setUpiId(e.target.value)}
                                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                                />
                              </div>
                            </div>
                            {/* UPI Mock QR design */}
                            <div className="w-24 h-24 bg-white p-1 rounded-xl flex items-center justify-center relative">
                              <img
                                src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=shopease@icici&pn=ShopEase%20Retail&am=5000"
                                alt="UPI QR"
                                className="w-22 h-22"
                              />
                            </div>
                          </div>
                        )}

                        {/* COD information */}
                        {paymentMethod === 'cod' && (
                          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-left text-xs text-slate-300">
                            You have selected Cash on Delivery. Hand over ₹{cartTotal.toLocaleString('en-IN')} in cash or via scanning the delivery partner UPI card upon arrival.
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Invoice Panel */}
                    <div className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl h-fit space-y-4">
                      <h3 className="font-bold text-lg text-white font-display border-b border-slate-800 pb-2 text-left">Cart Summary</h3>
                      <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                        {cart.map((item) => (
                          <div key={item.product.id} className="flex justify-between items-center text-xs">
                            <span className="text-slate-300 line-clamp-1 flex-1 text-left">{item.product.name} (x{item.quantity})</span>
                            <span className="text-white font-bold font-mono">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                      </div>

                      <div className="h-px bg-slate-800 my-2" />

                      <div className="space-y-1.5 text-xs font-mono text-slate-300">
                        <div className="flex justify-between">
                          <span>Subtotal:</span>
                          <span className="text-white font-bold">₹{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        {appliedCoupon && (
                          <div className="flex justify-between text-emerald-400 font-bold">
                            <span>Coupon Discount:</span>
                            <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Delivery Fee:</span>
                          <span className="text-emerald-400">FREE</span>
                        </div>
                      </div>

                      <div className="h-px bg-slate-800 my-2" />

                      <div className="flex justify-between text-base font-extrabold text-white">
                        <span>Total Payable:</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 font-mono">₹{cartTotal.toLocaleString('en-IN')}</span>
                      </div>

                      <button
                        onClick={handlePlaceOrder}
                        className="w-full py-3 mt-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm tracking-wide transition-all shadow-lg"
                      >
                        Place Order (₹{cartTotal.toLocaleString('en-IN')})
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ======================= ORDER HISTORY & TIMELINE ======================= */}
        {activeTab === 'orders' && !isCheckout && (
          <div>
            <h2 className="text-2xl font-black font-display text-white mb-2 flex items-center gap-2">
              <Truck className="w-6 h-6 text-violet-400" /> Past Orders & Live Tracking
            </h2>
            <p className="text-slate-400 text-sm mb-6">Review previous transaction receipts and check live dispatch/delivery schedules.</p>

            {orders.length > 0 ? (
              <div className="space-y-6">
                {orders.map((ord) => {
                  return (
                    <div
                      key={ord.id}
                      className="rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 p-5 md:p-6 backdrop-blur-md text-left space-y-4"
                    >
                      {/* Order top line details */}
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-white/5 pb-3 gap-2">
                        <div>
                          <div className="text-xs font-mono text-slate-400">ORDER NUMBER: <span className="text-white font-bold">{ord.id}</span></div>
                          <div className="text-xs text-slate-500 mt-0.5">Placed on: {ord.date}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-slate-400">Status:</span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide border ${
                            ord.status === 'Delivered'
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                              : ord.status === 'Shipped'
                              ? 'bg-violet-500/10 border-violet-500/30 text-violet-300'
                              : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                          }`}>
                            {ord.status}
                          </span>
                        </div>
                      </div>

                      {/* Items loop inside order */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-2.5 max-h-40 overflow-y-auto pr-1">
                          {ord.items.map((it) => (
                            <div key={it.product.id} className="flex justify-between items-center text-xs">
                              <span className="text-slate-300 truncate max-w-sm">{it.product.name} (x{it.quantity})</span>
                              <span className="text-white font-mono font-bold">₹{(it.product.price * it.quantity).toLocaleString('en-IN')}</span>
                            </div>
                          ))}
                        </div>

                        {/* Invoice cost column */}
                        <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-900 text-xs font-mono space-y-1">
                          <div className="flex justify-between text-slate-400">
                            <span>Subtotal:</span>
                            <span>₹{ord.subtotal.toLocaleString('en-IN')}</span>
                          </div>
                          {ord.discount > 0 && (
                            <div className="flex justify-between text-emerald-400">
                              <span>Promo applied:</span>
                              <span>- ₹{ord.discount.toLocaleString('en-IN')}</span>
                            </div>
                          )}
                          <div className="h-px bg-slate-800 my-1" />
                          <div className="flex justify-between text-white font-bold">
                            <span>Total Paid:</span>
                            <span className="text-violet-300">₹{ord.total.toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                      </div>

                      {/* Live Tracking Timeline */}
                      <div className="rounded-xl bg-slate-950/40 p-4 border border-white/5 space-y-3">
                        <div className="flex justify-between text-[11px] font-mono text-slate-400">
                          <span>Live Tracking No: <span className="text-violet-300 font-bold">{ord.trackingNumber || 'TRK-Pending'}</span></span>
                          <span className="text-slate-500">Carrier: Delhivery Express</span>
                        </div>

                        <div className="grid grid-cols-3 text-center relative pt-4">
                          {/* Timeline Progress Bar Line */}
                          <div className="absolute top-1/2 left-[16%] right-[16%] h-0.5 bg-slate-800 -translate-y-1/2 z-0">
                            <div
                              className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-1000"
                              style={{
                                width: ord.status === 'Delivered' ? '100%' : ord.status === 'Shipped' ? '50%' : '0%'
                              }}
                            />
                          </div>

                          {/* Step 1: Processing */}
                          <div className="flex flex-col items-center relative z-10">
                            <div className="w-5 h-5 rounded-full bg-violet-600 text-white flex items-center justify-center text-[10px] font-bold border border-violet-400">
                              ✓
                            </div>
                            <span className="text-[10px] font-bold text-slate-300 mt-1.5">Processing</span>
                          </div>

                          {/* Step 2: Shipped */}
                          <div className="flex flex-col items-center relative z-10">
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${
                              ord.status === 'Shipped' || ord.status === 'Delivered'
                                ? 'bg-violet-600 text-white border-violet-400'
                                : 'bg-slate-900 text-slate-500 border-slate-800'
                            }`}>
                              {ord.status === 'Shipped' || ord.status === 'Delivered' ? '✓' : '2'}
                            </div>
                            <span className={`text-[10px] font-bold mt-1.5 ${ord.status === 'Shipped' || ord.status === 'Delivered' ? 'text-slate-300' : 'text-slate-600'}`}>
                              Shipped
                            </span>
                          </div>

                          {/* Step 3: Delivered */}
                          <div className="flex flex-col items-center relative z-10">
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${
                              ord.status === 'Delivered'
                                ? 'bg-emerald-600 text-white border-emerald-400'
                                : 'bg-slate-900 text-slate-500 border-slate-800'
                            }`}>
                              {ord.status === 'Delivered' ? '✓' : '3'}
                            </div>
                            <span className={`text-[10px] font-bold mt-1.5 ${ord.status === 'Delivered' ? 'text-emerald-400 font-extrabold' : 'text-slate-600'}`}>
                              Delivered
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-20 text-center space-y-4">
                <Truck className="w-12 h-12 text-slate-700 mx-auto animate-bounce" />
                <p className="text-slate-400 text-sm max-w-xs mx-auto">You have no recorded purchases yet. Create transactions in Cart using Indian Rupee billing.</p>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="px-4 py-2 rounded-xl bg-violet-600/30 border border-violet-500/30 text-violet-300 text-xs font-bold"
                >
                  Shop Now
                </button>
              </div>
            )}
          </div>
        )}

        {/* ======================= SUPPORT CHAT TAB ======================= */}
        {activeTab === 'support' && !isCheckout && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-black font-display text-white mb-2 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-violet-400" /> Interactive Helpdesk
            </h2>
            <p className="text-slate-400 text-sm mb-6">Ask queries regarding orders, coupons, payments, or seller credentials. Chat with custom automated responses.</p>

            <div className="rounded-3xl bg-white/5 border border-white/10 overflow-hidden backdrop-blur-xl h-[450px] flex flex-col justify-between shadow-2xl">
              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[380px]">
                {supportMessages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-md rounded-2xl p-3 text-left ${
                        isUser
                          ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-tr-none'
                          : 'bg-slate-900 border border-white/15 text-slate-300 rounded-tl-none'
                      }`}>
                        <p className="text-xs leading-relaxed">{msg.message}</p>
                        <span className="text-[9px] text-slate-400 font-mono block text-right mt-1.5">{msg.timestamp}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendSupportMessage} className="p-3 bg-slate-950/80 border-t border-white/10 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type 'track order', 'promo code', or other help queries..."
                  className="flex-1 bg-slate-900 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2.5 px-3 text-white text-xs outline-none"
                />
                <button
                  type="submit"
                  className="p-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ======================= ACCOUNT SETTINGS ======================= */}
        {activeTab === 'account' && !isCheckout && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-black font-display text-white mb-2 flex items-center gap-2">
              <User className="w-6 h-6 text-violet-400" /> Account Profile Settings
            </h2>
            <p className="text-slate-400 text-sm mb-6">View your personalized buyer avatar and update your saved shipping parameters.</p>

            <div className="rounded-3xl bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-xl text-left space-y-6">
              <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                <img src={savedUser.avatar} alt="avatar" className="w-16 h-16 rounded-full border-2 border-violet-500/40 bg-slate-900" />
                <div>
                  <h3 className="font-extrabold text-lg text-white">{savedUser.name}</h3>
                  <p className="text-xs font-mono text-slate-400">{savedUser.email}</p>
                  <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-violet-500/15 border border-violet-500/30 text-violet-300">
                    Verified Customer
                  </span>
                </div>
              </div>

              {/* Profile details form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Full Name</label>
                  <input
                    type="text"
                    value={savedUser.name}
                    onChange={(e) => setSavedUser({ ...savedUser, name: e.target.value })}
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Phone</label>
                  <input
                    type="text"
                    value={savedUser.phone || ''}
                    onChange={(e) => setSavedUser({ ...savedUser, phone: e.target.value })}
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                  />
                </div>

                <div className="sm:col-span-2 pt-2 border-t border-white/5 my-2">
                  <h4 className="font-bold text-sm text-slate-200 mb-2">Default Shipment Delivery Address</h4>
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Address Line</label>
                  <input
                    type="text"
                    value={shippingAddress.addressLine}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, addressLine: e.target.value })}
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">City</label>
                  <input
                    type="text"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Postal Code</label>
                  <input
                    type="text"
                    value={shippingAddress.postalCode}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  alert('Address parameters updated successfully!');
                  setNotifications(prev => [
                    { id: `not_a_${Date.now()}`, title: 'Profile Updated', message: 'Your shipping metadata has been synchronized in client memory.', date: 'Just now', read: false, type: 'system' },
                    ...prev
                  ]);
                }}
                className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-bold text-white transition-colors"
              >
                Save Settings
              </button>
            </div>
          </div>
        )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* ======================= PRODUCT DETAIL QUICK-VIEW MODAL ======================= */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-4xl max-h-[90vh] rounded-3xl bg-slate-900 border border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row relative text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-slate-950/70 text-slate-400 hover:text-white border border-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Product Visual */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-slate-950">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                {selectedProduct.featured && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-violet-600/80 backdrop-blur-md text-[10px] font-bold text-white tracking-widest rounded-md uppercase border border-violet-400/20">
                    Premium Range
                  </span>
                )}
              </div>

              {/* Product Info Panel */}
              <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto max-h-[80vh] md:max-h-none flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-wider text-violet-400">{selectedProduct.category}</span>
                  <h3 className="text-2xl font-black font-display text-white mt-1 leading-tight">{selectedProduct.name}</h3>

                  <div className="flex items-center gap-3 mt-2 pb-4 border-b border-white/5">
                    <div className="flex items-center gap-0.5 text-amber-400 text-sm">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <span className="font-bold">{selectedProduct.rating}</span>
                      <span className="text-slate-500">({selectedProduct.reviewCount} customer reviews)</span>
                    </div>
                    {selectedProduct.stock > 0 ? (
                      <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        In Stock ({selectedProduct.stock})
                      </span>
                    ) : (
                      <span className="text-xs text-rose-400 font-semibold bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                        Out of Stock
                      </span>
                    )}
                  </div>

                  {/* Specifications and details */}
                  <div className="py-4 space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Description</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{selectedProduct.description}</p>
                    </div>

                    {selectedProduct.specs && (
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Core Specifications</h4>
                        <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-950/40 p-3 rounded-xl border border-white/5">
                          {Object.entries(selectedProduct.specs).map(([label, val]) => (
                            <div key={label} className="border-b border-white/5 pb-1">
                              <span className="text-slate-500 text-[10px] uppercase block">{label}</span>
                              <span className="text-slate-300 font-semibold">{val}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Reviews & submission form */}
                  <div className="border-t border-white/5 pt-4 mt-2 space-y-4">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Product Reviews</h4>

                    {/* Submit Review */}
                    <div className="space-y-2 bg-slate-950/60 p-3 rounded-2xl border border-white/5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-300">Submit Your Rating:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((stars) => (
                            <button
                              key={stars}
                              type="button"
                              onClick={() => setNewReviewRating(stars)}
                              className="text-amber-400 hover:scale-110"
                            >
                              <Star className={`w-4 h-4 ${newReviewRating >= stars ? 'fill-amber-400' : 'text-slate-600'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newReviewComment}
                          onChange={(e) => setNewReviewComment(e.target.value)}
                          placeholder="Your review comment..."
                          className="flex-1 bg-slate-900 border border-slate-800 focus:border-violet-500/50 rounded-xl py-1.5 px-3 text-white text-xs outline-none"
                        />
                        <button
                          onClick={() => handleSubmitReview(selectedProduct.id)}
                          className="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-bold text-white transition-colors"
                        >
                          Send
                        </button>
                      </div>
                    </div>

                    {/* List of Reviews */}
                    <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                      {allReviews.filter((r) => r.productId === selectedProduct.id).length > 0 ? (
                        allReviews
                          .filter((r) => r.productId === selectedProduct.id)
                          .map((r) => (
                            <div key={r.id} className="p-2.5 rounded-xl bg-slate-950/45 border border-white/5 space-y-1">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-xs text-white">{r.userName}</span>
                                <div className="flex items-center gap-0.5 text-amber-400 text-[10px]">
                                  <Star className="w-3 h-3 fill-amber-400" />
                                  <span>{r.userRating}</span>
                                </div>
                              </div>
                              <p className="text-[11px] text-slate-300 italic">"{r.comment}"</p>
                              {r.reply && (
                                <div className="p-1.5 rounded-lg bg-violet-950/20 border-l-2 border-violet-500 text-[10px] text-violet-300 font-medium ml-2">
                                  <span className="font-bold">Seller reply:</span> {r.reply}
                                </div>
                              )}
                            </div>
                          ))
                      ) : (
                        <p className="text-[11px] text-slate-500 italic">Be the first to submit a custom product review!</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between gap-4">
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 font-mono">CURATED PRICE</span>
                    <div className="text-xl font-mono font-black text-white">₹{selectedProduct.price.toLocaleString('en-IN')}</div>
                  </div>
                  <button
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    disabled={selectedProduct.stock === 0}
                    className="flex-1 py-3 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold tracking-wide transition-all shadow-lg flex items-center justify-center gap-1.5"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add To Shopping Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Feedback Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-slate-900/90 border border-violet-500/30 backdrop-blur-xl shadow-2xl flex items-center gap-3 max-w-sm"
          >
            <div className={`p-2 rounded-xl ${toast.type === 'cart' ? 'bg-violet-500/15 border border-violet-500/30 text-violet-400' : 'bg-rose-500/15 border border-rose-500/30 text-rose-400'}`}>
              {toast.type === 'cart' ? <ShoppingCart className="w-5 h-5" /> : <Heart className="w-5 h-5 fill-current" />}
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-white">
                {toast.type === 'cart' ? 'Added to Cart' : 'Wishlist Update'}
              </div>
              <div className="text-[11px] text-slate-300 font-medium leading-tight mt-0.5">{toast.message}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
