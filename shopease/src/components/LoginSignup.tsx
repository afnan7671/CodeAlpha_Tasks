import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Sparkles, User, ShieldCheck, Mail, Lock, ArrowRight, Phone, Eye, EyeOff } from 'lucide-react';
import { PRESET_USERS } from '../mockData';
import { User as UserType } from '../types';

interface LoginSignupProps {
  onLogin: (user: UserType) => void;
}

export default function LoginSignup({ onLogin }: LoginSignupProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<'customer' | 'seller'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [shopName, setShopName] = useState('');
  const [gstin, setGstin] = useState('');
  const [payoutInfo, setPayoutInfo] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handlePresetLogin = async (selectedRole: 'customer' | 'seller') => {
    setError('');
    const presetEmail = selectedRole === 'customer' ? 'aarav@shopease.in' : 'vikram@shopease.in';
    const presetPassword = 'password';

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: presetEmail, password: presetPassword })
      });
      const data = await res.json();
      if (res.ok && data.user) {
        onLogin(data.user);
      } else {
        setError(data.error || 'Failed to authenticate preset user.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection to backend failed.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      if (!email || !password) {
        setError('Please enter both email and password.');
        return;
      }

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (res.ok && data.user) {
          onLogin(data.user);
        } else {
          setError(data.error || 'Invalid credentials.');
        }
      } catch (err) {
        console.error(err);
        setError('Database connection error.');
      }
    } else {
      if (!name || !email || !password) {
        setError('Please fill in all required fields.');
        return;
      }
      if (role === 'seller' && (!shopName || !gstin || !payoutInfo)) {
        setError('Please fill in all seller registration fields (Shop Name, GSTIN, Payout Details).');
        return;
      }

      try {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            password,
            role,
            phone,
            shopName: role === 'seller' ? shopName : undefined,
            gstin: role === 'seller' ? gstin : undefined,
            payoutInfo: role === 'seller' ? payoutInfo : undefined
          })
        });
        const data = await res.json();
        if (res.ok && data.user) {
          onLogin(data.user);
        } else {
          setError(data.error || 'Registration failed.');
        }
      } catch (err) {
        console.error(err);
        setError('Database connection error.');
      }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 font-sans p-4">
      {/* Dynamic Ambient Glowing Blobs */}
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-[120px] pointer-events-none animate-pulse duration-5000" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none animate-pulse duration-7000" />

      <div className="w-full max-w-lg relative z-10" id="login-container">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-sm mb-4 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-violet-400 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Elevated E-Commerce Experience</span>
          </motion.div>

          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl font-extrabold tracking-tight font-display text-white mb-2"
          >
            Shop<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Ease</span>
          </motion.h1>
          <motion.p
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-sm max-w-xs mx-auto"
          >
            Sleek glassmorphic interface, dual-role workflow, customized for premium trade.
          </motion.p>
        </div>

        {/* Preset Login Row */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 gap-3 mb-6"
        >
          <button
            id="preset-customer-btn"
            type="button"
            onClick={() => handlePresetLogin('customer')}
            className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-white/5 hover:bg-violet-500/20 border border-white/10 hover:border-violet-500/40 text-white transition-all duration-300 group shadow-lg backdrop-blur-md"
          >
            <div className="p-2 rounded-xl bg-violet-500/20 text-violet-300 group-hover:scale-110 transition-transform">
              <User className="w-5 h-5" />
            </div>
            <div className="text-center">
              <div className="font-semibold text-xs text-slate-300">Test Portal</div>
              <div className="font-bold text-sm text-violet-300 group-hover:text-white transition-colors">Customer Mode</div>
            </div>
          </button>

          <button
            id="preset-seller-btn"
            type="button"
            onClick={() => handlePresetLogin('seller')}
            className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-white/5 hover:bg-fuchsia-500/20 border border-white/10 hover:border-fuchsia-500/40 text-white transition-all duration-300 group shadow-lg backdrop-blur-md"
          >
            <div className="p-2 rounded-xl bg-fuchsia-500/20 text-fuchsia-300 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-center">
              <div className="font-semibold text-xs text-slate-300">Merchant Portal</div>
              <div className="font-bold text-sm text-fuchsia-300 group-hover:text-white transition-colors">Seller Mode</div>
            </div>
          </button>
        </motion.div>

        {/* Separator */}
        <div className="flex items-center gap-3 my-5 px-4 text-slate-600 text-xs font-mono">
          <div className="h-px flex-1 bg-slate-800" />
          <span>OR SIGN IN MANUALLY</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        {/* Glass Card Form */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-3xl bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-xl shadow-2xl"
        >
          {/* Custom Form Header */}
          <div className="flex border-b border-slate-800 pb-4 mb-6">
            <button
              type="button"
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`flex-1 text-center font-semibold pb-2 border-b-2 transition-colors ${
                isLogin ? 'border-violet-500 text-violet-300 font-bold' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`flex-1 text-center font-semibold pb-2 border-b-2 transition-colors ${
                !isLogin ? 'border-violet-500 text-violet-300 font-bold' : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-rose-300 bg-rose-500/10 border border-rose-500/20 rounded-xl" id="auth-error">
                {error}
              </div>
            )}

            {/* Role Switcher (ONLY for Custom accounts / Register) */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">Select Account Role</label>
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <button
                  type="button"
                  onClick={() => setRole('customer')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    role === 'customer'
                      ? 'bg-violet-600/30 border border-violet-500/30 text-violet-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Customer (Buyer)
                </button>
                <button
                  type="button"
                  onClick={() => setRole('seller')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    role === 'seller'
                      ? 'bg-fuchsia-600/30 border border-fuchsia-500/30 text-fuchsia-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Seller (Merchant)
                </button>
              </div>
            </div>

            {/* Full Name (Sign Up only) */}
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">Full Name</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Vikram Dev"
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 rounded-xl py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder-slate-600"
                  />
                </div>
              </div>
            )}

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.in"
                  className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 rounded-xl py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder-slate-600"
                />
              </div>
            </div>

            {/* Phone (Sign Up only) */}
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">Phone Number (Optional)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 rounded-xl py-2.5 pl-10 pr-4 text-white text-sm outline-none transition-all placeholder-slate-600"
                  />
                </div>
              </div>
            )}

            {/* Seller Info (Sign Up only) */}
            {!isLogin && role === 'seller' && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">Shop Name</label>
                  <input
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="E.g. Zenith Tech Hub"
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 rounded-xl py-2.5 px-4 text-white text-sm outline-none transition-all placeholder-slate-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">GSTIN</label>
                  <input
                    type="text"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    placeholder="15-digit GSTIN (e.g. 07AAAAA1111A1Z1)"
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 rounded-xl py-2.5 px-4 text-white text-sm outline-none transition-all placeholder-slate-600 uppercase font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">Bank / Payout Info</label>
                  <input
                    type="text"
                    value={payoutInfo}
                    onChange={(e) => setPayoutInfo(e.target.value)}
                    placeholder="Bank Name, A/C No, IFSC"
                    className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 rounded-xl py-2.5 px-4 text-white text-sm outline-none transition-all placeholder-slate-600"
                  />
                </div>
              </>
            )}

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block">Password</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950/40 border border-slate-800 focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30 rounded-xl py-2.5 pl-10 pr-10 text-white text-sm outline-none transition-all placeholder-slate-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Action Button */}
            <button
              type="submit"
              className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-lg shadow-violet-950/50 flex items-center justify-center gap-2 group hover:scale-[1.01]"
            >
              <span>{isLogin ? 'Sign In to Portal' : 'Create Account'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
