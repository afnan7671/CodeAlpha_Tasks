import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus, Edit2, Trash2, Check, ArrowUpRight, DollarSign, Package, Star,
  MessageSquare, Tag, PlusCircle, LayoutDashboard, FileText, CheckCircle,
  RefreshCw, LogOut, Clipboard, Settings, Sliders, ToggleLeft, ToggleRight, X
} from 'lucide-react';
import { Product, Order, Coupon, User as UserType, Review } from '../types';
import { INITIAL_COUPONS } from '../mockData';

interface SellerDashboardProps {
  user: UserType;
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
  orders: Order[];
  onUpdateOrders: (orders: Order[]) => void;
  onLogout: () => void;
}

export default function SellerDashboard({
  user,
  products,
  onUpdateProducts,
  orders,
  onUpdateOrders,
  onLogout
}: SellerDashboardProps) {
  // Navigation
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'reviews' | 'coupons'>('dashboard');

  // Coupons state (locally managed from INITIAL_COUPONS for simulation)
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState<'percentage' | 'fixed'>('percentage');
  const [newCouponValue, setNewCouponValue] = useState(10);
  const [newCouponMin, setNewCouponMin] = useState<number>(0);

  // Product management modals/forms
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Add Product Form fields
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodPrice, setProdPrice] = useState<number>(1999);
  const [prodCategory, setProdCategory] = useState('Electronics');
  const [prodImage, setProdImage] = useState('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80');
  const [prodStock, setProdStock] = useState<number>(10);
  const [prodSpecs, setProdSpecs] = useState<{ key: string; value: string }[]>([
    { key: 'Brand', value: 'Apex' }
  ]);
  const [specKeyInput, setSpecKeyInput] = useState('');
  const [specValInput, setSpecValInput] = useState('');

  // Review Replies state
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Drag and drop simulator
  const [isDragging, setIsDragging] = useState(false);

  // METRICS CALCULATIONS
  const stats = useMemo(() => {
    const totalSales = orders.reduce((sum, o) => o.status === 'Delivered' || o.status === 'Shipped' ? sum + o.total : sum, 0);
    const totalOrders = orders.length;
    const avgRating = products.length > 0
      ? (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1)
      : '0.0';
    const lowStockCount = products.filter(p => p.stock <= 5).length;

    return { totalSales, totalOrders, avgRating, lowStockCount };
  }, [orders, products]);

  // Handle adding specs
  const handleAddSpec = () => {
    if (!specKeyInput.trim() || !specValInput.trim()) return;
    setProdSpecs([...prodSpecs, { key: specKeyInput.trim(), value: specValInput.trim() }]);
    setSpecKeyInput('');
    setSpecValInput('');
  };

  const handleRemoveSpec = (index: number) => {
    setProdSpecs(prodSpecs.filter((_, i) => i !== index));
  };

  // Drag and drop image simulation
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Use a premium mock image on drop
    const randomProductPhotos = [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'
    ];
    const pickedImg = randomProductPhotos[Math.floor(Math.random() * randomProductPhotos.length)];
    setProdImage(pickedImg);
  };

  // Submit Add Product
  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim() || !prodDesc.trim()) return;

    // Convert specs array to object
    const specsObj: { [key: string]: string } = {};
    prodSpecs.forEach(s => {
      specsObj[s.key] = s.value;
    });

    const newProd: Product = {
      id: `prod_${Date.now()}`,
      name: prodName,
      description: prodDesc,
      price: Number(prodPrice),
      category: prodCategory,
      image: prodImage,
      rating: 5.0,
      reviewCount: 0,
      stock: Number(prodStock),
      sellerId: user.id,
      specs: specsObj
    };

    onUpdateProducts([newProd, ...products]);

    // Reset Form
    setProdName('');
    setProdDesc('');
    setProdPrice(1999);
    setProdStock(10);
    setProdSpecs([{ key: 'Brand', value: 'Apex' }]);
    setIsAddingProduct(false);
  };

  // Start Editing Product
  const startEditProduct = (p: Product) => {
    setEditingProduct(p);
    // Transform specs object to key-value array
    const specsArr = p.specs
      ? Object.entries(p.specs).map(([key, value]) => ({ key, value }))
      : [];
    setProdSpecs(specsArr);
  };

  // Save Edit Product
  const handleSaveEditProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const specsObj: { [key: string]: string } = {};
    prodSpecs.forEach(s => {
      specsObj[s.key] = s.value;
    });

    const updated = products.map(p => {
      if (p.id === editingProduct.id) {
        return {
          ...editingProduct,
          specs: specsObj
        };
      }
      return p;
    });

    onUpdateProducts(updated);
    setEditingProduct(null);
  };

  // Delete Product
  const handleDeleteProduct = (productId: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      onUpdateProducts(products.filter(p => p.id !== productId));
    }
  };

  // Update Order Status
  const handleUpdateOrderStatus = (orderId: string, nextStatus: 'Pending' | 'Shipped' | 'Delivered') => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: nextStatus };
      }
      return o;
    });
    onUpdateOrders(updated);
  };

  // Create Coupon
  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim() || newCouponValue <= 0) return;

    const newCoup: Coupon = {
      id: `coup_${Date.now()}`,
      code: newCouponCode.trim().toUpperCase(),
      discountType: newCouponType,
      discountValue: Number(newCouponValue),
      minPurchase: newCouponMin > 0 ? Number(newCouponMin) : undefined,
      isActive: true
    };

    setCoupons([newCoup, ...coupons]);
    setNewCouponCode('');
    setNewCouponMin(0);
  };

  // Delete Coupon
  const handleDeleteCoupon = (id: string) => {
    setCoupons(coupons.filter(c => c.id !== id));
  };

  // Toggle Coupon Active Status
  const toggleCouponStatus = (id: string) => {
    setCoupons(coupons.map(c => {
      if (c.id === id) {
        return { ...c, isActive: !c.isActive };
      }
      return c;
    }));
  };

  // Simulated static monthly sales data for SVG Chart projection
  const salesHistory = [
    { month: 'Jan', sales: 120000 },
    { month: 'Feb', sales: 150000 },
    { month: 'Mar', sales: 220000 },
    { month: 'Apr', sales: 180000 },
    { month: 'May', sales: 290000 },
    { month: 'Jun', sales: 340000 },
    { month: 'Jul', sales: 410000 }
  ];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 relative overflow-x-hidden font-sans pb-12">
      {/* Amber/Violet Neon background glows */}
      <div className="absolute top-10 left-10 w-80 h-80 rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-amber-500/5 blur-[150px] pointer-events-none" />

      {/* --- SELLER MAIN HEADER --- */}
      <header className="sticky top-0 z-40 bg-[#090d16]/80 border-b border-white/5 backdrop-blur-xl px-4 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-fuchsia-600/20 border border-fuchsia-500/30 text-fuchsia-400">
            <Sliders className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold font-display tracking-tight text-white flex items-center gap-1.5">
              Shop<span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-amber-400">Ease</span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-fuchsia-500/15 border border-fuchsia-500/20 text-fuchsia-300 font-bold">Seller Admin</span>
            </h1>
          </div>
        </div>

        {/* Desktop Tabs */}
        <nav className="hidden md:flex items-center gap-1 p-1 bg-white/5 rounded-xl border border-white/5">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-fuchsia-600/30 text-fuchsia-300 border border-fuchsia-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Overview Panel
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'products' ? 'bg-fuchsia-600/30 text-fuchsia-300 border border-fuchsia-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            My Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'orders' ? 'bg-fuchsia-600/30 text-fuchsia-300 border border-fuchsia-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Inbound Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('coupons')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'coupons' ? 'bg-fuchsia-600/30 text-fuchsia-300 border border-fuchsia-500/30' : 'text-slate-400 hover:text-slate-200'}`}
          >
            Coupon Manager
          </button>
        </nav>

        {/* Merchant avatar & Logout */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <img src={user.avatar} alt="merchant avatar" className="w-8 h-8 rounded-full border border-fuchsia-500/30 bg-slate-900" />
            <div className="hidden lg:block text-left">
              <div className="text-xs font-bold text-slate-200">{user.name}</div>
              <div className="text-[10px] text-fuchsia-400 font-mono">Merchant Admin</div>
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

      {/* Mobile nav rail */}
      <div className="flex md:hidden bg-slate-900/60 border-b border-white/5 py-2 px-3 overflow-x-auto gap-2 scrollbar-none">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'dashboard' ? 'bg-fuchsia-600/30 text-fuchsia-300 border border-fuchsia-500/20' : 'text-slate-400'}`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'products' ? 'bg-fuchsia-600/30 text-fuchsia-300 border border-fuchsia-500/20' : 'text-slate-400'}`}
        >
          Products ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'orders' ? 'bg-fuchsia-600/30 text-fuchsia-300 border border-fuchsia-500/20' : 'text-slate-400'}`}
        >
          Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('coupons')}
          className={`flex-shrink-0 px-3 py-1 text-xs font-semibold rounded-lg ${activeTab === 'coupons' ? 'bg-fuchsia-600/30 text-fuchsia-300 border border-fuchsia-500/20' : 'text-slate-400'}`}
        >
          Coupons ({coupons.length})
        </button>
      </div>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 mt-6">

        {/* ======================= OVERVIEW PANEL ======================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stat tiles */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md text-left">
                <div className="flex justify-between items-start text-slate-400">
                  <span className="text-[10px] uppercase font-mono tracking-wider">Gross Sales</span>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-xl md:text-2xl font-black font-mono text-white mt-2">
                  ₹{stats.totalSales.toLocaleString('en-IN')}
                </div>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1 font-mono">
                  <ArrowUpRight className="w-3 h-3" /> +12.4% vs last week
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md text-left">
                <div className="flex justify-between items-start text-slate-400">
                  <span className="text-[10px] uppercase font-mono tracking-wider">Total Inflow</span>
                  <Package className="w-4 h-4 text-fuchsia-400" />
                </div>
                <div className="text-xl md:text-2xl font-black font-mono text-white mt-2">
                  {stats.totalOrders} Orders
                </div>
                <span className="text-[10px] text-slate-400 block mt-1 font-mono">
                  100% Client satisfaction
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md text-left">
                <div className="flex justify-between items-start text-slate-400">
                  <span className="text-[10px] uppercase font-mono tracking-wider">Average Rating</span>
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                </div>
                <div className="text-xl md:text-2xl font-black font-mono text-white mt-2">
                  {stats.avgRating} / 5.0
                </div>
                <span className="text-[10px] text-amber-300 block mt-1 font-mono">
                  Based on current reviews
                </span>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md text-left">
                <div className="flex justify-between items-start text-slate-400">
                  <span className="text-[10px] uppercase font-mono tracking-wider">Low Stock Warning</span>
                  <Sliders className="w-4 h-4 text-rose-400" />
                </div>
                <div className="text-xl md:text-2xl font-black font-mono text-rose-300 mt-2">
                  {stats.lowStockCount} Products
                </div>
                <span className="text-[10px] text-rose-400 block mt-1 font-mono">
                  Needs urgent re-stock
                </span>
              </div>
            </div>

            {/* Live stats chart projection */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Sales Projection Chart */}
              <div className="lg:col-span-2 p-5 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-md space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="font-bold text-sm text-slate-200">Merchant Sales Velocity Projection (Jul 2026)</h3>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20">Live</span>
                </div>

                {/* SVG Line Graph */}
                <div className="h-64 w-full flex items-end justify-between px-2 pt-6">
                  {salesHistory.map((h, i) => {
                    const pct = (h.sales / 500000) * 100;
                    return (
                      <div key={h.month} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                        <div className="w-full px-2 relative flex flex-col justify-end h-full">
                          {/* Value Tag on hover */}
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 border border-white/10 text-[9px] font-mono px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-white">
                            ₹{(h.sales / 1000).toFixed(0)}k
                          </div>
                          {/* Animated Glass Bar */}
                          <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-fuchsia-600/30 to-amber-500/40 border-t border-x border-fuchsia-500/30 hover:to-fuchsia-400 transition-all cursor-pointer"
                            style={{ height: `${pct}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">{h.month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Side panel quick actions */}
              <div className="p-5 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-md space-y-4 text-left">
                <h3 className="font-bold text-sm text-white">Portal Rapid Actions</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Add high-fashion materials or electronics to trigger Indian Rupee sales cycles instantly.</p>

                <div className="space-y-2.5">
                  <button
                    onClick={() => {
                      setIsAddingProduct(true);
                      setEditingProduct(null);
                    }}
                    className="w-full py-2.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-xs font-bold text-white transition-all flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Add Premium Product
                  </button>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-300 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Clipboard className="w-4 h-4 text-amber-400" /> Dispatch Inbound Orders
                  </button>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <div className="text-[10px] uppercase font-mono text-slate-500">ShopEase Merchant Support</div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">Merchant payout scheduled every Friday. Verified bank account IFSC: UTIB0001092.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================= PRODUCTS MANAGEMENT ======================= */}
        {activeTab === 'products' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="text-left">
                <h2 className="text-2xl font-black font-display text-white">Store Inventory</h2>
                <p className="text-slate-400 text-sm">Add custom, beautiful products with customized specifications, prices, and stock levels.</p>
              </div>
              <button
                onClick={() => {
                  setIsAddingProduct(true);
                  setEditingProduct(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-bold flex items-center gap-1.5 self-start"
              >
                <Plus className="w-4 h-4" /> Add New Product
              </button>
            </div>

            {/* Inventory table/grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 p-4 backdrop-blur-md text-left flex flex-col justify-between"
                >
                  <div className="flex gap-4">
                    <img src={p.image} alt={p.name} className="w-20 h-20 object-cover rounded-xl border border-white/10 bg-slate-950 flex-shrink-0" />
                    <div className="space-y-1 flex-1 min-w-0">
                      <span className="text-[9px] font-mono text-fuchsia-300 bg-fuchsia-500/10 border border-fuchsia-500/20 px-1.5 py-0.5 rounded">
                        {p.category}
                      </span>
                      <h3 className="font-bold text-sm text-slate-100 truncate mt-1">{p.name}</h3>
                      <div className="text-white font-mono font-black text-sm">₹{p.price.toLocaleString('en-IN')}</div>
                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-[10px] text-slate-400">Stock:</span>
                        <span className={`text-[11px] font-mono font-bold ${p.stock <= 5 ? 'text-rose-400' : 'text-slate-200'}`}>
                          {p.stock} units
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4 border-t border-white/5 pt-3">
                    <button
                      onClick={() => startEditProduct(p)}
                      className="flex-1 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-300 transition-colors flex items-center justify-center gap-1"
                    >
                      <Edit2 className="w-3 h-3" /> Edit Product
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-300 transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================= INBOUND ORDERS MANAGEMENT ======================= */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="text-2xl font-black font-display text-white mb-2 text-left">Customer Purchase Inflows</h2>
            <p className="text-slate-400 text-sm mb-6 text-left">Update purchase fulfillment stages from Pending to Shipped or Delivered to simulate live buyer tracking.</p>

            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="p-5 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md text-left space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-white/5 pb-2.5 gap-2">
                      <div>
                        <div className="text-xs font-mono text-fuchsia-300">ORDER REFRENCENCE: #{o.id}</div>
                        <div className="text-[11px] text-slate-400">Buyer: <span className="text-white font-bold">{o.customerName}</span> | Date: {o.date}</div>
                      </div>

                      {/* Fulfillment Stage Controller */}
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-slate-400">FULFILLMENT STAGE:</span>
                        <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, 'Pending')}
                            className={`px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase ${o.status === 'Pending' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/20' : 'text-slate-500'}`}
                          >
                            Pending
                          </button>
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, 'Shipped')}
                            className={`px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase ${o.status === 'Shipped' ? 'bg-violet-600/30 text-violet-300 border border-violet-500/20' : 'text-slate-500'}`}
                          >
                            Shipped
                          </button>
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, 'Delivered')}
                            className={`px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase ${o.status === 'Delivered' ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/20' : 'text-slate-500'}`}
                          >
                            Delivered
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Cost summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2 space-y-2 max-h-32 overflow-y-auto pr-1">
                        {o.items.map((it) => (
                          <div key={it.product.id} className="flex justify-between items-center text-xs">
                            <span className="text-slate-300 truncate max-w-xs">{it.product.name} (x{it.quantity})</span>
                            <span className="text-slate-400 font-mono">₹{(it.product.price * it.quantity).toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                      </div>

                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-900 text-xs font-mono space-y-1">
                        <div className="flex justify-between text-slate-400">
                          <span>Subtotal:</span>
                          <span>₹{o.subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        {o.discount > 0 && (
                          <div className="flex justify-between text-emerald-400">
                            <span>Coupon discount:</span>
                            <span>- ₹{o.discount.toLocaleString('en-IN')}</span>
                          </div>
                        )}
                        <div className="h-px bg-slate-800 my-1" />
                        <div className="flex justify-between text-white font-extrabold text-sm">
                          <span>Receivable:</span>
                          <span className="text-fuchsia-300">₹{o.total.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center space-y-4">
                <Clipboard className="w-12 h-12 text-slate-700 mx-auto" />
                <p className="text-slate-400 text-sm max-w-xs mx-auto">No client purchases have been placed yet. Switch to Customer portal to simulate purchasing.</p>
              </div>
            )}
          </div>
        )}

        {/* ======================= COUPONS MANAGEMENT ======================= */}
        {activeTab === 'coupons' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
            {/* Create Coupon form */}
            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-md h-fit space-y-4">
              <h3 className="font-bold text-base text-white">Create New Coupon Promo</h3>
              <form onSubmit={handleCreateCoupon} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Promo Code</label>
                  <input
                    type="text"
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value)}
                    placeholder="e.g. MONSOON30"
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none uppercase font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Discount Type</label>
                    <select
                      value={newCouponType}
                      onChange={(e) => setNewCouponType(e.target.value as any)}
                      className="w-full bg-slate-950/40 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Flat (₹)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Value</label>
                    <input
                      type="number"
                      value={newCouponValue}
                      onChange={(e) => setNewCouponValue(Number(e.target.value))}
                      className="w-full bg-slate-950/40 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Min Purchase (Optional)</label>
                  <input
                    type="number"
                    value={newCouponMin}
                    onChange={(e) => setNewCouponMin(Number(e.target.value))}
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-xs font-bold text-white transition-all shadow-md"
                >
                  Create & Activate Promo
                </button>
              </form>
            </div>

            {/* List of active Coupons */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-bold text-base text-white">Active Store Coupons</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {coupons.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md flex justify-between items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-sm text-fuchsia-300 uppercase">{c.code}</span>
                        <span className={`px-2 py-0.2 rounded text-[8px] font-bold uppercase ${c.isActive ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-slate-800 text-slate-500 border border-white/5'}`}>
                          {c.isActive ? 'Active' : 'Paused'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        {c.discountType === 'percentage' ? `${c.discountValue}%` : `₹${c.discountValue}`} Off {c.minPurchase ? `on orders over ₹${c.minPurchase}` : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      {/* Toggle active status */}
                      <button
                        onClick={() => toggleCouponStatus(c.id)}
                        className="text-slate-400 hover:text-white transition-colors"
                        title={c.isActive ? 'Pause coupon' : 'Activate coupon'}
                      >
                        {c.isActive ? <ToggleRight className="w-5 h-5 text-fuchsia-400" /> : <ToggleLeft className="w-5 h-5 text-slate-600" />}
                      </button>
                      {/* Delete */}
                      <button
                        onClick={() => handleDeleteCoupon(c.id)}
                        className="p-1.5 rounded bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ======================= ADD / EDIT PRODUCT MODAL ======================= */}
      <AnimatePresence>
        {(isAddingProduct || editingProduct) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-2xl max-h-[90vh] rounded-3xl bg-[#090d16] border border-white/10 overflow-hidden shadow-2xl flex flex-col justify-between text-left"
            >
              <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <h3 className="text-xl font-bold text-white">
                    {editingProduct ? 'Edit Store Item' : 'Add Premium Product'}
                  </h3>
                  <button
                    onClick={() => {
                      setIsAddingProduct(false);
                      setEditingProduct(null);
                    }}
                    className="p-2 rounded-lg bg-slate-950 hover:bg-slate-900 border border-white/5 text-slate-400 hover:text-white transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={editingProduct ? handleSaveEditProduct : handleAddProductSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Product Title</label>
                      <input
                        type="text"
                        required
                        value={editingProduct ? editingProduct.name : prodName}
                        onChange={(e) => editingProduct ? setEditingProduct({ ...editingProduct, name: e.target.value }) : setProdName(e.target.value)}
                        placeholder="Aether Pro Headphones"
                        className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Product Category</label>
                      <select
                        value={editingProduct ? editingProduct.category : prodCategory}
                        onChange={(e) => editingProduct ? setEditingProduct({ ...editingProduct, category: e.target.value }) : setProdCategory(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-2.5 px-3 text-white text-xs outline-none"
                      >
                        <option value="Electronics">Electronics</option>
                        <option value="Fashion">Fashion</option>
                        <option value="Home & Living">Home & Living</option>
                        <option value="Accessories">Accessories</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Price (Indian Rupees ₹)</label>
                      <input
                        type="number"
                        required
                        value={editingProduct ? editingProduct.price : prodPrice}
                        onChange={(e) => editingProduct ? setEditingProduct({ ...editingProduct, price: Number(e.target.value) }) : setProdPrice(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Stock Quantity</label>
                      <input
                        type="number"
                        required
                        value={editingProduct ? editingProduct.stock : prodStock}
                        onChange={(e) => editingProduct ? setEditingProduct({ ...editingProduct, stock: Number(e.target.value) }) : setProdStock(Number(e.target.value))}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none font-mono"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Description</label>
                      <textarea
                        required
                        rows={3}
                        value={editingProduct ? editingProduct.description : prodDesc}
                        onChange={(e) => editingProduct ? setEditingProduct({ ...editingProduct, description: e.target.value }) : setProdDesc(e.target.value)}
                        placeholder="Detail specs, warranties, design features..."
                        className="w-full bg-slate-950 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-2 px-3 text-white text-xs outline-none resize-none"
                      />
                    </div>

                    {/* Integrated dynamic Specs builder */}
                    <div className="sm:col-span-2 space-y-2">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">Product Core Specs (Metadata)</label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Spec Name (e.g. Battery)"
                          value={specKeyInput}
                          onChange={(e) => setSpecKeyInput(e.target.value)}
                          className="bg-slate-950 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-1.5 px-3 text-white text-xs outline-none"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Spec Value (e.g. 45 hours)"
                            value={specValInput}
                            onChange={(e) => setSpecValInput(e.target.value)}
                            className="flex-1 bg-slate-950 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-1.5 px-3 text-white text-xs outline-none"
                          />
                          <button
                            type="button"
                            onClick={handleAddSpec}
                            className="px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white"
                          >
                            Add
                          </button>
                        </div>
                      </div>

                      {/* Display specs list */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {prodSpecs.map((s, idx) => (
                          <div key={idx} className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950 border border-white/5 text-[10px] font-mono">
                            <span className="text-slate-500 uppercase">{s.key}:</span>
                            <span className="text-slate-300 font-bold">{s.value}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveSpec(idx)}
                              className="text-rose-400 font-bold hover:scale-115 ml-1.5"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Simulating image drag/drop */}
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Product Cover Image</label>
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`border border-dashed rounded-2xl p-4 text-center transition-all cursor-pointer ${
                          isDragging
                            ? 'border-fuchsia-500 bg-fuchsia-500/5'
                            : 'border-slate-800 bg-slate-950 hover:bg-slate-950/40'
                        }`}
                      >
                        <span className="text-xs text-slate-400 block mb-1">Drag & drop dynamic product illustration or image here</span>
                        <span className="text-[10px] text-slate-600 block mb-2">or input a high-quality online URL below</span>

                        <input
                          type="text"
                          value={editingProduct ? editingProduct.image : prodImage}
                          onChange={(e) => editingProduct ? setEditingProduct({ ...editingProduct, image: e.target.value }) : setProdImage(e.target.value)}
                          placeholder="https://images.unsplash.com/photo-..."
                          className="w-full bg-slate-900 border border-slate-800 focus:border-fuchsia-500/50 rounded-xl py-1.5 px-3 text-white text-[10px] outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-amber-600 hover:from-fuchsia-500 hover:to-amber-500 text-white font-bold text-sm tracking-wide transition-all shadow-lg shadow-fuchsia-950/20"
                  >
                    {editingProduct ? 'Save Modifications' : 'Create Store Product'}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
