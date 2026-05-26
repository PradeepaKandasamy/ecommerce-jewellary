import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  User, ShoppingBag, Truck, Download, XCircle, 
  MapPin, Phone, Mail, Award, CheckCircle, AlertCircle, Loader2, Save
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders');
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');
  const [ordersList, setOrdersList] = useState([]);

  // Profile Form States
  const [fullName, setFullName] = useState('');
  const [phoneVal, setPhoneVal] = useState('');
  const [addressVal, setAddressVal] = useState('');
  const [cityVal, setCityVal] = useState('');
  const [zipVal, setZipVal] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.name || '');
      fetchProfileAndOrders();
    }
  }, [user]);

  const fetchProfileAndOrders = async () => {
    let safetyTimeout = null;
    try {
      setLoading(true);

      // Safety timeout: force resolve profile loader in 1.5 seconds
      safetyTimeout = setTimeout(() => {
        setLoading(false);
        console.warn('[Profile Fetch] safetyTimeout triggered. Forcing profile details to load.');
      }, 1500);

      // 1. Fetch profile fields from public.users table
      const { data: profileData, error: profileErr } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (profileErr) {
        console.error('[Profile Fetch Public.Users]:', profileErr.message);
      }

      if (profileData) {
        setFullName(profileData.name || user.name || '');
        setPhoneVal(profileData.phone || '');
        setAddressVal(profileData.address || '');
        // Extract city / zip if saved
        const parts = (profileData.address || '').split(', ');
        if (parts.length > 1) {
          setCityVal(parts[parts.length - 2] || '');
          setZipVal(parts[parts.length - 1] || '');
        }
      }

      // 2. Fetch orders list
      const { data: ordersData, error: ordersErr } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (ordersErr) throw ordersErr;

      // 3. Fetch order items and products for client-side resolution
      const { data: itemsData } = await supabase.from('order_items').select('*');
      const { data: prodsData } = await supabase.from('products').select('*');

      const resolved = (ordersData || []).map(order => {
        const matchingItems = (itemsData || [])
          .filter(item => item.order_id === order.id)
          .map(item => {
            const productMatch = (prodsData || []).find(p => p.id === item.product_id);
            return {
              ...item,
              product: productMatch ? {
                ...productMatch,
                images: Array.isArray(productMatch.images) ? productMatch.images : (productMatch.image ? [productMatch.image] : [])
              } : {
                name: 'Haute Jewelry Piece',
                price: item.price,
                images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800']
              }
            };
          });

        return {
          ...order,
          date: new Date(order.created_at).toLocaleDateString(),
          total: Number(order.total_amount),
          status: order.delivery_status,
          customer: order.shipping_address?.name || user.name || 'Bespoke Client',
          items: matchingItems,
          itemsCount: matchingItems.reduce((acc, it) => acc + it.quantity, 0)
        };
      });

      setOrdersList(resolved);
    } catch (err) {
      console.error('[Supabase Fetch Profile Vaults Failed]:', err);
    } finally {
      if (safetyTimeout) clearTimeout(safetyTimeout);
      setLoading(false);
    }
  };

  const handleCancelClick = async (orderId) => {
    if (window.confirm(`Are you certain you wish to request cancellation for acquisition ${orderId}?`)) {
      try {
        const { error } = await supabase
          .from('orders')
          .update({ delivery_status: 'Canceled' })
          .eq('id', orderId);

        if (error) throw error;

        setSuccessMsg(`Acquisition has been requested for cancelation.`);
        fetchProfileAndOrders();
        setTimeout(() => setSuccessMsg(''), 3000);
      } catch (err) {
        console.error('[Cancel Order Error]:', err.message);
      }
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      setSavingProfile(true);
      const fullAddress = `${addressVal}${cityVal ? ', ' + cityVal : ''}${zipVal ? ', ' + zipVal : ''}`;
      
      const { error } = await supabase
        .from('users')
        .upsert({
          id: user.id,
          name: fullName,
          email: user.email,
          phone: phoneVal,
          address: fullAddress
        });

      if (error) throw error;
      setSuccessMsg('Private Atelier registry records updated successfully!');
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      console.error('[Save Profile Registry Failed]:', err);
      alert(`Profile update error: ${err.message || err}`);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleDownloadInvoice = (order) => {
    const invoiceContent = `
========================================
       LUSTRA HAUTE JOAILLERIE
========================================
            INVOICE RECEIPT
========================================
Order ID:      ${order.id}
Date:          ${order.date}
Client Name:   ${order.customer}
Payment:       Razorpay Secure Portal (Success)
========================================
Acquired Jewels:
${order.items.map(item => `- ${item.product.name} (x${item.quantity}) - $${item.product.price.toLocaleString()}`).join('\n')}
========================================
Total Investment: $${order.total.toLocaleString()}
========================================
Elite packaging, boutique cleaning, GIA certifications, 
and shipping are fully insured and complimentary.

Antwerp Atelier • Mumbai Boutique • Geneva Salon
========================================
`;

    const element = document.createElement("a");
    const file = new Blob([invoiceContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Lustra_Invoice_${order.id}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // If not logged in, redirect to login
  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center pt-28 text-center space-y-4">
        <h2 className="text-xl font-serif text-luxury-gold-light uppercase tracking-wider">Access Restrained</h2>
        <p className="text-xs text-gray-500 font-serif max-w-sm">Please log in to your private Lustra credentials to access order vaults.</p>
        <Link to="/login" className="bg-luxury-gold text-black py-2 px-6 rounded text-xs uppercase tracking-widest font-sans font-semibold">
          Log In Here
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans text-left">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Profile editorial title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-900 pb-6 gap-4">
          <div className="space-y-1">
            <span className="text-[10px] tracking-[0.3em] uppercase text-luxury-gold font-sans font-semibold">Private Registry</span>
            <h1 className="text-3xl font-serif text-white uppercase font-light">
              Your Atelier <span className="text-luxury-gold-light font-semibold">Profile</span>
            </h1>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-2 px-4 rounded text-[10px] uppercase tracking-widest border transition-all ${
                activeTab === 'profile' 
                  ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold' 
                  : 'border-luxury-border/20 text-gray-400 hover:border-luxury-gold/40'
              }`}
            >
              <User className="w-3.5 h-3.5 inline mr-1.5" />
              <span>Details</span>
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`py-2 px-4 rounded text-[10px] uppercase tracking-widest border transition-all ${
                activeTab === 'orders' 
                  ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold' 
                  : 'border-luxury-border/20 text-gray-400 hover:border-luxury-gold/40'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 inline mr-1.5" />
              <span>Acquisition History ({ordersList.length})</span>
            </button>
            <button
              onClick={async () => {
                await logout();
                navigate('/');
              }}
              className="py-2 px-4 rounded text-[10px] uppercase tracking-widest border border-red-900/30 text-red-400 hover:bg-red-950/15 hover:border-red-400 transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {successMsg && (
          <div className="bg-green-950/20 border border-green-500/30 text-green-400 p-4 rounded text-xs text-center font-serif">
            ✓ {successMsg}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <Loader2 className="w-8 h-8 text-luxury-gold animate-spin" />
            <p className="text-xs text-gray-500 font-serif tracking-widest uppercase">Opening secure client ledger vaults...</p>
          </div>
        ) : (
          <>
            {/* 1. ORDERS HISTORY LIST TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h2 className="text-lg font-serif text-white uppercase font-light">Acquisition Registry</h2>

                {ordersList.length === 0 ? (
                  <div className="glass-container py-16 px-6 text-center space-y-4 max-w-xl mx-auto border-luxury-border/15">
                    <ShoppingBag className="w-8 h-8 text-luxury-gold mx-auto opacity-70 animate-pulse-slow" />
                    <h3 className="text-xs uppercase tracking-widest text-luxury-gold-light font-sans font-semibold">No Orders Recorded</h3>
                    <p className="text-[11px] text-gray-500 font-serif leading-relaxed">You have not registered any jewelry acquisitions inside your private Lustra records.</p>
                    <Link to="/shop" className="inline-block bg-luxury-gold text-black py-2 px-6 rounded text-xs uppercase tracking-widest font-sans font-semibold">Browse Showroom</Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {ordersList.map((o) => (
                      <div key={o.id} className="glass-container p-6 space-y-6 border-luxury-border/20">
                        
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-900 pb-4 gap-4">
                          <div className="space-y-1">
                            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-sans">Acquisition ID</span>
                            <h4 className="text-xs font-semibold text-luxury-gold-light tracking-wide">{o.id}</h4>
                            <span className="text-[10px] text-gray-600 block">{o.date}</span>
                          </div>
                          
                          {/* Active Status Badging */}
                          <div className="flex flex-wrap gap-2 items-center">
                            <span className={`px-2.5 py-0.5 rounded-[3px] text-[9px] font-semibold uppercase tracking-widest ${
                              o.status === 'Delivered' ? 'bg-green-600/10 text-green-400 border border-green-500/10' :
                              o.status === 'Canceled' ? 'bg-red-600/10 text-red-400 border border-red-500/10' :
                              o.status === 'Shipped' || o.status === 'Out for Delivery' ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/10' :
                              'bg-amber-600/10 text-amber-400 border border-amber-500/10'
                            }`}>
                              {o.status}
                            </span>

                            <span className="text-xs text-luxury-gold font-sans font-semibold">${o.total.toLocaleString()}</span>
                          </div>
                        </div>

                        {/* Products details */}
                        <div className="space-y-4">
                          {o.items.map((item) => (
                            <div key={item.id} className="flex items-center space-x-4">
                              <img
                                src={item.product?.images?.[0] || item.product?.image}
                                alt={item.product?.name}
                                className="w-12 h-12 rounded object-cover border border-luxury-border/20"
                              />
                              <div className="flex-1 min-w-0 text-left text-xs">
                                <h5 className="font-sans font-semibold uppercase tracking-wider text-gray-300 truncate">{item.product?.name} (x{item.quantity})</h5>
                                <span className="text-[10px] text-gray-500 font-serif italic truncate block">{item.selected_material || 'Standard Gold'} • Size: {item.selected_size || 'Std'}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Action Hubs */}
                        <div className="flex flex-wrap justify-between items-center pt-4 border-t border-gray-950 gap-4">
                          <div className="text-[10px] text-gray-500 font-serif">
                            Payment Status: <strong className="text-green-500">Paid (Razorpay Secure)</strong>
                          </div>

                          <div className="flex gap-2">
                            {/* Track button */}
                            {o.status !== 'Canceled' && (
                              <button
                                onClick={() => navigate(`/track/${o.id}`)}
                                className="border border-luxury-border/50 hover:border-luxury-gold text-luxury-gold hover:text-white py-1.5 px-4 rounded text-[10px] uppercase tracking-widest font-sans font-semibold transition-all flex items-center space-x-1"
                              >
                                <Truck className="w-3.5 h-3.5" />
                                <span>Track Delivery</span>
                              </button>
                            )}

                            {/* Invoice download */}
                            <button
                              onClick={() => handleDownloadInvoice(o)}
                              className="border border-gray-800 hover:border-gray-600 text-gray-400 hover:text-white py-1.5 px-4 rounded text-[10px] uppercase tracking-widest font-sans transition-all flex items-center space-x-1"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Invoice</span>
                            </button>

                            {/* Cancel order button */}
                            {(o.status === 'Confirmed' || o.status === 'Packed') && (
                              <button
                                onClick={() => handleCancelClick(o.id)}
                                className="bg-red-600/10 border border-red-500/20 hover:bg-red-600 text-red-400 hover:text-white py-1.5 px-4 rounded text-[10px] uppercase tracking-widest font-sans font-semibold transition-all flex items-center space-x-1"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Cancel Order</span>
                              </button>
                            )}
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. PROFILE DETAILS TAB */}
            {activeTab === 'profile' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
                
                {/* Account Info card */}
                <div className="glass-container p-6 space-y-6 lg:col-span-5 h-fit">
                  <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-sans font-semibold border-b border-gray-900 pb-2 flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    <span>Atelier Account Details</span>
                  </h3>
                  
                  <div className="space-y-4 text-xs font-sans">
                    <div className="flex justify-between items-center text-gray-400">
                      <span>Registered Name:</span>
                      <strong className="text-luxury-gold-light">{user.name}</strong>
                    </div>
                    <div className="flex justify-between items-center text-gray-400">
                      <span>Registered Email:</span>
                      <strong className="text-gray-200">{user.email}</strong>
                    </div>
                    <div className="flex justify-between items-center text-gray-400">
                      <span>Salon Tier:</span>
                      <span className="text-amber-500 font-bold uppercase tracking-wider text-[9px] flex items-center"><Award className="w-3.5 h-3.5 mr-1" /> Elite Circle</span>
                    </div>
                  </div>
                </div>

                {/* Delivery address details form */}
                <form onSubmit={handleSaveProfile} className="glass-container p-6 space-y-6 lg:col-span-7">
                  <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-sans font-semibold border-b border-gray-900 pb-2 flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>Vault Destination Address</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 col-span-1 sm:col-span-2">
                      <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">Preferred Billing Signature Name:</label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                        required
                      />
                    </div>

                    <div className="space-y-1.5 col-span-1">
                      <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">Private Contact Phone:</label>
                      <input
                        type="text"
                        value={phoneVal}
                        onChange={(e) => setPhoneVal(e.target.value)}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                        placeholder="e.g. +91 99887 76655"
                      />
                    </div>

                    <div className="space-y-1.5 col-span-1">
                      <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">Street details:</label>
                      <input
                        type="text"
                        value={addressVal}
                        onChange={(e) => setAddressVal(e.target.value)}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                        placeholder="e.g. Suite 42, Oberoi Towers"
                      />
                    </div>

                    <div className="space-y-1.5 col-span-1">
                      <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">City / State Hub:</label>
                      <input
                        type="text"
                        value={cityVal}
                        onChange={(e) => setCityVal(e.target.value)}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                        placeholder="e.g. Mumbai"
                      />
                    </div>

                    <div className="space-y-1.5 col-span-1">
                      <label className="text-[9px] uppercase tracking-wider text-gray-400 font-sans block">ZIP/Postal Code:</label>
                      <input
                        type="text"
                        value={zipVal}
                        onChange={(e) => setZipVal(e.target.value)}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                        placeholder="e.g. 400001"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="bg-luxury-gold hover:bg-luxury-gold-dark text-black py-2.5 px-6 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all shadow-gold flex items-center justify-center space-x-1.5"
                  >
                    {savingProfile ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    <span>Update Registry Records</span>
                  </button>
                </form>

              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};
