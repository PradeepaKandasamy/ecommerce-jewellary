import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Sparkles, X, ShieldCheck } from 'lucide-react';

export const AuthPopupModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleAction = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-6 font-sans">
          
          {/* Glass blur backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md cursor-pointer"
          />

          {/* Luxury Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="relative w-full max-w-md bg-luxury-card border border-luxury-gold/30 rounded-xl shadow-gold-lg p-8 text-center space-y-6 z-10"
          >
            
            {/* Close button */}
            <button 
              onClick={onClose} 
              className="absolute right-4 top-4 text-gray-500 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing Golden Circle Emblem */}
            <div className="w-16 h-16 rounded-full border border-luxury-gold bg-luxury-gold/5 flex items-center justify-center mx-auto shadow-gold animate-pulse-slow">
              <Sparkles className="w-6 h-6 text-luxury-gold" />
            </div>

            <div className="space-y-2">
              <span className="text-[9px] tracking-[0.3em] uppercase text-luxury-gold font-sans font-semibold">Exquisite Showroom Access</span>
              <h3 className="text-xl font-serif text-white uppercase font-light tracking-wider">
                Unlock The Private Atelier
              </h3>
              <p className="text-xs text-gray-400 font-serif leading-relaxed max-w-sm mx-auto">
                Sign in or register your private credentials to explore certified diamond rings, bespoke links, and enjoy complimentary insured worldwide dispatch.
              </p>
            </div>

            <div className="w-16 h-[1px] bg-luxury-gold mx-auto" />

            <div className="flex flex-col space-y-3 pt-2">
              <button
                onClick={() => handleAction('/login')}
                className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-black py-3 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 shadow-gold gold-shimmer flex items-center justify-center space-x-1.5"
              >
                <Lock className="w-4 h-4" />
                <span>Sign In Credentials</span>
              </button>
              
              <button
                onClick={() => handleAction('/signup')}
                className="w-full border border-luxury-border/60 hover:border-luxury-gold text-white hover:text-luxury-gold py-3 rounded text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 bg-black/35"
              >
                Register Private Salon
              </button>
            </div>

            <div className="pt-2 flex items-center justify-center space-x-1.5 text-[9px] uppercase tracking-widest text-gray-500 font-sans">
              <ShieldCheck className="w-3.5 h-3.5 text-luxury-gold" />
              <span>GIA Certified Security Registry</span>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
