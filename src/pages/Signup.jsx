import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, ShieldCheck, Sparkles, Loader2, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Success state for email confirmation instruction modal
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      // 1. Trigger Supabase auth + users table signup
      const signupRes = await signup(name, email, password);
      
      if (signupRes.success) {
        // 2. Set success state to show luxury verification prompt
        setShowSuccessModal(true);
        
        // 3. Automatically redirect user to login page after 3 seconds
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } else {
        setError(signupRes.message);
      }
    } catch (err) {
      setError('Failed to create account.');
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
        {/* Brand */}
        <div className="text-center space-y-2">
          <Link to="/" className="flex flex-col items-center group">
            <span className="text-2xl font-serif tracking-[0.25em] font-semibold text-luxury-gold-light uppercase transition-all group-hover:text-luxury-gold group-hover:gold-text-glow">
              Lustra
            </span>
            <span className="text-[7px] tracking-[0.4em] text-gray-500 uppercase -mt-0.5 group-hover:text-luxury-gold-light">
              Haute Joaillerie
            </span>
          </Link>
          <h2 className="text-md font-serif font-light text-white uppercase tracking-widest pt-2">Register Credentials</h2>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto" />
        </div>

        {error && (
          <div className="bg-red-950/20 border border-red-500/30 text-red-400 p-3 rounded text-xs text-center font-serif leading-relaxed">
            ⚠ {error}
          </div>
        )}

        <form onSubmit={handleSignupSubmit} className="space-y-4 text-xs">
          
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Signature Name:</label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="e.g. Countess Sterling"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 pl-10 pr-4 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                required
              />
            </div>
          </div>

          {/* Email */}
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

          {/* Passwords */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Password:</label>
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

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Confirm:</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 pl-10 pr-4 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                  required
                />
              </div>
            </div>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-black py-3 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 flex items-center justify-center space-x-1.5 shadow-gold gold-shimmer"
          >
            {isSubmitting ? (
              <span className="flex items-center space-x-2"><Loader2 className="w-3.5 h-3.5 animate-spin" /> <span>Registering Account...</span></span>
            ) : (
              <>
                <span>Create Atelier Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Redirect */}
        <div className="text-center pt-2 text-[10px] text-gray-500 font-serif">
          Already registered? <Link to="/login" className="text-luxury-gold hover:text-luxury-gold-dark underline">Sign In Here</Link>
        </div>

      </motion.div>

      {/* LUXURY REGISTRATION SUCCESS MODAL */}
    {/* LUXURY REGISTRATION SUCCESS MODAL */}
<AnimatePresence>
  {showSuccessModal && (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-6 font-sans">
      
      {/* Background Blur */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Success Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-md bg-luxury-card border border-luxury-gold rounded-xl shadow-gold-lg p-8 text-center space-y-6 z-10"
      >

        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full border border-luxury-gold bg-luxury-gold/5 flex items-center justify-center mx-auto shadow-gold animate-pulse-slow">
          <Check className="w-6 h-6 text-luxury-gold stroke-[2.5]" />
        </div>

        {/* Text */}
        <div className="space-y-3">
          <span className="text-[9px] tracking-[0.25em] uppercase text-luxury-gold font-sans font-semibold">
            Registration Successful
          </span>

          <h3 className="text-xl font-serif text-white uppercase font-light tracking-wide">
            Welcome To Lustra ✨
          </h3>

          <p className="text-xs text-gray-400 font-serif leading-relaxed max-w-sm mx-auto">
            Your atelier account has been created successfully.
            You can now access the private Lustra salons.
          </p>
        </div>

        <div className="w-16 h-[1px] bg-luxury-gold mx-auto" />

        {/* Redirect Loader */}
        <div className="flex flex-col items-center justify-center space-y-2 text-[10px] text-gray-500 font-sans">
          <div className="flex items-center space-x-1.5">
            <Loader2 className="w-3.5 h-3.5 text-luxury-gold animate-spin" />
            <span>Redirecting to login...</span>
          </div>
        </div>

      </motion.div>
    </div>
  )}
</AnimatePresence>
      
    </div>
  );
};
