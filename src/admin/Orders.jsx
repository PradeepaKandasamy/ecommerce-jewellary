import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, RefreshCw, Eye, Truck, CheckCircle2, 
  MapPin, User, Mail, DollarSign, Clock, ShieldCheck, X 
} from 'lucide-react';
import { supabase, isRealSupabase } from '../lib/supabase';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  
  // Inspect Order Detail Modal State
  const [inspectingOrder, setInspectingOrder] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      if (isRealSupabase) {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setOrders(data || []);
      } else {
        // Fallback mock calculations
        await new Promise(resolve => setTimeout(resolve, 600));
        const local = JSON.parse(localStorage.getItem('lustra_db_orders') || '[]');
        if (local.length > 0) {
          setOrders(local);
        } else {
          // Setup initial seed mock orders
          const seed = [
            { 
              id: "ord-8812", 
              email: "elizabeth.w@aurum.com", 
              name: "Elizabeth Windsor",
              address: "Buckingham Palace, London, SW1A 1AA",
              phone: "+44 20 7930 4832",
              total_amount: 7650, 
              status: "Delivered", 
              payment_status: "Paid",
              delivery_carrier: "Royal Mail Special",
              tracking_number: "RM771928345GB",
              created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
              items: [
                { name: "Aura Solitaire Ring", price: 3450, quantity: 1 },
                { name: "Elysian Pendant Necklace", price: 4200, quantity: 1 }
              ]
            },
            { 
              id: "ord-8813", 
              email: "james.vanderbilt@lux.com", 
              name: "James Vanderbilt",
              address: "740 Park Ave, New York, NY 10021",
              phone: "+1 212 555 0192",
              total_amount: 3450, 
              status: "Shipped", 
              payment_status: "Paid",
              delivery_carrier: "FedEx International Priority",
              tracking_number: "FX9918239082",
              created_at: new Date(Date.now() - 3600000 * 8).toISOString(),
              items: [
                { name: "Aura Solitaire Ring", price: 3450, quantity: 1 }
              ]
            },
            { 
              id: "ord-8814", 
              email: "sophia.marceau@haute.fr", 
              name: "Sophia Marceau",
              address: "12 Avenue Montaigne, 75008 Paris",
              phone: "+33 1 47 20 00 01",
              total_amount: 11800, 
              status: "Packed", 
              payment_status: "Paid",
              delivery_carrier: "DHL Express",
              tracking_number: "DHL8829103982",
              created_at: new Date(Date.now() - 3600000 * 20).toISOString(),
              items: [
                { name: "Helios Diamond Cuff", price: 5900, quantity: 2 }
              ]
            }
          ];
          localStorage.setItem('lustra_db_orders', JSON.stringify(seed));
          setOrders(seed);
        }
      }
    } catch (err) {
      console.error('[Admin Fetch Orders Fail]:', err);
      setFeedback({ success: false, message: 'Could not fetch order archives.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    setFeedback(null);
    try {
      if (isRealSupabase) {
        const { error } = await supabase
          .from('orders')
          .update({ status: newStatus })
          .eq('id', orderId);

        if (error) throw error;
      } else {
        // Mock update
        const local = JSON.parse(localStorage.getItem('lustra_db_orders') || '[]');
        const updated = local.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
        localStorage.setItem('lustra_db_orders', JSON.stringify(updated));
      }

      setFeedback({ success: true, message: `Order #${orderId.substring(0, 8)} successfully updated to: ${newStatus}.` });
      
      // Update inspecting order details if modal is active
      if (inspectingOrder && inspectingOrder.id === orderId) {
        setInspectingOrder(prev => ({ ...prev, status: newStatus }));
      }

      fetchOrders();
    } catch (err) {
      console.error('[Order Status Update Fail]:', err);
      setFeedback({ success: false, message: 'Failed to update order phase.' });
    }
  };

  return (
    <div className="space-y-8">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-serif tracking-wider font-semibold text-luxury-gold-light uppercase">
            Acquisitions Ledger
          </h2>
          <p className="text-xs text-gray-400 font-sans tracking-wide mt-1">
            Audit customer orders, check financial fulfillment, and update luxury delivery phases.
          </p>
        </div>
        <button
          onClick={fetchOrders}
          className="flex items-center space-x-2 border border-luxury-border/50 text-gray-300 hover:text-luxury-gold hover:border-luxury-gold bg-luxury-card/30 px-4 py-2 rounded-lg text-xs uppercase tracking-widest transition-all font-sans"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Ledger</span>
        </button>
      </div>

      {/* Feedback Messages */}
      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-4 rounded-lg flex items-center space-x-3 text-xs tracking-wider font-sans border ${
              feedback.success 
                ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/30' 
                : 'bg-red-950/20 text-red-400 border-red-900/30'
            }`}
          >
            {feedback.success ? <CheckCircle2 className="w-4 h-4" /> : <X className="w-4 h-4" />}
            <span>{feedback.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table container */}
      <div className="bg-luxury-card border border-luxury-border/30 rounded-xl overflow-hidden shadow-gold">
        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center space-y-4">
            <div className="w-8 h-8 border-2 border-luxury-gold border-t-transparent animate-spin rounded-full" />
            <p className="text-xs text-gray-500 uppercase tracking-widest font-serif">Auditing files...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="p-20 text-center space-y-4">
            <ShoppingCart className="w-8 h-8 text-luxury-gold/30 mx-auto" />
            <p className="text-xs text-gray-500 uppercase tracking-widest font-serif">No transaction files logged.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-luxury-bg border-b border-luxury-border/30 text-[9px] uppercase tracking-[0.2em] text-luxury-gold font-semibold">
                  <th className="py-4 px-6">Invoice ID</th>
                  <th className="py-4 px-6">Patron Email</th>
                  <th className="py-4 px-6">Fulfillment Phase</th>
                  <th className="py-4 px-6">Sum Total</th>
                  <th className="py-4 px-6">Payment</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-border/20 text-xs font-sans">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-luxury-cardHover/40 transition-colors">
                    {/* Invoice ID */}
                    <td className="py-4.5 px-6 font-serif font-bold text-gray-200 uppercase tracking-wider">
                      #{ord.id.substring(0, 8)}
                    </td>

                    {/* Patron Email */}
                    <td className="py-4.5 px-6 text-gray-300">
                      {ord.email}
                    </td>

                    {/* Fulfillment Phase */}
                    <td className="py-4.5 px-6">
                      <select
                        value={ord.status || 'Order Confirmed'}
                        onChange={(e) => handleStatusUpdate(ord.id, e.target.value)}
                        className="bg-[#0d0d11] border border-luxury-border/50 text-[10px] text-luxury-gold uppercase tracking-wider font-semibold rounded py-1 px-2 cursor-pointer focus:border-luxury-gold outline-none"
                      >
                        <option value="Order Confirmed">Order Confirmed</option>
                        <option value="Packed">Packed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>

                    {/* Price */}
                    <td className="py-4.5 px-6 font-mono font-medium text-gray-200">
                      ${ord.total_amount.toLocaleString()}
                    </td>

                    {/* Payment */}
                    <td className="py-4.5 px-6">
                      <span className={`inline-block text-[8px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${
                        ord.payment_status === 'Paid'
                          ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-900/30'
                          : 'bg-amber-950/20 text-luxury-gold border border-luxury-gold/20'
                      }`}>
                        {ord.payment_status || 'Paid'}
                      </span>
                    </td>

                    {/* Inspect Button */}
                    <td className="py-4.5 px-6 text-right">
                      <button
                        onClick={() => setInspectingOrder(ord)}
                        className="p-2 bg-luxury-bg border border-luxury-border/50 hover:border-luxury-gold text-gray-400 hover:text-luxury-gold rounded transition-all inline-flex items-center space-x-1.5"
                        title="View Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span className="text-[10px] uppercase tracking-widest px-1 font-semibold">Inspect</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inspect Order Drawer Modal */}
      <AnimatePresence>
        {inspectingOrder && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setInspectingOrder(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed inset-x-4 bottom-4 top-4 md:inset-auto md:left-[50%] md:top-[50%] md:translate-x-[-50%] md:translate-y-[-50%] md:w-full md:max-w-2xl bg-luxury-card border border-luxury-border/50 shadow-gold rounded-xl p-6 sm:p-8 z-[999] overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center border-b border-luxury-border/25 pb-4.5 mb-6">
                <div className="flex items-center space-x-2.5">
                  <ShoppingCart className="w-5 h-5 text-luxury-gold" />
                  <h3 className="text-sm font-serif tracking-wider font-semibold text-luxury-gold uppercase">
                    Order Invoice Specifications
                  </h3>
                </div>
                <button
                  onClick={() => setInspectingOrder(null)}
                  className="text-gray-400 hover:text-luxury-gold p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Order content detail */}
              <div className="space-y-6">
                {/* Patron Metadata */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-luxury-bg border border-luxury-border/20 rounded-lg p-4">
                  <div className="space-y-2">
                    <p className="text-[9px] uppercase tracking-widest text-luxury-gold font-semibold flex items-center">
                      <User className="w-3 h-3 mr-1.5" /> Patron Information
                    </p>
                    <p className="text-xs text-gray-200 font-serif font-bold">{inspectingOrder.name || 'Anonymous Client'}</p>
                    <p className="text-[10px] text-gray-400 flex items-center"><Mail className="w-3.5 h-3.5 mr-1" /> {inspectingOrder.email}</p>
                    <p className="text-[10px] text-gray-400">📞 {inspectingOrder.phone || 'No phone supplied'}</p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[9px] uppercase tracking-widest text-luxury-gold font-semibold flex items-center">
                      <MapPin className="w-3 h-3 mr-1.5" /> Delivery Atelier Address
                    </p>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">{inspectingOrder.address || 'Complimentary Shipping File'}</p>
                  </div>
                </div>

                {/* Delivery Carrier Metadata */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-luxury-border/20 pt-4">
                  <div className="space-y-1">
                    <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Delivery Carrier</p>
                    <p className="text-xs text-gray-200">{inspectingOrder.delivery_carrier || 'DHL Express Executive'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Airway Bill / Tracking Number</p>
                    <p className="text-xs text-luxury-gold font-mono">{inspectingOrder.tracking_number || 'TRK-LUSTRA881903'}</p>
                  </div>
                </div>

                {/* Purchased Items List */}
                <div className="space-y-3">
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Acquired Collections Items</p>
                  <div className="divide-y divide-luxury-border/10 border border-luxury-border/20 rounded-lg bg-luxury-bg/30">
                    {inspectingOrder.items?.map((itm, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3">
                        <div>
                          <p className="text-xs font-serif font-semibold text-gray-200">{itm.name}</p>
                          <p className="text-[9px] text-gray-500 font-sans tracking-wide mt-0.5">Quantity: {itm.quantity}</p>
                        </div>
                        <p className="text-xs font-medium text-luxury-gold font-mono">
                          ${(itm.price * itm.quantity).toLocaleString()}
                        </p>
                      </div>
                    )) || (
                      <div className="p-3 text-xs text-gray-400 font-serif">
                        1x Complimented Haute Joaillerie Selection (Invoice file #${inspectingOrder.id.substring(0, 8)})
                      </div>
                    )}
                  </div>
                </div>

                {/* Financial Summary */}
                <div className="border-t border-luxury-border/20 pt-4 flex justify-between items-center">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-gray-400">Total Est. Acquisition Value</span>
                    <p className="text-xl font-serif font-bold text-luxury-gold-light mt-0.5">
                      ${inspectingOrder.total_amount.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold">Fulfillment Phase:</span>
                    <select
                      value={inspectingOrder.status || 'Order Confirmed'}
                      onChange={(e) => handleStatusUpdate(inspectingOrder.id, e.target.value)}
                      className="bg-luxury-bg border border-luxury-border text-[10px] text-luxury-gold uppercase tracking-wider font-semibold rounded py-1.5 px-3 cursor-pointer outline-none focus:border-luxury-gold"
                    >
                      <option value="Order Confirmed">Order Confirmed</option>
                      <option value="Packed">Packed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
