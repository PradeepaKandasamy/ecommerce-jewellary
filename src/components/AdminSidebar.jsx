import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Database, ShoppingBag, Users, 
  Settings, LogOut, Sparkles 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AdminSidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();

  const links = [
    { name: 'Overview', path: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: 'Products Catalog', path: '/admin/products', icon: <Database className="w-4 h-4" /> },
    { name: 'Dispatch Hub', path: '/admin/orders', icon: <ShoppingBag className="w-4 h-4" /> },
    { name: 'Salons Directory', path: '/admin/customers', icon: <Users className="w-4 h-4" /> }
  ];

  return (
    <aside className="w-full md:w-64 bg-luxury-card md:min-h-[85vh] border border-luxury-border p-6 rounded-xl flex flex-col justify-between space-y-8">
      <div className="space-y-6">
        
        {/* Admin Header */}
        <div className="border-b border-gray-900 pb-4 text-left">
          <h3 className="text-xs font-serif text-luxury-gold uppercase tracking-[0.2em] font-semibold flex items-center">
            <Settings className="w-4 h-4 mr-2 text-amber-500 animate-spin-slow" />
            <span>Atelier Vault</span>
          </h3>
          <span className="text-[9px] text-gray-500 font-sans tracking-wider block mt-1"> Alexander Lustra</span>
        </div>

        {/* Links */}
        <div className="flex flex-col space-y-2 text-left">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`py-3 px-4 rounded text-[10px] uppercase tracking-widest font-sans border flex items-center space-x-3 transition-all duration-300 ${
                  isActive 
                    ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-bold shadow-gold' 
                    : 'border-transparent text-gray-400 hover:border-luxury-gold/20 hover:text-luxury-gold-light'
                }`}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={logout}
        className="w-full py-2.5 rounded border border-red-900/30 hover:border-red-400 text-red-400 hover:bg-red-950/15 hover:text-white transition-all text-[10px] uppercase tracking-widest font-sans font-semibold flex items-center justify-center space-x-2"
      >
        <LogOut className="w-3.5 h-3.5" />
        <span>Exit Dashboard</span>
      </button>

    </aside>
  );
};
