import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Trash2, Plus, Minus, ArrowRight, 
  Tag, ShieldCheck, HelpCircle, X, Sparkles, Check
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Cart = () => {
  const { 
    cartItems, cartSubtotal, cartTotal, updateQuantity, 
    removeFromCart, appliedCoupon, applyCoupon, removeCoupon 
  } = useCart();
  
  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState(null);

  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      const res = applyCoupon(couponInput.trim());
      setCouponMessage({ success: res.success, text: res.message });
      setCouponInput('');
    }
  };

  const handleRemoveCouponClick = () => {
    removeCoupon();
    setCouponMessage(null);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Editorial title */}
        <div className="text-center space-y-3">
          <span className="text-[10px] tracking-[0.3em] uppercase text-luxury-gold font-sans font-semibold font-bold">Your Selection</span>
          <h1 className="text-3xl sm:text-5xl font-serif font-light text-luxury-gold-light uppercase">
            Atelier <span className="font-semibold text-white">Shopping Bag</span>
          </h1>
          <div className="w-16 h-[1px] bg-luxury-gold mx-auto mt-2" />
        </div>

        {cartItems.length === 0 ? (
          <div className="glass-container py-24 px-6 text-center space-y-5 max-w-xl mx-auto border border-luxury-border/20">
            <ShoppingBag className="w-10 h-10 text-luxury-gold mx-auto opacity-70 animate-pulse-slow" />
            <h3 className="text-lg font-serif tracking-wider text-luxury-gold-light uppercase">Your bag is empty</h3>
            <p className="text-xs text-gray-500 font-serif max-w-sm mx-auto leading-relaxed">
              Explore the Lustra showroom to add spectacular solitaire rings, pearl drops, and diamond cuffs to your collection.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-luxury-gold hover:bg-luxury-gold-dark text-black py-2.5 px-8 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all shadow-gold"
            >
              Explore Showroom
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Items List */}
            <div className="lg:col-span-8 space-y-6">
              <div className="glass-container p-6 space-y-6">
                <AnimatePresence mode="popLayout">
                  {cartItems.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.3 }}
                      className={`flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 pb-6 ${
                        idx !== cartItems.length - 1 ? 'border-b border-gray-900' : ''
                      }`}
                    >
                      {/* Image */}
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-24 h-24 object-cover border border-luxury-border rounded-lg"
                      />

                      {/* Detail details */}
                      <div className="flex-1 min-w-0 text-left">
                        <h3 className="text-sm font-sans font-semibold tracking-wider text-luxury-gold-light uppercase truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-gray-500 font-serif tracking-wide truncate mb-1">
                          {item.product.tagline}
                        </p>
                        
                        {/* Selected configs */}
                        {(item.selectedSize || item.selectedMaterial) && (
                          <div className="flex space-x-2.5 text-[10px] text-gray-400 font-sans tracking-wide">
                            {item.selectedSize && <span>Size: <strong className="text-luxury-gold-light">{item.selectedSize}</strong></span>}
                            {item.selectedSize && item.selectedMaterial && <span>•</span>}
                            {item.selectedMaterial && <span>Metal: <strong className="text-luxury-gold-light">{item.selectedMaterial}</strong></span>}
                          </div>
                        )}
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center border border-luxury-border rounded h-8 px-2 space-x-3 bg-black/20">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="text-gray-400 hover:text-luxury-gold p-0.5"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs text-gray-200 font-sans w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="text-gray-400 hover:text-luxury-gold p-0.5"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Item Total Price */}
                      <div className="text-right sm:w-28">
                        <span className="text-sm font-sans font-semibold text-luxury-gold">
                          ${(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-red-400 p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Secure Trust indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div className="glass-container p-4 flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-luxury-gold mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase font-semibold text-white tracking-widest">Insured Packaging</h4>
                    <p className="text-[10px] text-gray-500 font-serif leading-relaxed"> Complimentary high-fashion velvet chests packed securely inside anonymous transport boxes.</p>
                  </div>
                </div>
                <div className="glass-container p-4 flex items-start space-x-3">
                  <Sparkles className="w-5 h-5 text-luxury-gold mt-0.5 flex-shrink-0" />
                  <div className="space-y-1">
                    <h4 className="text-[10px] uppercase font-semibold text-white tracking-widest">Atelier Certificate</h4>
                    <p className="text-[10px] text-gray-500 font-serif leading-relaxed">Each diamond includes laboratory grading credentials alongside signed metal hallmark declarations.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <div className="glass-container p-6 space-y-6 bg-black/20">
                <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-luxury-gold-light border-b border-gray-900 pb-3">
                  Atelier Summary
                </h3>

                <div className="space-y-4 text-xs font-sans">
                  <div className="flex justify-between items-center text-gray-400">
                    <span>Jewel Subtotal</span>
                    <span className="text-gray-200">${cartSubtotal.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-gray-400">
                    <span>Atelier Box & Polish</span>
                    <span className="text-green-500 font-serif italic uppercase tracking-wider text-[10px]">Complimentary</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-gray-400">
                    <span>Insured Worldwide Delivery</span>
                    <span className="text-green-500 font-serif italic uppercase tracking-wider text-[10px]">Complimentary</span>
                  </div>

                  {/* Coupon Applied info */}
                  {appliedCoupon && (
                    <div className="flex justify-between items-center text-luxury-gold bg-luxury-gold/5 p-2.5 rounded border border-luxury-border">
                      <div className="flex items-center space-x-1">
                        <Check className="w-3.5 h-3.5 text-green-500" />
                        <span className="font-semibold text-[10px] uppercase tracking-wider">Applied: {appliedCoupon.code}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px]">
                          -{appliedCoupon.type === 'percentage' ? appliedCoupon.discount + '%' : '$' + appliedCoupon.discount}
                        </span>
                        <button onClick={handleRemoveCouponClick} className="text-red-400 hover:text-red-300">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <div className="border-t border-gray-950 pt-4 flex justify-between items-center font-serif text-sm">
                    <span className="text-luxury-gold-light uppercase tracking-wider">Total Investment</span>
                    <span className="text-lg text-luxury-gold font-semibold">${cartTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Coupon Code submission */}
                <form onSubmit={handleApplyCoupon} className="space-y-2 pt-2">
                  <label className="text-[9px] uppercase tracking-widest text-gray-400 font-sans block">Enter Discount Coupon:</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. LUSTRA10"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 pl-3 pr-10 text-xs tracking-widest outline-none text-gray-200 transition-all font-sans"
                    />
                    <button type="submit" className="absolute right-3 top-2.5 text-luxury-gold hover:text-luxury-gold-dark transition-colors">
                      <Tag className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {couponMessage && (
                    <p className={`text-[10px] font-serif ${couponMessage.success ? 'text-green-500' : 'text-red-400'}`}>
                      {couponMessage.text}
                    </p>
                  )}
                  <p className="text-[9px] text-gray-600 font-serif leading-relaxed">
                    Try <strong>LUSTRA10</strong> (10% off) or <strong>ROYALTY</strong> ($500 flat saving) coupons.
                  </p>
                </form>

                {/* Secure Checkout Button */}
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-black py-3.5 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 shadow-gold gold-shimmer flex items-center justify-center space-x-2"
                >
                  <span>Secure Atelier Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
