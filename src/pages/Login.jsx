import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ArrowRight, ShieldCheck, Sparkles, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchParams] = useSearchParams();

  const isRedirectFromProfile = searchParams.get('redirect') === 'profile';

  const { login, user } = useAuth();
  const navigate = useNavigate();

  // Role-Based Redirection on Auth state change
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
  }, [user, navigate]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    try {
      const res = await login(email, password);
      if (!res.success) {
        setError(res.message);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-28 pb-20 px-6 relative overflow-hidden font-sans">
      
      {/* Glow Backdrops */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-luxury-gold opacity-10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md glass-container p-8 space-y-6 text-left relative z-10 border border-luxury-border"
      >
        {/* Brand/Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="flex flex-col items-center group">
            <span className="text-2xl font-serif tracking-[0.25em] font-semibold text-luxury-gold-light uppercase transition-all group-hover:text-luxury-gold group-hover:gold-text-glow">
              Lustra
            </span>
            <span className="text-[7px] tracking-[0.4em] text-gray-500 uppercase -mt-0.5 group-hover:text-luxury-gold-light">
              Haute Joaillerie
            </span>
          </Link>
          <h2 className="text-md font-serif font-light text-white uppercase tracking-widest pt-2">Welcome Back</h2>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto" />
        </div>

        {isRedirectFromProfile && !error && (
          <div className="bg-luxury-gold/5 border border-luxury-gold/30 text-luxury-gold-light p-4 rounded text-xs text-center font-serif leading-relaxed space-y-1">
            <div className="font-sans font-semibold uppercase tracking-wider text-[9px] text-luxury-gold">Private Vault Restrained</div>
            <p className="text-gray-400">Please verify your private Lustra salon credentials to open your order logs and customer profiles.</p>
          </div>
        )}

        {error && (
          <div className="bg-red-950/20 border border-red-500/30 text-red-400 p-3 rounded text-xs text-center font-serif leading-relaxed">
            ⚠ {error}
          </div>
        )}

        <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Atelier Email Address:</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
              <input
                type="email"
                placeholder="e.g. client@lustra.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 pl-10 pr-4 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-wider text-gray-400 font-sans block">
              <label>Password Credentials:</label>
              <Link to="/forgot-password" className="hover:text-luxury-gold transition-colors underline font-sans text-[9px] lowercase">forgot?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 pl-10 pr-4 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                required
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-black py-3 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 flex items-center justify-center space-x-1.5 shadow-gold gold-shimmer"
          >
            {isSubmitting ? (
              <span className="flex items-center space-x-2"><Loader2 className="w-3.5 h-3.5 animate-spin" /> <span>Authenticating...</span></span>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Enter Private Salon</span>
              </>
            )}
          </button>
        </form>

        {/* Social Authentication */}
        <div className="space-y-3 pt-4 border-t border-gray-900">
          <div className="text-center text-[9px] uppercase tracking-widest text-gray-500">Or Salon Sign-In with:</div>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => {
                setEmail('client@lustra.com');
                setPassword('password');
              }}
              className="py-2.5 px-4 rounded border border-luxury-border/30 hover:border-luxury-gold hover:bg-white/5 transition-all text-[10px] uppercase tracking-wider font-sans font-medium text-gray-300 flex items-center justify-center space-x-1.5"
            >
              <span>🍎 Apple ID</span>
            </button>
            <button 
              onClick={() => {
                setEmail('admin@lustra.com');
                setPassword('admin');
              }}
              className="py-2.5 px-4 rounded border border-luxury-border/30 hover:border-luxury-gold hover:bg-white/5 transition-all text-[10px] uppercase tracking-wider font-sans font-medium text-gray-300 flex items-center justify-center space-x-1.5"
            >
              <span>🔑 Admin Mock</span>
            </button>
          </div>
        </div>

        {/* Signup Redirect */}
        <div className="text-center pt-2 text-[10px] text-gray-500 font-serif">
          Don't have an Atelier Account? <Link to="/signup" className="text-luxury-gold hover:text-luxury-gold-dark underline">Create Credentials</Link>
        </div>

      </motion.div>
    </div>
  );
};
