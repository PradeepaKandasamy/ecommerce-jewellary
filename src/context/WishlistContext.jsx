import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(undefined);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load wishlist on mount or user changes
  useEffect(() => {
    const fetchWishlist = async () => {
      if (!user) {
        // Fallback to local storage for guests
        const saved = localStorage.getItem('lustra_wishlist');
        setWishlistItems(saved ? JSON.parse(saved) : []);
        return;
      }

      setLoading(true);
      try {
        // 1. Fetch wishlist links for user
        const { data: wishLinks, error: wishError } = await supabase
          .from('wishlist')
          .select('product_id')
          .eq('user_id', user.id);

        if (wishError) throw wishError;

        if (wishLinks && wishLinks.length > 0) {
          const productIds = wishLinks.map(w => w.product_id);
          
          // 2. Fetch full product objects
          const { data: allProds, error: prodError } = await supabase
            .from('products')
            .select('*');
          
          if (prodError) throw prodError;
          
          const userWishlistProds = allProds.filter(p => productIds.includes(p.id));
          setWishlistItems(userWishlistProds);
        } else {
          setWishlistItems([]);
        }
      } catch (err) {
        console.error('[Wishlist Sync Fetch] Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [user]);

  const toggleWishlist = async (product) => {
    const exists = wishlistItems.some((item) => item.id === product.id);

    // Update local state first for instant micro-animation response
    if (exists) {
      setWishlistItems(prev => prev.filter(item => item.id !== product.id));
    } else {
      setWishlistItems(prev => [...prev, product]);
    }

    if (!user) {
      // Guest local storage update
      const saved = localStorage.getItem('lustra_wishlist');
      const current = saved ? JSON.parse(saved) : [];
      const updated = exists 
        ? current.filter(item => item.id !== product.id)
        : [...current, product];
      localStorage.setItem('lustra_wishlist', JSON.stringify(updated));
      return;
    }

    try {
      if (exists) {
        // Delete from database
        await supabase
          .from('wishlist')
          .delete()
          .eq('user_id', user.id)
          .eq('product_id', product.id);
      } else {
        // Insert to database
        await supabase
          .from('wishlist')
          .insert({
            user_id: user.id,
            product_id: product.id
          });
      }
    } catch (err) {
      console.error('[Wishlist Sync Toggle] Error updating database:', err);
    }
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  return (
    <WishlistContext.Provider value={{ wishlistItems, toggleWishlist, isInWishlist, loading }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
