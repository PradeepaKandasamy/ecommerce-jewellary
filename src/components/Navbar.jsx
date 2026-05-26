import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, Heart, User, Search, Menu, X, 
  Trash2, Plus, Minus, Lock, LogOut, Settings 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart } = useCart();
  const { wishlistItems } = useWishlist();
  const { user, logout } = useAuth();
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 glass-nav h-20 transition-all duration-300">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center group">
            <span className="text-2xl font-serif tracking-[0.25em] font-semibold text-luxury-gold-light uppercase transition-all duration-300 group-hover:text-luxury-gold group-hover:gold-text-glow">
              Lustra
            </span>
            <span className="text-[7px] tracking-[0.4em] text-gray-500 uppercase -mt-0.5 group-hover:text-luxury-gold-light">
              Haute Joaillerie
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="relative text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 hover:text-luxury-gold"
                >
                  <span className={isActive ? 'text-luxury-gold' : 'text-gray-300'}>{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[1px] bg-luxury-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
            
            {/* Admin Panel link for admin user */}
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className={`text-xs uppercase tracking-[0.2em] font-medium flex items-center space-x-1.5 transition-colors duration-300 hover:text-luxury-gold ${
                  location.pathname === '/admin' ? 'text-luxury-gold' : 'text-amber-500'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            )}
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-5 md:space-x-7">
            {/* Search Icon */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)} 
              className="text-gray-300 hover:text-luxury-gold transition-colors duration-300"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* User Icon / Profile Menu */}
            {user ? (
              <div 
                className="relative flex items-center space-x-1.5 cursor-pointer"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                onMouseLeave={() => setIsUserMenuOpen(false)}
              >
                <div className="w-8 h-8 rounded-full border border-luxury-gold/30 bg-luxury-card flex items-center justify-center text-xs text-luxury-gold uppercase font-serif">
                  {user.name.charAt(0)}
                </div>
                <div 
                  className={`absolute right-0 top-full w-48 bg-luxury-card border border-luxury-border rounded-lg shadow-gold transition-all duration-300 py-2 z-50 ${
                    isUserMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="px-4 py-2 border-b border-luxury-border text-xs text-gray-400">
                    Hello, <span className="text-luxury-gold-light font-semibold">{user.name}</span>
                  </div>
                  {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsUserMenuOpen(false)} className="flex items-center space-x-2 px-4 py-2 text-xs text-gray-300 hover:bg-luxury-cardHover hover:text-luxury-gold">
                      <Settings className="w-3.5 h-3.5" />
                      <span>Admin Panel</span>
                    </Link>
                  )}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsUserMenuOpen(false);
                      logout();
                    }} 
                    className="w-full flex items-center space-x-2 px-4 py-2 text-xs text-red-400 hover:bg-luxury-cardHover hover:text-red-300 text-left"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            ) : (
              <Link 
                to="/profile" 
                className="text-gray-300 hover:text-luxury-gold transition-colors duration-300"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </Link>
            )}

            {/* Wishlist Link */}
            <Link 
              to="/shop?filter=wishlist" 
              className="text-gray-300 hover:text-luxury-gold transition-colors duration-300 relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-gold text-black text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center font-sans">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Bag Icon (Cart Trigger) */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-gray-300 hover:text-luxury-gold transition-colors duration-300 relative"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-gold text-black text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center font-sans">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Icon */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="md:hidden text-gray-300 hover:text-luxury-gold transition-colors duration-300"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Overlay */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-x-0 top-20 bg-luxury-card border-b border-luxury-border py-4 px-6 z-40"
            >
              <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex items-center">
                <input
                  type="text"
                  placeholder="Search rings, necklaces, diamonds..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b border-gray-800 focus:border-luxury-gold text-gray-200 py-2 px-1 text-sm tracking-wider font-sans outline-none transition-all duration-300"
                  autoFocus
                />
                <button type="submit" className="ml-3 text-luxury-gold font-sans text-xs uppercase tracking-widest border border-luxury-border hover:border-luxury-gold py-1.5 px-4 rounded transition-all">
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-luxury-bg/95 z-40 flex flex-col pt-24 px-8 md:hidden"
          >
            <div className="flex flex-col space-y-6 mt-8">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg uppercase tracking-[0.2em] font-serif text-gray-300 hover:text-luxury-gold transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg uppercase tracking-[0.2em] font-serif text-amber-500 hover:text-luxury-gold transition-colors flex items-center space-x-2"
                >
                  <Settings className="w-5 h-5" />
                  <span>Admin Panel</span>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-over Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: "easeOut" }}
              className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md bg-luxury-card border-l border-luxury-border z-[999] flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-luxury-border flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-luxury-gold" />
                  <h3 className="text-lg font-serif font-semibold tracking-wider text-luxury-gold-light uppercase">
                    Your Atelier Bag ({cartCount})
                  </h3>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-400 hover:text-luxury-gold transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <p className="text-gray-500 font-serif text-sm tracking-wider">
                      Your luxurious jewelry bag is empty.
                    </p>
                    <Link
                      to="/shop"
                      onClick={() => setIsCartOpen(false)}
                      className="border border-luxury-border text-luxury-gold hover:border-luxury-gold py-2 px-6 rounded text-xs uppercase tracking-widest transition-all duration-300 font-sans"
                    >
                      Browse the Collections
                    </Link>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.id} className="flex space-x-4 border-b border-gray-900/50 pb-4">
                      {/* Product Image */}
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.name} 
                        className="w-20 h-20 object-cover border border-luxury-border rounded"
                      />
                      
                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs uppercase font-semibold font-sans text-luxury-gold-light tracking-wider truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[10px] text-gray-500 font-serif tracking-wider truncate mb-1">
                          {item.product.tagline}
                        </p>
                        
                        {/* Size/Material */}
                        {(item.selectedSize || item.selectedMaterial) && (
                          <div className="flex space-x-2 text-[9px] text-gray-400 font-sans tracking-wide mb-2">
                            {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                            {item.selectedSize && item.selectedMaterial && <span>•</span>}
                            {item.selectedMaterial && <span>Material: {item.selectedMaterial}</span>}
                          </div>
                        )}
                        
                        {/* Quantity and Price */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-luxury-border/55 rounded h-6 px-1 space-x-2">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="text-gray-400 hover:text-luxury-gold p-0.5"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs text-gray-200 font-sans w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="text-gray-400 hover:text-luxury-gold p-0.5"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <span className="text-xs text-luxury-gold font-sans font-medium">
                            ${(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                      
                      {/* Delete */}
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-red-400 p-1"
                        aria-label="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-luxury-border bg-[#0a0a0c] space-y-4">
                  <div className="flex justify-between items-center text-sm font-sans tracking-wide">
                    <span className="text-gray-400">Total Est.</span>
                    <span className="text-lg text-luxury-gold font-semibold">${cartTotal.toLocaleString()}</span>
                  </div>
                  <p className="text-[10px] text-gray-500 text-center font-serif tracking-wider">
                    Shipping and elite packaging are complimentary on all orders.
                  </p>
                  
                  <div className="flex flex-col space-y-2">
                    <Link
                      to="/cart"
                      onClick={() => setIsCartOpen(false)}
                      className="w-full text-center border border-luxury-border text-luxury-gold-light hover:text-luxury-gold hover:border-luxury-gold py-2.5 rounded text-xs uppercase tracking-widest font-sans transition-all duration-300"
                    >
                      View Shopping Bag
                    </Link>
                    <Link
                      to="/checkout"
                      onClick={() => setIsCartOpen(false)}
                      className="w-full text-center bg-luxury-gold hover:bg-luxury-gold-dark text-black py-2.5 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 gold-shimmer flex items-center justify-center space-x-1.5"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Secure Checkout</span>
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
