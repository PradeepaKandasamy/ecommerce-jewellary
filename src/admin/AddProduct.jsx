import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, UploadCloud, AlertCircle, CheckCircle2, ChevronRight, Gem } from 'lucide-react';
import { supabase, isRealSupabase } from '../lib/supabase';

export default function AddProduct() {
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    price: '',
    category: 'rings',
    description: '',
    material: '',
    weight: '',
    stock: '10',
    is_featured: false,
    image_url: ''
  });

  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    // Form Validation validation
    if (!formData.name || !formData.price || !formData.description) {
      setFeedback({ success: false, message: 'Please supply a product name, price, and elite description.' });
      setSubmitting(false);
      return;
    }

    try {
      let finalImageUrl = formData.image_url;

      // 1. UPLOAD IMAGE FILE TO SUPABASE IF PROVIDED
      if (imageFile) {
        setUploading(true);
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
        const filePath = `products/${fileName}`;

        if (isRealSupabase) {
          const { error: uploadError } = await supabase.storage
            .from('products')
            .upload(filePath, imageFile);

          if (uploadError) throw uploadError;

          const { data } = supabase.storage.from('products').getPublicUrl(filePath);
          finalImageUrl = data.publicUrl;
        } else {
          // Fallback mock upload delay
          await new Promise(resolve => setTimeout(resolve, 600));
          finalImageUrl = URL.createObjectURL(imageFile);
        }
        setUploading(false);
      }

      // Default backup image if none provided
      if (!finalImageUrl) {
        finalImageUrl = 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800';
      }

      // Format payload payload
      const productPayload = {
        name: formData.name,
        tagline: formData.tagline || `${formData.material || '18k Gold'} & Haute Gemstones`,
        price: parseFloat(formData.price),
        category: formData.category,
        image: finalImageUrl, // Matches backend 'image' schema column
        description: formData.description,
        material: formData.material || '18k Yellow Gold',
        weight: formData.weight || '5.2 grams',
        is_featured: formData.is_featured,
        stock: parseInt(formData.stock) || 10
      };

      if (isRealSupabase) {
        const { error } = await supabase
          .from('products')
          .insert(productPayload);

        if (error) throw error;
      } else {
        // LocalStorage mock insertion
        await new Promise(resolve => setTimeout(resolve, 800));
        const currentProducts = JSON.parse(localStorage.getItem('lustra_db_products') || '[]');
        
        const newProduct = {
          id: `lustra-${Math.random().toString(36).substr(2, 9)}`,
          created_at: new Date().toISOString(),
          ...productPayload,
          images: [productPayload.image] // Support multiple formats
        };
        
        localStorage.setItem('lustra_db_products', JSON.stringify([...currentProducts, newProduct]));
      }

      // On Success success
      setFeedback({ success: true, message: 'Exquisite jewelry piece successfully added to catalog.' });
      setFormData({
        name: '',
        tagline: '',
        price: '',
        category: 'rings',
        description: '',
        material: '',
        weight: '',
        stock: '10',
        is_featured: false,
        image_url: ''
      });
      setImageFile(null);
    } catch (err) {
      console.error('[Add Product Fail]:', err);
      setFeedback({ success: false, message: err.message || 'Failed to submit product code.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Title Header */}
      <div>
        <h2 className="text-2xl font-serif tracking-wider font-semibold text-luxury-gold-light uppercase">
          Introduce Rare Acquisition
        </h2>
        <p className="text-xs text-gray-400 font-sans tracking-wide mt-1">
          Catalog newly hand-assembled masterpieces, diamonds, or precious metal suites in the atelier index.
        </p>
      </div>

      {/* Main Submission Form */}
      <motion.form 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        onSubmit={handleFormSubmit}
        className="bg-luxury-card border border-luxury-border/30 rounded-xl p-6 sm:p-8 shadow-gold space-y-6 relative overflow-hidden"
      >
        {/* Shimmering border glow effect */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent" />

        {/* Feedback Messages */}
        <AnimatePresence mode="wait">
          {feedback && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`p-4 rounded-lg flex items-center space-x-3 text-xs tracking-wider font-sans border ${
                feedback.success 
                  ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/30' 
                  : 'bg-red-950/20 text-red-400 border-red-900/30'
              }`}
            >
              {feedback.success ? <CheckCircle2 className="w-4 h-4 flex-shrink-0" /> : <AlertCircle className="w-4 h-4 flex-shrink-0" />}
              <span>{feedback.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Product Name */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Masterpiece Title *</label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Aura Solitaire Diamond Ring"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full bg-luxury-bg border border-luxury-border/60 hover:border-luxury-gold/45 focus:border-luxury-gold text-gray-200 py-2.5 px-3.5 text-xs tracking-wider font-sans outline-none rounded-lg transition-all duration-300"
            />
          </div>

          {/* Product Tagline */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Boutique Tagline</label>
            <input
              type="text"
              name="tagline"
              placeholder="e.g. 18k Yellow Gold & Brilliant-Cut Diamond"
              value={formData.tagline}
              onChange={handleInputChange}
              className="w-full bg-luxury-bg border border-luxury-border/60 hover:border-luxury-gold/45 focus:border-luxury-gold text-gray-200 py-2.5 px-3.5 text-xs tracking-wider font-sans outline-none rounded-lg transition-all duration-300"
            />
          </div>

          {/* Price */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Atelier Price (USD) *</label>
            <input
              type="number"
              name="price"
              required
              min="0"
              step="any"
              placeholder="e.g. 3450"
              value={formData.price}
              onChange={handleInputChange}
              className="w-full bg-luxury-bg border border-luxury-border/60 hover:border-luxury-gold/45 focus:border-luxury-gold text-gray-200 py-2.5 px-3.5 text-xs tracking-wider font-sans outline-none rounded-lg transition-all duration-300 font-mono"
            />
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Collection Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full bg-[#0d0d11] border border-luxury-border/60 focus:border-luxury-gold text-gray-200 py-2.5 px-3.5 text-xs tracking-wider font-sans outline-none rounded-lg transition-all duration-300 cursor-pointer"
            >
              <option value="rings">Rings Collection</option>
              <option value="necklaces">Necklaces Collection</option>
              <option value="earrings">Earrings Collection</option>
              <option value="bracelets">Bracelets Collection</option>
            </select>
          </div>

          {/* Material */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Gold Grade & Material</label>
            <input
              type="text"
              name="material"
              placeholder="e.g. 18k Yellow Gold / Solid Platinum"
              value={formData.material}
              onChange={handleInputChange}
              className="w-full bg-luxury-bg border border-luxury-border/60 hover:border-luxury-gold/45 focus:border-luxury-gold text-gray-200 py-2.5 px-3.5 text-xs tracking-wider font-sans outline-none rounded-lg transition-all duration-300"
            />
          </div>

          {/* Weight */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Metal Weight / Carats</label>
            <input
              type="text"
              name="weight"
              placeholder="e.g. 4.8 grams"
              value={formData.weight}
              onChange={handleInputChange}
              className="w-full bg-luxury-bg border border-luxury-border/60 hover:border-luxury-gold/45 focus:border-luxury-gold text-gray-200 py-2.5 px-3.5 text-xs tracking-wider font-sans outline-none rounded-lg transition-all duration-300"
            />
          </div>

          {/* Stock */}
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Inventory Stock Count</label>
            <input
              type="number"
              name="stock"
              placeholder="10"
              value={formData.stock}
              onChange={handleInputChange}
              className="w-full bg-luxury-bg border border-luxury-border/60 hover:border-luxury-gold/45 focus:border-luxury-gold text-gray-200 py-2.5 px-3.5 text-xs tracking-wider font-sans outline-none rounded-lg transition-all duration-300 font-mono"
            />
          </div>

          {/* Featured Option */}
          <div className="flex items-center space-x-3.5 sm:mt-8 bg-luxury-bg border border-luxury-border/30 rounded-lg p-3">
            <input
              type="checkbox"
              id="is_featured"
              name="is_featured"
              checked={formData.is_featured}
              onChange={handleInputChange}
              className="w-4 h-4 rounded border-luxury-border text-luxury-gold focus:ring-luxury-gold cursor-pointer bg-luxury-card"
            />
            <label htmlFor="is_featured" className="text-[10px] uppercase tracking-widest text-gray-300 font-semibold cursor-pointer selection:bg-transparent">
              Elevate as Featured Piece
            </label>
          </div>
        </div>

        {/* Product Description */}
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Masterpiece Description *</label>
          <textarea
            name="description"
            required
            rows="4"
            placeholder="Introduce the handcrafting process, rare materials, diamond clarity parameters, and the design story..."
            value={formData.description}
            onChange={handleInputChange}
            className="w-full bg-luxury-bg border border-luxury-border/60 hover:border-luxury-gold/45 focus:border-luxury-gold text-gray-200 py-2.5 px-3.5 text-xs tracking-wider font-sans outline-none rounded-lg transition-all duration-300 resize-none"
          />
        </div>

        {/* Dynamic Image Upload Engine */}
        <div className="border border-dashed border-luxury-border/80 hover:border-luxury-gold/50 rounded-xl p-6 bg-luxury-bg/50 transition-all flex flex-col items-center justify-center text-center space-y-4">
          <div className="p-3 bg-luxury-card border border-luxury-border/40 rounded-full text-luxury-gold">
            <UploadCloud className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-300 font-bold">Import Image File</p>
            <p className="text-[9px] text-gray-500 font-sans tracking-wide mt-1">Select PNG or JPG containing high-resolution studio shots (max 5MB)</p>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="text-[10px] text-gray-400 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-[10px] file:uppercase file:tracking-wider file:font-semibold file:bg-luxury-gold file:text-black file:hover:bg-luxury-gold-dark cursor-pointer font-sans"
          />
          {imageFile && (
            <p className="text-[10px] text-luxury-gold font-sans font-medium">Selected file: {imageFile.name}</p>
          )}

          {/* Backup Image URL */}
          <div className="w-full max-w-md pt-2 border-t border-luxury-border/20">
            <p className="text-[9px] uppercase tracking-widest text-gray-500 mb-1.5">- OR PROVIDE DIRECT PHOTO URL -</p>
            <input
              type="text"
              name="image_url"
              placeholder="e.g. https://images.unsplash.com/photo-1605100804763-247f67b3557e..."
              value={formData.image_url}
              onChange={handleInputChange}
              className="w-full bg-[#0d0d11] border border-luxury-border/50 hover:border-luxury-gold/45 focus:border-luxury-gold text-gray-200 py-2 px-3 text-[10px] tracking-wider font-sans outline-none rounded transition-all font-mono"
            />
          </div>
        </div>

        {/* Submit Actions */}
        <div className="pt-4 border-t border-luxury-border/20 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="bg-luxury-gold hover:bg-luxury-gold-dark disabled:bg-gray-800 disabled:text-gray-500 text-black py-3 px-8 rounded-lg text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 gold-shimmer flex items-center space-x-2"
          >
            {submitting ? (
              <span>Forging Catalog File...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Save to Collection</span>
              </>
            )}
          </button>
        </div>
      </motion.form>
    </div>
  );
}
