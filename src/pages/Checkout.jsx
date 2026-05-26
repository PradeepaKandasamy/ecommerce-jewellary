import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lock, ShieldCheck, CreditCard, Sparkles, Check, 
  HelpCircle, Trash2, ArrowRight, Loader2, Award, ClipboardCheck
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const Checkout = () => {
  const { cartItems, cartSubtotal, cartTotal, appliedCoupon, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');

  // Payment states
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRazorpayModalOpen, setIsRazorpayModalOpen] = useState(false);
  const [razorpayStep, setRazorpayStep] = useState('method');
  const [selectedMethod, setSelectedMethod] = useState('upi');
  
  // Post-purchase order details
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const handlePlaceOrderClick = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    
    // Trigger Razorpay payment gateway simulation
    setIsRazorpayModalOpen(true);
    setRazorpayStep('method');
  };

  const handleRazorpayPayment = async () => {
    setRazorpayStep('processing');
    
    // Simulate Razorpay transaction authorization
    setTimeout(async () => {
      try {
        const orderPayload = {
          user_id: user ? user.id : null,
          total_amount: cartTotal,
          payment_status: 'Paid',
          delivery_status: 'Confirmed',
          shipping_address: {
            name,
            email,
            phone,
            address,
            city,
            zip: zipCode
          }
        };

        // 1. Insert transaction into orders table
        const { data: orderData, error: orderError } = await supabase
          .from('orders')
          .insert(orderPayload)
          .select()
          .single();

        if (orderError) throw orderError;

        const liveOrderId = orderData.id;

        // 2. Insert corresponding items into order_items
        for (const item of cartItems) {
          const itemPayload = {
            order_id: liveOrderId,
            product_id: item.product.id,
            quantity: item.quantity,
            price: item.product.price,
            selected_size: item.selectedSize || 'Standard',
            selected_material: item.selectedMaterial || 'Standard Gold'
          };

          const { error: itemError } = await supabase
            .from('order_items')
            .insert(itemPayload);

          if (itemError) console.error('[Checkout Item Insert Error]:', itemError.message);

          // 3. Decrement stock level in products
          const currentStock = item.product.stock || 10;
          const newStock = Math.max(0, currentStock - item.quantity);
          await supabase
            .from('products')
            .update({ stock: newStock })
            .eq('id', item.product.id);
        }

        setPlacedOrderId(liveOrderId);
        setRazorpayStep('success');
        
        setTimeout(() => {
          setIsRazorpayModalOpen(false);
          clearCart();
          setOrderConfirmed(true);
        }, 1500);

      } catch (err) {
        console.error('[Supabase Place Order Transaction Failed]:', err);
        setRazorpayStep('method');
        setIsRazorpayModalOpen(false);
        alert(`Checkout Transaction Restrained: ${err.message || err}`);
      }
    }, 2000);
  };

  // If order is successfully completed, display luxury order invoice confirmation page:
  if (orderConfirmed) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center pt-28 pb-20 px-6 font-sans text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-container p-8 sm:p-12 max-w-xl mx-auto space-y-6 border-luxury-gold/30 shadow-gold-lg"
        >
          <div className="w-16 h-16 rounded-full border border-luxury-gold bg-luxury-gold/5 flex items-center justify-center mx-auto shadow-gold">
            <Check className="w-8 h-8 text-luxury-gold" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] tracking-[0.25em] uppercase text-luxury-gold font-sans font-semibold">Atelier Confirmation</span>
            <h1 className="text-2xl sm:text-3xl font-serif text-white uppercase font-light">Acquisition Confirmed</h1>
            <p className="text-xs text-gray-500 font-serif">Order ID: <strong className="text-luxury-gold-light">{placedOrderId}</strong></p>
          </div>

          <div className="w-20 h-[1px] bg-luxury-gold mx-auto" />

          <p className="text-xs text-gray-400 font-serif leading-relaxed">
            Thank you for your acquisition. We have registered your shipment inside our Antwerp registers. A luxurious, fully-insured shipment has been dispatched. Resizing, cleaning, and custom appraisal certificates are packed inside your display velvet chest.
          </p>

          <div className="bg-black/40 p-4 rounded text-left space-y-2 border border-luxury-border/10 text-xs font-serif leading-relaxed">
            <p>• <strong>Complimentary Delivery:</strong> Estimated transit inside 3-5 business days.</p>
            <p>• <strong>Boutique Support:</strong> Our team will email your tracking link and standard GIA certificates shortly.</p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center">
            <Link
              to="/shop"
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-black py-2.5 px-6 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all shadow-gold"
            >
              Continue Showroom
            </Link>
            <Link
              to="/"
              className="border border-luxury-border text-gray-300 hover:text-luxury-gold hover:border-luxury-gold py-2.5 px-6 rounded text-xs uppercase tracking-widest font-sans font-medium transition-all"
            >
              Return to Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans text-left">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Step Indicator */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-900 pb-6 gap-4">
          <div className="space-y-1">
            <span className="text-[10px] tracking-[0.3em] uppercase text-luxury-gold font-sans font-semibold">Secure Desk</span>
            <h1 className="text-3xl font-serif text-white uppercase font-light">Atelier <span className="font-semibold text-luxury-gold-light">Checkout</span></h1>
          </div>
          
          <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-sans font-medium text-gray-500">
            <span className="text-luxury-gold font-semibold">1. Shopping Cart</span>
            <span>→</span>
            <span className="text-white font-semibold">2. Order Details & Payment</span>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="glass-container py-20 text-center space-y-4 max-w-lg mx-auto border-luxury-border/15">
            <Trash2 className="w-8 h-8 text-luxury-gold mx-auto opacity-70 animate-pulse-slow" />
            <h2 className="text-xs uppercase tracking-widest text-luxury-gold-light font-sans font-semibold">Bespoke Bag is Empty</h2>
            <p className="text-[11px] text-gray-500 font-serif leading-relaxed">Please return to the Lustra showroom to review and acquire our master crafts.</p>
            <Link to="/shop" className="inline-block bg-luxury-gold text-black py-2.5 px-6 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all">Atelier Showroom</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Acquisition info form */}
            <form onSubmit={handlePlaceOrderClick} className="lg:col-span-7 space-y-6">
              
              {/* Address Form Card */}
              <div className="glass-container p-6 space-y-6">
                <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-sans font-semibold border-b border-gray-900 pb-2 flex items-center">
                  <ClipboardCheck className="w-4 h-4 mr-2 text-luxury-gold" />
                  <span>1. Shipment Vault Address</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 col-span-1 sm:col-span-2">
                    <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">Client Full Name:</label>
                    <input
                      type="text"
                      placeholder="Lady Isabella Montgomery"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">Secure E-Mail Address:</label>
                    <input
                      type="email"
                      placeholder="isabella@montgomery.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">Private Contact Phone:</label>
                    <input
                      type="tel"
                      placeholder="+91 99887 76655"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 col-span-1 sm:col-span-2">
                    <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">Street Address Details:</label>
                    <input
                      type="text"
                      placeholder="Oberoi Towers, Suite 402, Nariman Point"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">City / State Hub:</label>
                    <input
                      type="text"
                      placeholder="Mumbai, Maharashtra"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 col-span-1">
                    <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">ZIP/Postal Code:</label>
                    <input
                      type="text"
                      placeholder="400001"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Secure Trust Info */}
              <div className="bg-luxury-gold/5 border border-luxury-border/20 p-5 rounded-lg flex items-start space-x-3">
                <ShieldCheck className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs font-serif leading-relaxed">
                  <h4 className="font-sans font-semibold text-luxury-gold-light uppercase tracking-wider">Atelier Insured Transit Guarantee</h4>
                  <p className="text-gray-400">
                    Your acquisition travels fully insured under Antwerp custom transport protocols. All shipments require standard direct signature validation upon courier drop-off to preserve secure delivery states.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-black py-4 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all shadow-gold gold-shimmer flex items-center justify-center space-x-2"
              >
                <Lock className="w-4 h-4" />
                <span>Verify & Authorize Payment Gateway</span>
              </button>

            </form>

            {/* Right Column: Order Summary details */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="glass-container p-6 space-y-6 border border-luxury-border/35">
                <h3 className="text-xs uppercase tracking-widest text-white font-sans font-semibold border-b border-gray-900 pb-2">Acquisition Summary</h3>
                
                <div className="max-h-[220px] overflow-y-auto pr-2 space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between space-x-4 border-b border-gray-950 pb-3 last:border-b-0 last:pb-0">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded overflow-hidden border border-luxury-border/20 bg-black/40">
                          <img src={item.product.images?.[0] || item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="text-left text-xs font-sans">
                          <h4 className="font-semibold text-gray-300 uppercase tracking-wider truncate max-w-[150px]">{item.product.name}</h4>
                          <p className="text-[10px] text-gray-500 font-serif italic truncate max-w-[150px]">
                            {item.selectedMaterial || 'Solid Gold'} • Size: {item.selectedSize || 'Std'}
                          </p>
                          <span className="text-[10px] text-luxury-gold">Qty: {item.quantity}</span>
                        </div>
                      </div>

                      <span className="text-xs font-sans text-gray-300 font-medium">${(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="w-full h-[1px] bg-gray-900" />

                {/* Subtotals */}
                <div className="space-y-3 text-xs font-sans">
                  <div className="flex justify-between items-center text-gray-400">
                    <span>Showroom Subtotal:</span>
                    <span>${cartSubtotal.toLocaleString()}</span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between items-center text-green-400">
                      <span>Atelier Coupon ({appliedCoupon.code}):</span>
                      <span>-${(appliedCoupon.type === 'percentage' ? (cartSubtotal * appliedCoupon.discount) / 100 : appliedCoupon.discount).toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-gray-400">
                    <span>Insured Transport:</span>
                    <span className="text-luxury-gold uppercase text-[9px] tracking-widest font-semibold flex items-center"><Award className="w-3.5 h-3.5 mr-1" /> Complimentary</span>
                  </div>

                  <div className="w-full h-[1px] bg-gray-950" />

                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-luxury-gold-light uppercase tracking-wider">Total Investment:</span>
                    <span className="text-luxury-gold">${cartTotal.toLocaleString()}</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}
      </div>

      {/* RAZORPAY INTEGRATION MODAL TRIGGER */}
      <AnimatePresence>
        {isRazorpayModalOpen && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-6 font-sans">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-950 border border-luxury-gold/30 p-6 rounded-lg max-w-sm w-full space-y-6 shadow-2xl relative text-center"
            >
              
              <div className="space-y-2 border-b border-gray-900 pb-4">
                <span className="text-[10px] tracking-[0.3em] text-blue-500 uppercase font-semibold">Razorpay Secure Checkout</span>
                <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-widest">Lustra Haute Boutique</h3>
                <p className="text-xs text-gray-500 font-serif">Secure Gateway Processing • Total: <strong className="text-luxury-gold">${cartTotal.toLocaleString()}</strong></p>
              </div>

              {razorpayStep === 'method' && (
                <div className="space-y-4 text-left">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 block font-semibold">Select Secure Gateway Protocol:</label>
                  
                  <div className="space-y-2 text-xs text-gray-300">
                    <label className="flex items-center space-x-3 p-3 bg-zinc-900 border border-zinc-800 rounded-lg cursor-pointer hover:border-luxury-gold/50 transition-all">
                      <input
                        type="radio"
                        name="paymethod"
                        checked={selectedMethod === 'upi'}
                        onChange={() => setSelectedMethod('upi')}
                        className="text-luxury-gold focus:ring-0"
                      />
                      <span className="font-semibold uppercase tracking-wider text-[11px]">Secure Unified Payments Interface (UPI)</span>
                    </label>

                    <label className="flex items-center space-x-3 p-3 bg-zinc-900 border border-zinc-800 rounded-lg cursor-pointer hover:border-luxury-gold/50 transition-all">
                      <input
                        type="radio"
                        name="paymethod"
                        checked={selectedMethod === 'card'}
                        onChange={() => setSelectedMethod('card')}
                        className="text-luxury-gold focus:ring-0"
                      />
                      <span className="font-semibold uppercase tracking-wider text-[11px]">Elite Visa / MasterCard Premium Line</span>
                    </label>
                  </div>

                  <button
                    onClick={handleRazorpayPayment}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded text-[11px] uppercase tracking-widest transition-all"
                  >
                    Authorize Investment (${cartTotal.toLocaleString()})
                  </button>
                </div>
              )}

              {razorpayStep === 'processing' && (
                <div className="py-10 flex flex-col items-center justify-center space-y-4">
                  <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                  <p className="text-xs text-gray-400 font-serif tracking-widest uppercase animate-pulse">Contacting Bank Vaults...</p>
                </div>
              )}

              {razorpayStep === 'success' && (
                <div className="py-10 flex flex-col items-center justify-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-green-950/30 border border-green-500 flex items-center justify-center text-green-500 shadow-lg shadow-green-500/10">
                    <Check className="w-6 h-6" />
                  </div>
                  <p className="text-xs text-green-400 font-semibold tracking-widest uppercase">Transaction Authorized Successful!</p>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
    </div>
  );
};
