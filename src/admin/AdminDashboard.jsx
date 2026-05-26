import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Gem, ShoppingBag, DollarSign, Users, TrendingUp, 
  ArrowUpRight, Clock, ShieldCheck, Truck, RefreshCw 
} from 'lucide-react';
import { supabase, isRealSupabase } from '../lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    revenue: 0,
    users: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentOrders, setRecentOrders] = useState([]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      if (isRealSupabase) {
        // Fetch products count
        const { count: productCount } = await supabase
          .from('products')
          .select('*', { count: 'exact', head: true });

        // Fetch orders count & sum up revenue
        const { data: orderData } = await supabase
          .from('orders')
          .select('total_amount, created_at, status, email, id');

        const orderCount = orderData ? orderData.length : 0;
        const totalRevenue = orderData ? orderData.reduce((sum, item) => sum + (item.total_amount || 0), 0) : 0;

        // Fetch users count
        const { count: userCount } = await supabase
          .from('users')
          .select('*', { count: 'exact', head: true });

        setStats({
          products: productCount || 0,
          orders: orderCount || 0,
          revenue: totalRevenue || 0,
          users: userCount || 0
        });

        // Set recent orders
        if (orderData) {
          const sorted = [...orderData]
            .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
            .slice(0, 5);
          setRecentOrders(sorted);
        }
      } else {
        // Mock fallback calculations
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Grab values from localStorage mock client to reflect live mock modifications
        const localProducts = JSON.parse(localStorage.getItem('lustra_db_products') || '[]');
        const localOrders = JSON.parse(localStorage.getItem('lustra_db_orders') || '[]');
        const localUsers = JSON.parse(localStorage.getItem('lustra_db_users') || '[]');

        const mockRevenue = localOrders.reduce((sum, item) => sum + (item.total_amount || 0), 0);

        setStats({
          products: localProducts.length || 4,
          orders: localOrders.length || 18,
          revenue: mockRevenue || 128450,
          users: localUsers.length || 32
        });

        // Seed some mock recent orders if none exist
        const formattedOrders = localOrders.length > 0 ? localOrders : [
          { id: "ord-8812", email: "elizabeth.w@aurum.com", total_amount: 7650, status: "Delivered", created_at: new Date(Date.now() - 3600000 * 2).toISOString() },
          { id: "ord-8813", email: "james.vanderbilt@lux.com", total_amount: 3450, status: "Shipped", created_at: new Date(Date.now() - 3600000 * 8).toISOString() },
          { id: "ord-8814", email: "sophia.marceau@haute.fr", total_amount: 11800, status: "Packed", created_at: new Date(Date.now() - 3600000 * 20).toISOString() },
          { id: "ord-8815", email: "marcus.sterling@crown.co.uk", total_amount: 5900, status: "Order Confirmed", created_at: new Date(Date.now() - 3600000 * 30).toISOString() }
        ];

        setRecentOrders(formattedOrders.slice(0, 5));
      }
    } catch (err) {
      console.error('[Dashboard Metrics Load Fail]:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const metricCards = [
    { title: 'Atelier Collections', value: stats.products, sub: 'Curated products', icon: Gem, color: 'text-amber-400' },
    { title: 'Bespoke Orders', value: stats.orders, sub: 'Total transaction files', icon: ShoppingBag, color: 'text-luxury-gold' },
    { title: 'Gross Revenue', value: `$${stats.revenue.toLocaleString()}`, sub: 'All transactions compiled', icon: DollarSign, color: 'text-emerald-400' },
    { title: 'Registered Elite', value: stats.users, sub: 'Active accounts', icon: Users, color: 'text-blue-400' },
  ];

  return (
    <div className="space-y-8">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-serif tracking-wider font-semibold text-luxury-gold-light uppercase">
            Dashboard Overview
          </h2>
          <p className="text-xs text-gray-400 font-sans tracking-wide mt-1">
            Real-time analytics and revenue audits for Lustra Haute Joaillerie.
          </p>
        </div>
        <button
          onClick={loadDashboardData}
          className="flex items-center space-x-2 border border-luxury-border/50 text-gray-300 hover:text-luxury-gold hover:border-luxury-gold bg-luxury-card/30 px-4.5 py-2.5 rounded-lg text-xs uppercase tracking-widest transition-all font-sans"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Audit</span>
        </button>
      </div>

      {/* Grid of Key Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-luxury-card border border-luxury-border/30 rounded-xl p-6 shadow-gold relative overflow-hidden group hover:border-luxury-gold/30 transition-all duration-300"
            >
              <div className="absolute right-0 bottom-0 translate-x-2 translate-y-2 opacity-5 scale-150 text-luxury-gold pointer-events-none group-hover:scale-[1.8] group-hover:opacity-10 transition-all duration-500">
                <Icon className="w-24 h-24" />
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">{card.title}</p>
                  {loading ? (
                    <div className="h-8 w-24 bg-gray-800 animate-pulse rounded mt-2.5" />
                  ) : (
                    <p className="text-2xl font-serif font-bold text-gray-100 tracking-wide mt-1">{card.value}</p>
                  )}
                </div>
                <div className={`p-2.5 rounded-lg bg-luxury-bg border border-luxury-border/40 ${card.color}`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
              </div>
              <p className="text-[9px] text-gray-500 font-sans tracking-wide mt-3 flex items-center space-x-1">
                <TrendingUp className="w-3 h-3 text-luxury-gold mr-1" />
                <span>{card.sub}</span>
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Analytics chart mockup & Recent transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Sales Performance Visualization Mockup */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-2 bg-luxury-card border border-luxury-border/30 rounded-xl p-6 shadow-gold"
        >
          <div className="flex items-center justify-between border-b border-luxury-border/20 pb-4 mb-6">
            <div>
              <h3 className="text-sm font-serif tracking-wider font-semibold text-luxury-gold uppercase">
                Bespoke Acquisition Graph
              </h3>
              <p className="text-[10px] text-gray-400 font-sans tracking-wider mt-0.5">Quarterly transaction values in USD</p>
            </div>
            <span className="text-[9px] uppercase tracking-widest text-luxury-gold-light border border-luxury-gold/30 rounded-full px-3 py-1 bg-luxury-gold/5 font-semibold">
              Live Audits
            </span>
          </div>

          <div className="h-64 flex flex-col justify-between">
            {/* Elegant bar alignment mockup representing luxury brand metrics */}
            <div className="flex-1 flex items-end justify-between space-x-6 px-4">
              {[
                { label: 'Jan', val: 'h-[40%]', amt: '$42k' },
                { label: 'Feb', val: 'h-[60%]', amt: '$68k' },
                { label: 'Mar', val: 'h-[85%]', amt: '$94k' },
                { label: 'Apr', val: 'h-[50%]', amt: '$55k' },
                { label: 'May', val: 'h-[95%]', amt: '$128k' }
              ].map((bar, idx) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center h-full group">
                  <div className="flex-1 w-full flex items-end justify-center relative">
                    {/* Hover Tooltip tooltip */}
                    <div className="absolute top-[-25px] opacity-0 group-hover:opacity-100 transition-all bg-luxury-bg border border-luxury-gold text-luxury-gold-light text-[9px] font-sans font-medium px-2 py-0.5 rounded shadow-gold mb-1 pointer-events-none">
                      {bar.amt}
                    </div>
                    {/* The bar element with dynamic shimmer */}
                    <div className={`w-full ${bar.val} bg-gradient-to-t from-luxury-gold/10 to-luxury-gold/60 border-t border-x border-luxury-gold/80 rounded-t-lg transition-all duration-1000 group-hover:to-luxury-gold/90 group-hover:gold-text-glow relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-500 font-serif uppercase tracking-widest mt-2">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Recent luxury transactions list */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-luxury-card border border-luxury-border/30 rounded-xl p-6 shadow-gold"
        >
          <div className="flex items-center justify-between border-b border-luxury-border/20 pb-4 mb-4">
            <h3 className="text-sm font-serif tracking-wider font-semibold text-luxury-gold uppercase">
              Recent Invoices
            </h3>
            <Clock className="w-4 h-4 text-luxury-gold/50" />
          </div>

          <div className="divide-y divide-luxury-border/20 space-y-4">
            {recentOrders.length === 0 ? (
              <p className="text-xs text-gray-500 font-sans tracking-wide py-4 text-center">No recent files logged.</p>
            ) : (
              recentOrders.map((ord, idx) => (
                <div key={ord.id} className="flex items-center justify-between pt-3.5 first:pt-0">
                  <div className="min-w-0">
                    <p className="text-xs font-serif font-semibold text-gray-200 truncate">{ord.email}</p>
                    <p className="text-[9px] text-gray-500 font-sans tracking-wider mt-0.5 uppercase">
                      ID: {ord.id.substring(0, 10)} • {new Date(ord.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-luxury-gold font-sans">${ord.total_amount.toLocaleString()}</p>
                    <span className={`inline-block text-[8px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full mt-1 ${
                      ord.status === 'Delivered' 
                        ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-900/30' 
                        : ord.status === 'Shipped'
                        ? 'bg-blue-950/20 text-blue-400 border border-blue-900/30'
                        : 'bg-amber-950/20 text-luxury-gold border border-luxury-gold/20'
                    }`}>
                      {ord.status || 'Confirmed'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
