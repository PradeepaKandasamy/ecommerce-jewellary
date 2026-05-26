import React, { useState, useEffect } from 'react';
import { Award, Mail, Phone, Users, Loader2 } from 'lucide-react';
import { AdminSidebar } from '../components/AdminSidebar';
import { supabase } from '../lib/supabase';

export const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGlobalCustomers();
  }, []);

  const fetchGlobalCustomers = async () => {
    try {
      setLoading(true);
      // 1. Fetch all profiles from public.users
      const { data: usersData, error: usersErr } = await supabase
        .from('users')
        .select('*');

      if (usersErr) throw usersErr;

      // 2. Fetch all orders to aggregate spend
      const { data: ordersData } = await supabase.from('orders').select('*');

      const resolved = (usersData || []).map(u => {
        const userOrders = (ordersData || []).filter(o => o.user_id === u.id && o.delivery_status !== 'Canceled');
        const spend = userOrders.reduce((acc, o) => acc + Number(o.total_amount), 0);
        
        return {
          id: u.id.substring(0, 8).toUpperCase(),
          name: u.name,
          email: u.email,
          phone: u.phone || 'Private Number',
          salonTier: spend >= 15000 ? "Royal Diamond Tier" : spend >= 5000 ? "Platinum VIP Circle" : "VIP Gold Circle",
          acquisitionsCount: userOrders.length,
          totalSpend: spend
        };
      });

      // Sort by total spend descending
      resolved.sort((a, b) => b.totalSpend - a.totalSpend);
      setCustomers(resolved);

    } catch (err) {
      console.error('[Supabase Admin Customers Fetch Failed]:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans text-left">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-start">
        
        {/* Sidebar */}
        <AdminSidebar />

        {/* Directory Dashboard */}
        <div className="flex-1 glass-container p-6 sm:p-8 space-y-6 w-full">
          <div className="border-b border-gray-900 pb-4">
            <h2 className="text-lg font-serif text-white uppercase font-light">VIP Salons Directory</h2>
            <p className="text-[10px] text-gray-500 font-serif mt-1">Manage private memberships and spending tiers.</p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-3">
              <Loader2 className="w-7 h-7 text-luxury-gold animate-spin" />
              <p className="text-xs text-gray-500 font-serif tracking-widest uppercase">Summoning VIP salon directories...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="text-gray-500 border-b border-gray-900 pb-2">
                    <th className="py-2.5">ID</th>
                    <th className="py-2.5">Signature Name</th>
                    <th className="py-2.5">Atelier Contact</th>
                    <th className="py-2.5">Boutique Tier</th>
                    <th className="py-2.5 text-center">Acquisitions</th>
                    <th className="py-2.5 text-right">Registered Spend</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-gray-500 font-serif">No registered clients inside salon directory.</td>
                    </tr>
                  ) : (
                    customers.map((c) => (
                      <tr key={c.id} className="border-b border-gray-950/40 hover:bg-white/5 transition-colors">
                        <td className="py-4 font-semibold text-gray-300">{c.id}</td>
                        <td className="py-4 text-luxury-gold-light font-semibold">{c.name}</td>
                        <td className="py-4 space-y-0.5 text-[10px]">
                          <p className="text-gray-400 flex items-center"><Mail className="w-3 h-3 mr-1" /> {c.email}</p>
                          <p className="text-gray-500 flex items-center"><Phone className="w-3 h-3 mr-1" /> {c.phone}</p>
                        </td>
                        <td className="py-4">
                          <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider flex items-center">
                            <Award className="w-3.5 h-3.5 mr-1" /> {c.salonTier}
                          </span>
                        </td>
                        <td className="py-4 text-center text-gray-300 font-semibold">{c.acquisitionsCount}</td>
                        <td className="py-4 text-right text-luxury-gold font-bold">${c.totalSpend.toLocaleString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
