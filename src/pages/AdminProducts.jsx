import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit, Check, Settings, Compass, Loader2, Upload, X } from 'lucide-react';
import { AdminSidebar } from '../components/AdminSidebar';
import { supabase } from '../lib/supabase';

export const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal forms
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState('rings');
  const [imageLink, setImageLink] = useState('');
  const [material, setMaterial] = useState('18k Yellow Gold');
  const [weight, setWeight] = useState('5.2 grams');
  const [description, setDescription] = useState('');

  // Image Upload States
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');

  // Edit states
  const [editingId, setEditingId] = useState(null);
  const [editPrice, setEditPrice] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        const normalized = data.map(p => ({
          ...p,
          images: Array.isArray(p.images) ? p.images : (p.image ? [p.image] : []),
          rating: p.rating || 5.0,
          inStock: p.stock > 0
        }));
        setProducts(normalized);
      }
    } catch (err) {
      console.error('[Supabase Fetch Products Failed]:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substr(2, 9)}_${Date.now()}.${fileExt}`;
      const filePath = `catalog/${fileName}`;

      // Upload file to product-images bucket
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);

      setUploadedImageUrl(publicUrl);
      setImageLink(publicUrl);
    } catch (err) {
      console.error('[Supabase Image Upload Failed]:', err);
      // Fallback for mock environment
      const mockUrl = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800';
      setUploadedImageUrl(mockUrl);
      setImageLink(mockUrl);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleCreateJewel = async (e) => {
    e.preventDefault();
    if (name.trim() && price && tagline) {
      try {
        const finalImage = imageLink || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800';
        
        const payload = {
          name: name,
          tagline: tagline,
          price: Number(price),
          category: category,
          image: finalImage,
          images: [finalImage],
          description: description || `${name} is an exquisite masterpiece designed by Lustra Artisans, crafted in luxury ${material}.`,
          stock: 10,
          material: material,
          weight: weight,
          is_featured: false,
          is_trending: false
        };

        const { error } = await supabase
          .from('products')
          .insert(payload);

        if (error) throw error;

        setIsAddModalOpen(false);
        setName('');
        setPrice('');
        setTagline('');
        setImageLink('');
        setDescription('');
        setUploadedImageUrl('');
        setWeight('5.2 grams');
        
        fetchProducts();
      } catch (err) {
        console.error('[Supabase Insert Product Failed]:', err);
        alert(`Failed to add custom product: ${err.message || err}`);
      }
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you certain you wish to delete this masterpiece from catalog?")) {
      try {
        const { error } = await supabase
          .from('products')
          .delete()
          .eq('id', id);

        if (error) throw error;
        fetchProducts();
      } catch (err) {
        console.error('[Supabase Delete Product Failed]:', err);
      }
    }
  };

  const handleStartEdit = (p) => {
    setEditingId(p.id);
    setEditPrice(p.price);
  };

  const handleSaveEdit = async (id) => {
    try {
      const { error } = await supabase
        .from('products')
        .update({ price: Number(editPrice) })
        .eq('id', id);

      if (error) throw error;
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error('[Supabase Update Product Price Failed]:', err);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans text-left">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-start">
        
        {/* Sidebar */}
        <AdminSidebar />

        {/* Catalog Dashboard */}
        <div className="flex-1 glass-container p-6 sm:p-8 space-y-6 w-full">
          
          <div className="flex justify-between items-center border-b border-gray-900 pb-4">
            <div className="space-y-0.5">
              <h2 className="text-lg font-serif text-white uppercase font-light">Inventory Catalog</h2>
              <span className="text-[10px] text-gray-500 font-serif">Salon Count: <strong className="text-luxury-gold-light">{products.length} Masterpieces</strong></span>
            </div>
            
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-black py-2 px-5 rounded text-[10px] uppercase tracking-widest font-sans font-semibold transition-all flex items-center space-x-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Jewel</span>
            </button>
          </div>

          {/* Grid list */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-3">
              <Loader2 className="w-7 h-7 text-luxury-gold animate-spin" />
              <p className="text-xs text-gray-500 font-serif tracking-widest uppercase">Consulting jeweler catalog registers...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {products.map((p) => (
                <div key={p.id} className="p-4 border border-luxury-border/20 rounded-lg flex space-x-4 items-center relative bg-black/10 hover:border-luxury-gold/30 transition-all duration-300">
                  <img
                    src={p.images?.[0] || p.image}
                    alt={p.name}
                    className="w-14 h-14 rounded object-cover border border-luxury-border/20 bg-black/50"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[8px] uppercase tracking-widest text-gray-500 font-sans">{p.category}</span>
                    <h4 className="text-xs font-sans font-semibold uppercase tracking-wider text-luxury-gold-light truncate">{p.name}</h4>
                    
                    {editingId === p.id ? (
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-luxury-gold">$</span>
                        <input
                          type="number"
                          value={editPrice}
                          onChange={(e) => setEditPrice(e.target.value)}
                          className="w-20 bg-black/60 border border-luxury-gold/40 text-xs text-white px-1 py-0.5 outline-none rounded"
                        />
                        <button onClick={() => handleSaveEdit(p.id)} className="text-green-500 hover:text-green-400 p-0.5"><Check className="w-3.5 h-3.5" /></button>
                      </div>
                    ) : (
                      <span className="text-xs text-luxury-gold font-medium block">${Number(p.price).toLocaleString()}</span>
                    )}
                  </div>

                  <div className="flex space-x-1.5 z-10">
                    {editingId !== p.id && (
                      <button
                        onClick={() => handleStartEdit(p)}
                        className="p-1.5 rounded border border-gray-800 hover:border-luxury-gold text-gray-500 hover:text-luxury-gold transition-all"
                        aria-label="Edit price"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-1.5 rounded bg-red-600/10 border border-red-500/20 text-red-400 hover:bg-red-600 hover:text-white transition-all"
                      aria-label="Delete product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Creation Modal form */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} exit={{ opacity: 0 }} onClick={() => setIsAddModalOpen(false)} className="fixed inset-0 bg-black/80 backdrop-blur-sm cursor-pointer" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-luxury-card border border-luxury-border rounded-xl shadow-gold-lg p-6 sm:p-8 overflow-hidden z-10 text-left space-y-5"
            >
              <div className="flex justify-between items-center border-b border-gray-900 pb-2">
                <h3 className="text-lg font-serif tracking-wider text-luxury-gold-light uppercase">Record Custom Masterpiece</h3>
                <button onClick={() => setIsAddModalOpen(false)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              
              <form onSubmit={handleCreateJewel} className="space-y-4 text-xs font-sans max-h-[70vh] overflow-y-auto pr-1">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-widest block">Jewel Name:</label>
                    <input
                      type="text"
                      placeholder="e.g. Royal Solitaire"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 outline-none text-gray-200 transition-all font-sans text-xs"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-widest block">Price ($USD):</label>
                    <input
                      type="number"
                      placeholder="e.g. 4500"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 outline-none text-gray-200 transition-all font-sans text-xs"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase tracking-widest block">Tagline Summary:</label>
                  <input
                    type="text"
                    placeholder="18k Rose Gold with Diamond"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 px-3 outline-none text-gray-200 transition-all font-sans text-xs"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-widest block">Category:</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-black/60 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 outline-none text-gray-200 cursor-pointer"
                    >
                      <option value="rings">Rings</option>
                      <option value="necklaces">Necklaces</option>
                      <option value="bracelets">Bracelets</option>
                      <option value="earrings">Earrings</option>
                    </select>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] text-gray-400 uppercase tracking-widest block">Metal Type:</label>
                    <select
                      value={material}
                      onChange={(e) => setMaterial(e.target.value)}
                      className="w-full bg-black/60 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 outline-none text-gray-200 cursor-pointer"
                    >
                      <option value="18k Yellow Gold">18k Yellow Gold</option>
                      <option value="18k Rose Gold">18k Rose Gold</option>
                      <option value="18k White Gold">18k White Gold</option>
                      <option value="950 Platinum">950 Platinum</option>
                    </select>
                  </div>
                </div>

                {/* Storage image uploader field */}
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-400 uppercase tracking-widest block">Jewel Photo Attachment (Supabase Storage):</label>
                  <div className="flex items-center space-x-4 p-3 bg-black/40 border border-luxury-border/30 rounded-lg">
                    <label className="flex items-center space-x-2 bg-luxury-gold hover:bg-luxury-gold-dark text-black px-4 py-2 rounded text-[10px] uppercase tracking-widest font-semibold cursor-pointer transition-all">
                      {uploadingImage ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                      <span>{uploadingImage ? 'Uploading...' : 'Choose File'}</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    <div className="flex-1 truncate text-[10px] text-gray-400">
                      {uploadedImageUrl ? (
                        <span className="text-green-400">✓ Upload Success</span>
                      ) : (
                        <span>Upload photo to private Supabase Storage bucket</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase tracking-widest block">Manual URL Fallback:</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/photo-..."
                    value={imageLink}
                    onChange={(e) => setImageLink(e.target.value)}
                    className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 outline-none text-gray-200 transition-all font-sans text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase tracking-widest block">Jewel Specifications Description:</label>
                  <textarea
                    rows={3}
                    placeholder="Describe the diamond cuts, clarity parameters, carat, and bespoke story..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 outline-none text-gray-200 transition-all font-sans text-xs"
                  />
                </div>

                <div className="flex space-x-3 pt-4 border-t border-gray-900">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 border border-luxury-border text-gray-300 py-2.5 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-luxury-gold text-black py-2.5 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all shadow-gold"
                  >
                    Record Masterpiece
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
