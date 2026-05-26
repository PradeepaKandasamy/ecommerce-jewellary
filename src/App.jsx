import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

// Providers
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { AuthPopupModal } from './components/AuthPopupModal';

// Pages
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';

// Expanded Pages
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { ForgotPassword } from './pages/ForgotPassword';
import { Profile } from './pages/Profile';
import { Tracking } from './pages/Tracking';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AddProduct from './admin/AddProduct';
import Products from './admin/Products';
import Orders from './admin/Orders';
import Users from './admin/Users';

// Scroll Restoration
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Page Wrapper
const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
};

// 1. ROUTE GUARDS / PROTECTION WRAPPERS
const ProtectedUserRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-luxury-bg flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-luxury-gold animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login?redirect=profile" replace />;
  return children;
};

const ProtectedAdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-luxury-bg flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-luxury-gold animate-spin" />
      </div>
    );
  }
  if (!user || user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/shop" element={<PageWrapper><Shop /></PageWrapper>} />
        <Route path="/product/:id" element={<PageWrapper><ProductDetails /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
        <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
        
        {/* Auth routes */}
        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/signup" element={<PageWrapper><Signup /></PageWrapper>} />
        <Route path="/forgot-password" element={<PageWrapper><ForgotPassword /></PageWrapper>} />
        
        {/* Protected Customer routes */}
        <Route path="/profile" element={
          <ProtectedUserRoute>
            <PageWrapper><Profile /></PageWrapper>
          </ProtectedUserRoute>
        } />
        <Route path="/track/:orderId" element={
          <ProtectedUserRoute>
            <PageWrapper><Tracking /></PageWrapper>
          </ProtectedUserRoute>
        } />
        
        {/* Protected Admin routes */}
        <Route path="/admin" element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }>
          <Route index element={<PageWrapper><AdminDashboard /></PageWrapper>} />
          <Route path="add-product" element={<PageWrapper><AddProduct /></PageWrapper>} />
          <Route path="products" element={<PageWrapper><Products /></PageWrapper>} />
          <Route path="orders" element={<PageWrapper><Orders /></PageWrapper>} />
          <Route path="users" element={<PageWrapper><Users /></PageWrapper>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

// Main App Contents Wrapper to support useAuth hook context loading
function AppContent() {
  const { user, loading } = useAuth();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (loading) return;

    // Never trigger or overlay the authentication popup modal on actual auth routes
    const isAuthRoute = ['/login', '/signup', '/forgot-password'].includes(location.pathname);
    if (isAuthRoute) {
      setIsPopupOpen(false);
      return;
    }
    
    // Check if auth popup was shown in this session
    const popupShown = sessionStorage.getItem('lustra_auth_popup_shown');
    if (user || popupShown) return;

    // Start 5-second guest browsing trigger
    const timer = setTimeout(() => {
      const savedUser = localStorage.getItem('lustra_user');
      if (!savedUser) {
        setIsPopupOpen(true);
        sessionStorage.setItem('lustra_auth_popup_shown', 'true');
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [user, loading, location.pathname]);

  return (
    <div className="min-h-screen flex flex-col relative z-10 bg-luxury-bg">
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      
      {/* Auto Popup Authentication Modal for Guest limits */}
      <AuthPopupModal isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <ScrollToTop />
            
            {/* Grain layout overlay */}
            <div className="grain-overlay" />
            
            {/* Elegant loading screen */}
            <LoadingScreen />

            {/* Main Application Container */}
            <AppContent />
          </Router>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
