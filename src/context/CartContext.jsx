import React, { createContext, useContext, useState, useEffect } from 'react';
import { couponCodes, mockOrders } from '../data/products';

const CartContext = createContext(undefined);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('lustra_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const saved = localStorage.getItem('lustra_coupon');
    return saved ? JSON.parse(saved) : null;
  });

  // Persistent orders list, seeded with mockOrders initially
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('lustra_orders');
    if (saved) return JSON.parse(saved);
    
    // Seed standard mock orders mapped to real catalog item lists
    const seeded = mockOrders.map((o, idx) => ({
      ...o,
      shippingAddress: {
        name: o.customer,
        address: "Room 42, Private Residence, Oberoi Towers",
        city: "Mumbai",
        zip: "400001",
        phone: "+91 9988776655"
      },
      items: [
        {
          id: `lustra-00${idx + 1}-default-default`,
          product: {
            id: `lustra-00${idx + 1}`,
            name: idx === 0 ? "Aura Solitaire Ring" : idx === 1 ? "Elysian Pendant Necklace" : "Lumine Pearl Drop Earrings",
            price: idx === 0 ? 3450 : idx === 1 ? 4200 : 2850,
            images: [
              idx === 0 ? "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80" :
              idx === 1 ? "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80" :
              "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop&q=80"
            ]
          },
          quantity: 1
        }
      ]
    }));
    return seeded;
  });

  useEffect(() => {
    localStorage.setItem('lustra_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('lustra_coupon', JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);

  useEffect(() => {
    localStorage.setItem('lustra_orders', JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product, quantity, size, material) => {
    setCartItems((prevItems) => {
      const id = `${product.id}-${size || 'default'}-${material || 'default'}`;
      const existingIndex = prevItems.findIndex((item) => item.id === id);

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [...prevItems, { id, product, quantity, selectedSize: size, selectedMaterial: material }];
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code) => {
    const coupon = couponCodes.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (coupon) {
      setAppliedCoupon(coupon);
      return { success: true, message: `Coupon applied! Saved ${coupon.type === 'percentage' ? coupon.discount + '%' : '$' + coupon.discount}.` };
    }
    return { success: false, message: "Invalid coupon code." };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Place a new persistent order
  const placeOrder = (deliveryInfo) => {
    const orderId = `LST-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      customer: deliveryInfo.name,
      date: new Date().toISOString().split('T')[0],
      status: 'Confirmed', // Confirmed, Packed, Shipped, Out for Delivery, Delivered
      itemsCount: cartCount,
      total: cartTotal,
      paymentMethod: "Razorpay Secure Gateway",
      shippingAddress: deliveryInfo,
      items: [...cartItems]
    };
    
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return orderId;
  };

  // Cancel an order
  const cancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Canceled' } : o))
    );
  };

  // Admin dispatch update
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percentage') {
      discountAmount = (cartSubtotal * appliedCoupon.discount) / 100;
    } else {
      discountAmount = appliedCoupon.discount;
    }
  }

  const cartTotal = Math.max(0, cartSubtotal - discountAmount);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      cartSubtotal,
      cartTotal,
      appliedCoupon,
      applyCoupon,
      removeCoupon,
      orders,
      placeOrder,
      cancelOrder,
      updateOrderStatus
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
