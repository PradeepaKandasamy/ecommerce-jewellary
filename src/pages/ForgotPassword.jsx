import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Sparkles, ArrowLeft, Send } from 'lucide-react';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSent(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-28 pb-20 px-6 relative overflow-hidden font-sans">
      
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-luxury-gold opacity-10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md glass-container p-8 space-y-6 text-left relative z-10 border border-luxury-border"
      >
        {/* Brand */}
        <div className="text-center space-y-2">
          <Link to="/" className="flex flex-col items-center group">
            <span className="text-2xl font-serif tracking-[0.25em] font-semibold text-luxury-gold-light uppercase transition-all group-hover:text-luxury-gold group-hover:gold-text-glow">
              Lustra
            </span>
          </Link>
          <h2 className="text-md font-serif font-light text-white uppercase tracking-widest pt-2">Recover Credentials</h2>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto" />
        </div>

        {sent ? (
          <div className="bg-luxury-gold/5 border border-luxury-gold/25 p-6 rounded text-center space-y-4">
            <Sparkles className="w-8 h-8 text-luxury-gold mx-auto animate-pulse" />
            <h3 className="text-xs font-sans font-semibold uppercase tracking-wider text-luxury-gold-light">Appraisal Link Dispatched</h3>
            <p className="text-xs text-gray-400 font-serif leading-relaxed">
              We have dispatched custom recovery instructions to your email records. Please verify your secure inbox shortly.
            </p>
            <Link 
              to="/login"
              className="inline-flex items-center space-x-1.5 text-xs text-luxury-gold hover:text-luxury-gold-light underline uppercase tracking-widest font-sans font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Login</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <p className="text-xs text-gray-500 font-serif leading-relaxed">
              Enter your registered atelier email below. We will send you private instructions to securely update your credential passcodes.
            </p>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Atelier Email Address:</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  placeholder="e.g. lady@sterling.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 pl-10 pr-4 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-black py-3 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 flex items-center justify-center space-x-1.5 shadow-gold gold-shimmer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Dispatch Recovery link</span>
            </button>

            <Link 
              to="/login"
              className="w-full text-center border border-luxury-border hover:border-luxury-gold text-gray-300 hover:text-luxury-gold py-2.5 rounded text-xs uppercase tracking-widest font-sans transition-all duration-300 flex items-center justify-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Salon</span>
            </Link>
          </form>
        )}

      </motion.div>
    </div>
  );
};
