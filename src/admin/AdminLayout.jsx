import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, PlusCircle, Gem, ShoppingCart, 
  Users as UsersIcon, MessageSquare, LogOut, Menu, X, Settings 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Add Product', path: '/admin/add-product', icon: PlusCircle },
    { name: 'Product List', path: '/admin/products', icon: Gem },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Users', path: '/admin/users', icon: UsersIcon },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-[#070709] text-gray-100 flex relative overflow-hidden font-sans">
      {/* Decorative luxury radial background glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-luxury-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-luxury-gold/5 blur-[120px] pointer-events-none" />

      {/* Sidebar Navigation */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 280, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-y-0 left-0 z-50 md:relative bg-[#0d0d11]/80 backdrop-blur-xl border-r border-luxury-border/40 flex flex-col h-screen"
          >
            {/* Sidebar Header */}
            <div className="h-20 border-b border-luxury-border/30 flex items-center justify-between px-6">
              <Link to="/" className="flex flex-col items-center group">
                <span className="text-xl font-serif tracking-[0.25em] font-semibold text-luxury-gold-light uppercase transition-all duration-300 group-hover:text-luxury-gold group-hover:gold-text-glow">
                  Lustra
                </span>
                <span className="text-[6px] tracking-[0.4em] text-gray-500 uppercase -mt-0.5 group-hover:text-luxury-gold-light">
                  Haute Atelier Admin
                </span>
              </Link>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="md:hidden text-gray-400 hover:text-luxury-gold transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Admin Profile summary */}
            <div className="p-6 border-b border-luxury-border/20 flex items-center space-x-3.5 bg-gradient-to-r from-luxury-gold/5 to-transparent">
              <div className="w-10 h-10 rounded-full border border-luxury-gold/40 bg-luxury-card flex items-center justify-center text-sm text-luxury-gold font-serif font-bold uppercase shadow-gold">
                {user?.name?.charAt(0) || 'A'}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-luxury-gold font-serif tracking-widest uppercase truncate">{user?.name || 'Administrator'}</p>
                <p className="text-[10px] text-gray-400 font-sans truncate">{user?.email || 'admin@lustra.com'}</p>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`flex items-center space-x-3.5 px-4 py-3 rounded-lg text-xs uppercase tracking-[0.15em] font-medium transition-all duration-300 ${
                      isActive 
                        ? 'bg-luxury-gold/10 border border-luxury-gold/40 text-luxury-gold gold-text-glow shadow-[0_0_15px_rgba(212,175,55,0.08)]' 
                        : 'border border-transparent text-gray-400 hover:bg-luxury-cardHover hover:text-luxury-gold-light hover:border-luxury-border/30'
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'scale-110 text-luxury-gold' : 'group-hover:scale-110'}`} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Sidebar Footer Logout */}
            <div className="p-4 border-t border-luxury-border/20">
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3.5 px-4 py-3 rounded-lg text-xs uppercase tracking-[0.15em] font-medium border border-transparent text-red-400 hover:bg-red-950/20 hover:border-red-900/30 hover:text-red-300 transition-all duration-300 text-left"
              >
                <LogOut className="w-4 h-4 text-red-400" />
                <span>Logout Dashboard</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Admin Header Navbar */}
        <header className="h-20 bg-[#0d0d11]/60 backdrop-blur-xl border-b border-luxury-border/30 px-6 flex items-center justify-between z-30">
          <div className="flex items-center space-x-4">
            {!isSidebarOpen && (
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="text-gray-300 hover:text-luxury-gold p-1.5 border border-luxury-border/40 hover:border-luxury-gold rounded-lg transition-all"
                aria-label="Open sidebar"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <h1 className="text-sm font-serif uppercase tracking-[0.25em] text-gray-300 hidden sm:block">
              Luxury Atelier Control Hub
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <Link 
              to="/" 
              className="text-xs uppercase tracking-[0.15em] text-luxury-gold-light hover:text-luxury-gold border border-luxury-gold/30 hover:border-luxury-gold px-4 py-2 rounded-lg transition-all font-sans bg-luxury-gold/5"
            >
              View Atelier Storefront
            </Link>
          </div>
        </header>

        {/* Dashboard Pages Scroll Container */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-[#070709] relative z-20">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
