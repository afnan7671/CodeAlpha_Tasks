import React, { useState } from 'react';
import { User } from '../types';

interface AuthViewProps {
  onLogin: (user: User) => void;
  setView: (view: string) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onLogin, setView }) => {
  const [isLoginTab, setIsLoginTab] = useState<boolean>(true);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Google popup state
  const [googlePopupOpen, setGooglePopupOpen] = useState<boolean>(false);
  const [googleStep, setGoogleStep] = useState<number>(1);
  const [googleEmailInput, setGoogleEmailInput] = useState<string>('');
  const [googlePassInput, setGooglePassInput] = useState<string>('');

  // Password strength calculator
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: 'None', color: 'bg-white/10' };
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score <= 1) return { score, label: 'Weak', color: 'bg-red-500' };
    if (score <= 3) return { score, label: 'Fair', color: 'bg-orange-500' };
    if (score === 4) return { score, label: 'Good', color: 'bg-yellow-500' };
    return { score, label: 'Strong', color: 'bg-green-500' };
  };

  const strength = getPasswordStrength(password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please fill in all standard credentials.');
      return;
    }

    if (!isLoginTab && !name) {
      setError('Please enter your workspace name.');
      return;
    }

    // Standard simulation log-in
    const userProfile: User = {
      email,
      name: isLoginTab ? email.split('@')[0].toUpperCase() : name,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      points: 120,
      ordersCount: 0,
      token: `se-token-${Math.random().toString(36).substr(2, 9)}`
    };

    onLogin(userProfile);
    setView('home');
  };

  // Google interactive signup popup simulation
  const handleGoogleSignupTrigger = () => {
    setGoogleStep(1);
    setGoogleEmailInput('');
    setGooglePassInput('');
    setGooglePopupOpen(true);
  };

  const handleGoogleSelectAccount = (selectedEmail: string, selectedName: string) => {
    setGoogleStep(3); // Go to loading transition
    setTimeout(() => {
      const userProfile: User = {
        email: selectedEmail,
        name: selectedName,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
        points: 250, // bonus points for Google registration!
        ordersCount: 1,
        token: `google-auth-${Math.random().toString(36).substr(2, 9)}`
      };
      onLogin(userProfile);
      setGooglePopupOpen(false);
      setView('home');
    }, 2000);
  };

  return (
    <div id="auth-view-container" className="max-w-md mx-auto px-4 py-12 relative">
      
      {/* GOOGLE SIGN IN MODAL WINDOW SIMULATION */}
      {googlePopupOpen && (
        <div id="google-auth-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <div className="bg-white text-gray-800 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl border border-gray-100 flex flex-col justify-between p-6 space-y-6">
            
            {/* Header with Google Logo */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.48 3.77v3.13h4.01c2.34-2.16 3.68-5.32 3.68-8.75z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-4.01-3.13c-1.12.75-2.55 1.19-3.95 1.19-3.05 0-5.64-2.06-6.56-4.83H1.27v3.23C3.25 21.57 7.39 24 12 24z" />
                  <path fill="#FBBC05" d="M5.44 14.32a7.18 7.18 0 0 1 0-4.64V6.45H1.27a12 12 0 0 0 0 11.1l4.17-3.23z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.96 1.19 15.24 0 12 0 7.39 0 3.25 2.43 1.27 6.45l4.17 3.23c.92-2.77 3.51-4.83 6.56-4.83z" />
                </svg>
                <span className="font-sans font-semibold text-sm text-gray-700">Sign in with Google</span>
              </div>
              <button 
                onClick={() => setGooglePopupOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
              >
                <span className="material-symbols-outlined text-sm font-bold">close</span>
              </button>
            </div>

            {/* Step 1: Select account */}
            {googleStep === 1 && (
              <div className="space-y-4 animate-fade-in">
                <div className="text-center">
                  <h3 className="font-sans font-bold text-base text-gray-900">Choose an Account</h3>
                  <p className="text-xs text-gray-500 mt-1">to register securely with your ShopEase setup</p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => handleGoogleSelectAccount('alex.mercer@gmail.com', 'Alex Mercer')}
                    className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 hover:border-gray-200 transition-all text-left group"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80" 
                      alt="Alex Profile" 
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-sans font-semibold text-xs text-gray-900 group-hover:text-blue-600 transition-colors">Alex Mercer</h4>
                      <p className="text-[10px] text-gray-400 font-mono">alex.mercer@gmail.com</p>
                    </div>
                  </button>

                  <button
                    onClick={() => handleGoogleSelectAccount('jane.doe@gmail.com', 'Jane Doe')}
                    className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 hover:border-gray-200 transition-all text-left group"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" 
                      alt="Jane Profile" 
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-sans font-semibold text-xs text-gray-900 group-hover:text-blue-600 transition-colors">Jane Doe</h4>
                      <p className="text-[10px] text-gray-400 font-mono">jane.doe@gmail.com</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setGoogleStep(2)}
                    className="w-full text-center py-2.5 rounded-xl border border-dashed border-gray-200 hover:bg-gray-50 text-xs font-semibold text-gray-500 transition-all"
                  >
                    + Use Another Account
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Custom credentials input */}
            {googleStep === 2 && (
              <div className="space-y-4 animate-fade-in">
                <div className="text-center">
                  <h3 className="font-sans font-bold text-base text-gray-900">Sign in to Google</h3>
                  <p className="text-xs text-gray-500 mt-1">Using any testing credential format</p>
                </div>

                <div className="space-y-3 font-sans">
                  <input 
                    type="email" 
                    placeholder="Email or phone number" 
                    value={googleEmailInput}
                    onChange={(e) => setGoogleEmailInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 focus:border-blue-500 rounded-lg text-xs outline-none text-gray-900"
                  />
                  <input 
                    type="password" 
                    placeholder="Enter account password" 
                    value={googlePassInput}
                    onChange={(e) => setGooglePassInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-gray-300 focus:border-blue-500 rounded-lg text-xs outline-none text-gray-900"
                  />
                  <button
                    onClick={() => googleEmailInput && handleGoogleSelectAccount(googleEmailInput, googleEmailInput.split('@')[0])}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-xs transition-colors"
                  >
                    Proceed with Google Login
                  </button>
                  <button
                    onClick={() => setGoogleStep(1)}
                    className="w-full text-center text-xs font-semibold text-gray-400 hover:text-gray-600 mt-1.5"
                  >
                    &larr; Back to account profiles
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Processing Google profile */}
            {googleStep === 3 && (
              <div className="text-center py-6 space-y-4 animate-fade-in">
                <div className="relative w-12 h-12 mx-auto">
                  <div className="absolute inset-0 rounded-full border-2 border-blue-100" />
                  <div className="absolute inset-0 rounded-full border-t-2 border-blue-600 animate-spin" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-gray-900">Synchronizing credentials</h3>
                  <p className="text-xs text-gray-400 mt-1 font-mono">Fulfilling Google authorization tokens...</p>
                </div>
              </div>
            )}

            {/* Trust disclaimer */}
            <p className="text-center text-[10px] text-gray-400 font-sans leading-normal pt-2 border-t border-gray-100">
              By logging in, Google shares your public profile picture and verified email address with ShopEase.
            </p>

          </div>
        </div>
      )}

      {/* PRIMARY LOGIN/REGISTER PANEL */}
      <div className="rounded-3xl glass-panel p-6 md:p-8 border border-white/5 space-y-6 relative bg-gradient-to-tr from-white/[0.01] to-[#d0bcff]/[0.03]">
        
        {/* Swapper */}
        <div id="auth-panel-tabs" className="flex bg-white/5 rounded-full p-1 border border-white/5">
          <button
            id="auth-tab-login"
            onClick={() => { setIsLoginTab(true); setError(null); }}
            className={`flex-1 text-center py-2.5 rounded-full text-xs font-display font-bold transition-all ${isLoginTab ? 'bg-primary text-on-primary-container shadow-md font-extrabold' : 'text-on-surface-variant hover:text-white'}`}
          >
            Sign In Studio
          </button>
          <button
            id="auth-tab-register"
            onClick={() => { setIsLoginTab(false); setError(null); }}
            className={`flex-1 text-center py-2.5 rounded-full text-xs font-display font-bold transition-all ${!isLoginTab ? 'bg-primary text-on-primary-container shadow-md font-extrabold' : 'text-on-surface-variant hover:text-white'}`}
          >
            Create Credentials
          </button>
        </div>

        {/* Intro */}
        <div className="text-center">
          <h1 className="font-display font-extrabold text-2xl text-white tracking-tight">
            {isLoginTab ? 'Welcome Back' : 'Join the Studio'}
          </h1>
          <p className="text-xs text-on-surface-variant/60 mt-1 max-w-[280px] mx-auto leading-normal">
            {isLoginTab ? 'Frictionless entry to monitor active setups and points accruals.' : 'Register to design and configure customized mechanical layouts.'}
          </p>
        </div>

        {/* Main form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {error && <p className="text-xs text-red-400 font-mono text-center p-2 rounded-lg bg-red-400/10 border border-red-400/20">{error}</p>}

          {!isLoginTab && (
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Full Name</label>
              <input 
                id="auth-input-name"
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Email Address</label>
            <input 
              id="auth-input-email"
              type="email"
              placeholder="jane@studio.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest block">Account Password</label>
            <input 
              id="auth-input-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-on-surface-variant/30 outline-none focus:border-primary/40 transition-colors"
            />

            {/* Live strength meter */}
            {!isLoginTab && password && (
              <div className="pt-2 space-y-1.5 animate-fade-in">
                <div className="flex items-center justify-between text-[9px] font-mono">
                  <span className="text-on-surface-variant/40">Complexity Threshold:</span>
                  <span className="text-white font-bold">{strength.label}</span>
                </div>
                <div className="flex gap-1">
                  <div className={`h-1.2 rounded-full flex-1 transition-all duration-300 ${strength.score >= 1 ? strength.color : 'bg-white/5'}`} />
                  <div className={`h-1.2 rounded-full flex-1 transition-all duration-300 ${strength.score >= 3 ? strength.color : 'bg-white/5'}`} />
                  <div className={`h-1.2 rounded-full flex-1 transition-all duration-300 ${strength.score >= 4 ? strength.color : 'bg-white/5'}`} />
                  <div className={`h-1.2 rounded-full flex-1 transition-all duration-300 ${strength.score >= 5 ? strength.color : 'bg-white/5'}`} />
                </div>
              </div>
            )}
          </div>

          <button
            id="auth-submit-btn"
            type="submit"
            className="w-full bg-primary hover:bg-[#a078ff] text-on-primary-container py-3 rounded-xl font-display text-xs font-bold transition-all shadow-lg glow-hover hover:scale-[1.01]"
          >
            {isLoginTab ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Separator */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-white/5"></div>
          <span className="flex-shrink mx-4 text-[9px] font-mono text-on-surface-variant/30 uppercase tracking-widest">Or authenticate via</span>
          <div className="flex-grow border-t border-white/5"></div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            id="auth-google-signup-btn"
            onClick={handleGoogleSignupTrigger}
            className="flex items-center justify-center gap-2 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-xl py-2.5 transition-all cursor-pointer text-xs font-medium text-white"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#ffffff" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.48 3.77v3.13h4.01c2.34-2.16 3.68-5.32 3.68-8.75z" />
              <path fill="#ffffff" d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-4.01-3.13c-1.12.75-2.55 1.19-3.95 1.19-3.05 0-5.64-2.06-6.56-4.83H1.27v3.23C3.25 21.57 7.39 24 12 24z" />
              <path fill="#ffffff" d="M5.44 14.32a7.18 7.18 0 0 1 0-4.64V6.45H1.27a12 12 0 0 0 0 11.1l4.17-3.23z" />
              <path fill="#ffffff" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.96 1.19 15.24 0 12 0 7.39 0 3.25 2.43 1.27 6.45l4.17 3.23c.92-2.77 3.51-4.83 6.56-4.83z" />
            </svg>
            <span>Google SignUp</span>
          </button>

          <button
            id="auth-apple-btn"
            onClick={() => alert('Apple authentication is preconfigured for production environments!')}
            className="flex items-center justify-center gap-2 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-xl py-2.5 transition-all cursor-pointer text-xs font-medium text-white"
          >
            <span className="material-symbols-outlined text-base">brand_awareness</span>
            <span>Apple ID</span>
          </button>
        </div>

        <p className="text-center text-[10px] text-on-surface-variant/40 leading-normal max-w-[280px] mx-auto">
          We protect your privacy. Read our verified <span className="underline cursor-pointer hover:text-white">Workspace terms of security</span>.
        </p>

      </div>

    </div>
  );
};
