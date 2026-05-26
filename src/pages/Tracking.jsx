import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Compass, ShieldCheck, MapPin, Sparkles, Check, 
  HelpCircle, ChevronRight, Clock, AlertTriangle, ArrowLeft, Loader2, Phone
} from 'lucide-react';
import { supabase } from '../lib/supabase';

export const Tracking = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLiveTracking = async () => {
      try {
        setLoading(true);
        // 1. Fetch order
        const { data: orderData, error: orderErr } = await supabase
          .from('orders')
          .select('*')
          .eq('id', orderId)
          .maybeSingle();

        if (orderErr) throw orderErr;

        if (orderData) {
          // 2. Fetch order items and products for the order
          const { data: itemsData } = await supabase.from('order_items').select('*').eq('order_id', orderId);
          const { data: prodsData } = await supabase.from('products').select('*');

          const resolvedItems = (itemsData || []).map(item => {
            const productMatch = (prodsData || []).find(p => p.id === item.product_id);
            return {
              ...item,
              product: productMatch ? {
                ...productMatch,
                images: Array.isArray(productMatch.images) ? productMatch.images : (productMatch.image ? [productMatch.image] : [])
              } : {
                name: 'Haute Jewelry Piece',
                price: item.price,
                images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800']
              }
            };
          });

          setOrder({
            ...orderData,
            status: orderData.delivery_status,
            shippingAddress: orderData.shipping_address,
            items: resolvedItems
          });
        }
      } catch (err) {
        console.error('[Supabase Tracking Load Failed]:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLiveTracking();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center pt-28 text-center space-y-4">
        <Loader2 className="w-8 h-8 text-luxury-gold animate-spin" />
        <p className="text-xs text-gray-500 font-serif tracking-[0.2em] uppercase">Checking satellite shipping ledger vaults...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center pt-28 text-center space-y-4">
        <h2 className="text-xl font-serif text-luxury-gold-light uppercase tracking-wider">Tracker Not Found</h2>
        <p className="text-xs text-gray-500 font-serif max-w-sm">This specific acquisition tracking reference does not exist in our registries.</p>
        <Link to="/profile" className="bg-luxury-gold text-black py-2 px-6 rounded text-xs uppercase tracking-widest font-sans font-semibold">
          Return to Profile
        </Link>
      </div>
    );
  }

  // Delivery phases
  const phases = [
    { label: "Order Confirmed", desc: "Aquired & registered at Antwerp hub" },
    { label: "Packed", desc: "Sealed inside luxury velvet cases" },
    { label: "Shipped", desc: "Dispatched under courier insurance" },
    { label: "Out for Delivery", desc: "Approaching private vault destination" },
    { label: "Delivered", desc: "Signature appraisal completed" }
  ];

  const getStatusIndex = (status) => {
    if (status === 'Confirmed') return 0;
    if (status === 'Packed') return 1;
    if (status === 'Shipped') return 2;
    if (status === 'Out for Delivery') return 3;
    if (status === 'Delivered') return 4;
    return -1; // Canceled
  };

  const currentIndex = getStatusIndex(order.status);
  const percentMap = [0, 25, 50, 75, 100];
  const progressPercent = currentIndex >= 0 ? percentMap[currentIndex] : 0;

  // Estimated delivery details
  const estimatedDate = "3 to 5 business days from acquisition";

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans text-left">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Back Link */}
        <Link to="/profile" className="inline-flex items-center space-x-1.5 text-xs text-gray-400 hover:text-luxury-gold uppercase tracking-widest font-sans font-medium transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Profile</span>
        </Link>

        {/* Title */}
        <div className="text-center space-y-3">
          <span className="text-[10px] tracking-[0.3em] uppercase text-luxury-gold font-sans font-semibold">Transit Dashboard</span>
          <h1 className="text-3xl font-serif font-light text-luxury-gold-light uppercase">
            Acquisition <span className="font-semibold text-white">Tracking</span>
          </h1>
          <div className="w-16 h-[1px] bg-luxury-gold mx-auto mt-2" />
        </div>

        {order.status === 'Canceled' ? (
          <div className="glass-container p-8 text-center space-y-4 border-red-500/25">
            <AlertTriangle className="w-8 h-8 text-red-400 mx-auto animate-pulse" />
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-red-400">Acquisition Canceled</h3>
            <p className="text-xs text-gray-400 font-serif leading-relaxed max-w-sm mx-auto">
              This order has been requested for cancelation and registered. Funds have been securely returned to the original Razorpay payment channel.
            </p>
          </div>
        ) : (
          <>
            {/* 1. TIMELINE PROGRESS BOARD */}
            <div className="glass-container p-6 sm:p-8 space-y-8 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-900 pb-4 gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-widest text-gray-500">Order Reference</span>
                  <h4 className="text-xs font-semibold text-white tracking-wide">{order.id}</h4>
                </div>
                <div className="space-y-1 sm:text-right">
                  <span className="text-[9px] uppercase tracking-widest text-gray-500">Estimated Delivery</span>
                  <h4 className="text-xs font-semibold text-luxury-gold-light tracking-wide">{estimatedDate}</h4>
                </div>
              </div>

              {/* Animated Progress bar */}
              <div className="relative pt-4">
                <div className="w-full h-[3px] bg-gray-900 rounded overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-luxury-gold relative"
                  />
                </div>

                {/* Dots overlay */}
                <div className="flex justify-between items-center -mt-[9px]">
                  {phases.map((ph, idx) => {
                    const isCompleted = idx <= currentIndex;
                    const isActive = idx === currentIndex;
                    return (
                      <div key={ph.label} className="flex flex-col items-center relative">
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isActive ? 'bg-luxury-gold border-luxury-gold scale-125 shadow-gold' :
                          isCompleted ? 'bg-luxury-gold border-luxury-gold' :
                          'bg-luxury-card border-gray-800'
                        }`}>
                          {isCompleted && <Check className="w-2 h-2 text-black stroke-[3]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Labels grid */}
                <div className="grid grid-cols-5 gap-2 pt-6 text-center">
                  {phases.map((ph, idx) => {
                    const isCompleted = idx <= currentIndex;
                    const isActive = idx === currentIndex;
                    return (
                      <div key={ph.label} className="space-y-1 flex flex-col items-center">
                        <span className={`text-[9px] uppercase tracking-wider font-sans font-semibold ${
                          isActive ? 'text-luxury-gold font-bold scale-105' :
                          isCompleted ? 'text-gray-300' :
                          'text-gray-600'
                        }`}>
                          {ph.label}
                        </span>
                        <p className="text-[7.5px] text-gray-500 font-serif max-w-[80px] leading-tight hidden md:block">
                          {ph.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2. ORDER DETAILS REVIEW */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              
              {/* Product list */}
              <div className="glass-container p-6 space-y-6">
                <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-sans font-semibold border-b border-gray-900 pb-2">
                  Acquired Jewelry Summary
                </h3>
                
                <div className="space-y-4">
                  {order.items?.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4 border-b border-gray-950 pb-3 last:border-b-0 last:pb-0">
                      <img
                        src={item.product?.images?.[0] || item.product?.image}
                        alt={item.product?.name}
                        className="w-14 h-14 rounded object-cover border border-luxury-border/20"
                      />
                      <div className="flex-1 min-w-0 text-xs">
                        <h4 className="font-sans font-semibold uppercase tracking-wider text-gray-300 truncate">{item.product?.name}</h4>
                        <span className="text-[10px] text-gray-500 block">Quantity: {item.quantity} • {item.selected_material || 'Standard Gold'}</span>
                        <span className="text-luxury-gold font-medium block mt-0.5">${Number(item.price || item.product?.price).toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery hub */}
              <div className="glass-container p-6 space-y-6 bg-black/20">
                <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-sans font-semibold border-b border-gray-900 pb-2">
                  Atelier Dispatch Address
                </h3>
                
                <div className="space-y-4 text-xs font-serif leading-relaxed text-gray-400">
                  <div className="space-y-1">
                    <p className="text-white font-sans font-semibold uppercase tracking-wide">{order.shippingAddress?.name}</p>
                    <p>{order.shippingAddress?.address}</p>
                    <p>{order.shippingAddress?.city}, {order.shippingAddress?.zip}</p>
                  </div>
                  
                  <div className="pt-2 border-t border-gray-950 text-[10px] space-y-1 font-sans">
                    <p className="text-gray-500 flex items-center">
                      <Phone className="w-3.5 h-3.5 mr-1.5 text-luxury-gold/75" />
                      <span>{order.shippingAddress?.phone}</span>
                    </p>
                    <p className="text-gray-500 flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1.5 text-luxury-gold/75" />
                      <span>Dispatch Type: Secure Fully-Insured Air Courier</span>
                    </p>
                    <p className="text-gray-500 flex items-center">
                      <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-luxury-gold/75" />
                      <span>Payment: Authorized Gate Receipt Verified</span>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </>
        )}

      </div>
    </div>
  );
};
