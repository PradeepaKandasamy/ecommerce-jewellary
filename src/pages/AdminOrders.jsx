import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, ShoppingBag, Loader2 } from 'lucide-react';
import { AdminSidebar } from '../components/AdminSidebar';
import { supabase } from '../lib/supabase';

export const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGlobalOrders();
  }, []);

  const fetchGlobalOrders = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        const resolved = data.map(o => ({
          ...o,
          id: o.id,
          customer: o.shipping_address?.name || 'Bespoke Client',
          date: new Date(o.created_at).toLocaleDateString(),
          paymentMethod: 'Razorpay Authorized',
          status: o.delivery_status,
          total: Number(o.total_amount)
        }));
        setOrders(resolved);
      }
    } catch (err) {
      console.error('[Supabase Admin Orders Fetch Failed]:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ delivery_status: newStatus })
        .eq('id', orderId);

      if (error) throw error;
      fetchGlobalOrders();
    } catch (err) {
      console.error('[Supabase Order Status Change Failed]:', err);
    }
  };

  const statusOptions = ['Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Canceled'];

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans text-left">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-start">
        
        {/* Sidebar */}
        <AdminSidebar />

        {/* Dispatch Board */}
        <div className="flex-1 glass-container p-6 sm:p-8 space-y-6 w-full">
          <div className="border-b border-gray-900 pb-4">
            <h2 className="text-lg font-serif text-white uppercase font-light">Dispatch Hub</h2>
            <p className="text-[10px] text-gray-500 font-serif mt-1">Manage global transit timelines and dispatch approvals.</p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-3">
              <Loader2 className="w-7 h-7 text-luxury-gold animate-spin" />
              <p className="text-xs text-gray-500 font-serif tracking-widest uppercase">Summoning global shipping registries...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="text-gray-500 border-b border-gray-900 pb-2">
                    <th className="py-2.5">ID</th>
                    <th className="py-2.5">Client Signature</th>
                    <th className="py-2.5">Date</th>
                    <th className="py-2.5">Gateway Info</th>
                    <th className="py-2.5">Status</th>
                    <th className="py-2.5 text-right">Investment</th>
                    <th className="py-2.5 text-center">Status Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-gray-950/40 hover:bg-white/5 transition-colors">
                      <td className="py-4 font-semibold text-gray-300 truncate max-w-[100px]">{o.id}</td>
                      <td className="py-4 text-luxury-gold-light">{o.customer}</td>
                      <td className="py-4 text-gray-500">{o.date}</td>
                      <td className="py-4 text-[10px] text-gray-400 font-serif">{o.paymentMethod}</td>
                      <td className="py-4">
                        <span className={`px-2 py-0.5 rounded-[3px] text-[9px] font-semibold tracking-wider uppercase ${
                          o.status === 'Delivered' ? 'bg-green-600/10 text-green-400 border border-green-500/10' :
                          o.status === 'Canceled' ? 'bg-red-600/10 text-red-400 border border-red-500/10' :
                          o.status === 'Shipped' || o.status === 'Out for Delivery' ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/10' :
                          'bg-amber-600/10 text-amber-400 border border-amber-500/10'
                        }`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="py-4 text-right text-luxury-gold font-medium">${o.total.toLocaleString()}</td>
                      
                      <td className="py-4 text-center">
                        {o.status !== 'Canceled' && o.status !== 'Delivered' ? (
                          <select
                            value={o.status}
                            onChange={(e) => handleStatusChange(o.id, e.target.value)}
                            className="bg-black border border-luxury-border/30 focus:border-luxury-gold text-[10px] text-gray-300 rounded p-1 outline-none cursor-pointer"
                          >
                            {statusOptions.slice(0, 5).map(opt => (
                              <option key={opt} value={opt} className="bg-luxury-card">{opt}</option>
                            ))}
                          </select>
                        ) : (
                          <span className={`text-[10px] flex items-center justify-center font-serif ${
                            o.status === 'Canceled' ? 'text-red-400' : 'text-green-500'
                          }`}>
                            {o.status === 'Canceled' ? '✓ Canceled' : '✓ Completed'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
