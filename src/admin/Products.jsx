import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gem, Edit, Trash2, ShieldAlert, CheckCircle2, 
  X, Search, Sparkles, SlidersHorizontal, RefreshCw 
} from 'lucide-react';
import { supabase, isRealSupabase } from '../lib/supabase';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Edit Modal State
  const [editingProduct, setEditingProduct] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: '',
    material: '',
    weight: ''
  });
  
  const [feedback, setFeedback] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      if (isRealSupabase) {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setProducts(data || []);
      } else {
        // Fallback mock fetch
        await new Promise(resolve => setTimeout(resolve, 600));
        const local = JSON.parse(localStorage.getItem('lustra_db_products') || '[]');
        setProducts(local);
      }
    } catch (err) {
      console.error('[Admin Fetch Products Fail]:', err);
      setFeedback({ success: false, message: 'Could not fetch atelier catalog.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setEditFormData({
      name: product.name,
      price: product.price,
      category: product.category || 'rings',
      stock: product.stock || 10,
      description: product.description || '',
      material: product.material || '18k Yellow Gold',
      weight: product.weight || '4.8 grams'
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);
    try {
      const updatedFields = {
        name: editFormData.name,
        price: parseFloat(editFormData.price),
        category: editFormData.category,
        stock: parseInt(editFormData.stock) || 10,
        description: editFormData.description,
        material: editFormData.material,
        weight: editFormData.weight
      };

      if (isRealSupabase) {
        const { error } = await supabase
          .from('products')
          .update(updatedFields)
          .eq('id', editingProduct.id);

        if (error) throw error;
      } else {
        // Mock update
        const local = JSON.parse(localStorage.getItem('lustra_db_products') || '[]');
        const updated = local.map(p => p.id === editingProduct.id ? { ...p, ...updatedFields } : p);
        localStorage.setItem('lustra_db_products', JSON.stringify(updated));
      }

      setFeedback({ success: true, message: `Successfully updated ${editFormData.name}.` });
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      console.error('[Product Update Fail]:', err);
      setFeedback({ success: false, message: 'Failed to update catalog.' });
    }
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Are you absolutely certain you wish to delete this priceless artifact?')) return;
    
    setFeedback(null);
    try {
      if (isRealSupabase) {
        const { error } = await supabase
          .from('products')
          .delete()
          .eq('id', id);

        if (error) throw error;
      } else {
        // Mock delete
        const local = JSON.parse(localStorage.getItem('lustra_db_products') || '[]');
        const updated = local.filter(p => p.id !== id);
        localStorage.setItem('lustra_db_products', JSON.stringify(updated));
      }

      setFeedback({ success: true, message: 'Masterpiece removed from atelier catalog.' });
      fetchProducts();
    } catch (err) {
      console.error('[Product Delete Fail]:', err);
      setFeedback({ success: false, message: 'Failed to delete piece.' });
    }
  };

  // Filters logic
  const filteredProducts = products.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-serif tracking-wider font-semibold text-luxury-gold-light uppercase">
            Atelier Catalog
          </h2>
          <p className="text-xs text-gray-400 font-sans tracking-wide mt-1">
            Browse, inspect, edit, or delete items within the active jewelry collections.
          </p>
        </div>
        <button
          onClick={fetchProducts}
          className="flex items-center space-x-2 border border-luxury-border/50 text-gray-300 hover:text-luxury-gold hover:border-luxury-gold bg-luxury-card/30 px-4 py-2 rounded-lg text-xs uppercase tracking-widest transition-all font-sans"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh List</span>
        </button>
      </div>

      {/* Feedback Alert toast */}
      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-4 rounded-lg flex items-center space-x-3 text-xs tracking-wider font-sans border ${
              feedback.success 
                ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/30' 
                : 'bg-red-950/20 text-red-400 border-red-900/30'
            }`}
          >
            {feedback.success ? <CheckCircle2 className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
            <span>{feedback.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter and Search Action Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Search */}
        <div className="sm:col-span-2 relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search catalog titles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-luxury-card border border-luxury-border/60 focus:border-luxury-gold text-gray-200 pl-10 pr-4 py-2.5 text-xs tracking-wider font-sans outline-none rounded-lg transition-all"
          />
        </div>

        {/* Category Select */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-luxury-card border border-luxury-border/60 focus:border-luxury-gold text-gray-200 py-2.5 px-3.5 text-xs tracking-wider font-sans outline-none rounded-lg cursor-pointer"
          >
            <option value="all">All Collections</option>
            <option value="rings">Rings Collection</option>
            <option value="necklaces">Necklaces Collection</option>
            <option value="earrings">Earrings Collection</option>
            <option value="bracelets">Bracelets Collection</option>
          </select>
        </div>
      </div>

      {/* Product Inventory Table / Cards */}
      <div className="bg-luxury-card border border-luxury-border/30 rounded-xl overflow-hidden shadow-gold">
        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center space-y-4">
            <div className="w-8 h-8 border-2 border-luxury-gold border-t-transparent animate-spin rounded-full" />
            <p className="text-xs text-gray-500 uppercase tracking-widest font-serif">Cataloging archives...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-20 text-center space-y-4">
            <Gem className="w-8 h-8 text-luxury-gold/30 mx-auto" />
            <p className="text-xs text-gray-500 uppercase tracking-widest font-serif">No precious jewelry items match your filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-luxury-bg border-b border-luxury-border/30 text-[9px] uppercase tracking-[0.2em] text-luxury-gold font-semibold">
                  <th className="py-4 px-6">Artifact Model</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Atelier Price</th>
                  <th className="py-4 px-6">Available Stock</th>
                  <th className="py-4 px-6">Material</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-border/20 text-xs font-sans">
                {filteredProducts.map((prod) => (
                  <tr key={prod.id} className="hover:bg-luxury-cardHover/40 transition-colors">
                    {/* Visual details */}
                    <td className="py-4.5 px-6 flex items-center space-x-3.5 min-w-[280px]">
                      <img 
                        src={prod.image || prod.images?.[0] || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800'} 
                        alt={prod.name} 
                        className="w-12 h-12 object-cover border border-luxury-border/40 rounded bg-luxury-bg"
                      />
                      <div className="min-w-0">
                        <p className="font-serif font-bold text-gray-200 hover:text-luxury-gold transition-colors truncate">{prod.name}</p>
                        <p className="text-[9px] text-gray-500 font-mono truncate uppercase mt-0.5">ID: {prod.id}</p>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4.5 px-6 uppercase tracking-wider text-gray-400 font-semibold text-[9px]">
                      {prod.category}
                    </td>

                    {/* Price */}
                    <td className="py-4.5 px-6 font-mono font-medium text-luxury-gold">
                      ${prod.price.toLocaleString()}
                    </td>

                    {/* Stock */}
                    <td className="py-4.5 px-6 font-mono">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${
                        prod.stock <= 2 
                          ? 'bg-red-950/20 text-red-400 border border-red-900/30' 
                          : 'bg-[#0d0d11] text-gray-300 border border-luxury-border/30'
                      }`}>
                        {prod.stock || 0} left
                      </span>
                    </td>

                    {/* Material */}
                    <td className="py-4.5 px-6 text-gray-400">
                      {prod.material || '18k Yellow Gold'}
                    </td>

                    {/* Actions */}
                    <td className="py-4.5 px-6 text-right">
                      <div className="flex items-center justify-end space-x-3">
                        <button
                          onClick={() => handleEditClick(prod)}
                          className="p-2 bg-luxury-bg border border-luxury-border/50 hover:border-luxury-gold text-gray-400 hover:text-luxury-gold rounded transition-all"
                          title="Edit Masterpiece"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(prod.id)}
                          className="p-2 bg-luxury-bg border border-luxury-border/50 hover:border-red-900 hover:bg-red-950/20 text-gray-400 hover:text-red-400 rounded transition-all"
                          title="Exterminate Piece"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Product Overlay Modal */}
      <AnimatePresence>
        {editingProduct && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingProduct(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />
            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed inset-x-4 bottom-4 top-4 md:inset-auto md:left-[50%] md:top-[50%] md:translate-x-[-50%] md:translate-y-[-50%] md:w-full md:max-w-2xl bg-luxury-card border border-luxury-border/50 shadow-gold rounded-xl p-6 sm:p-8 z-[999] overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center border-b border-luxury-border/25 pb-4.5 mb-6">
                <div className="flex items-center space-x-2.5">
                  <Gem className="w-5 h-5 text-luxury-gold" />
                  <h3 className="text-sm font-serif tracking-wider font-semibold text-luxury-gold uppercase">
                    Refine Piece Specifications
                  </h3>
                </div>
                <button
                  onClick={() => setEditingProduct(null)}
                  className="text-gray-400 hover:text-luxury-gold p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleUpdateSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Title</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={editFormData.name}
                      onChange={handleEditChange}
                      className="w-full bg-luxury-bg border border-luxury-border/60 focus:border-luxury-gold text-gray-200 py-2 px-3 text-xs tracking-wider outline-none rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Price (USD)</label>
                    <input
                      type="number"
                      name="price"
                      required
                      value={editFormData.price}
                      onChange={handleEditChange}
                      className="w-full bg-luxury-bg border border-luxury-border/60 focus:border-luxury-gold text-gray-200 py-2 px-3 text-xs tracking-wider outline-none rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Category</label>
                    <select
                      name="category"
                      value={editFormData.category}
                      onChange={handleEditChange}
                      className="w-full bg-[#0d0d11] border border-luxury-border/60 focus:border-luxury-gold text-gray-200 py-2 px-3 text-xs tracking-wider outline-none rounded-lg"
                    >
                      <option value="rings">Rings</option>
                      <option value="necklaces">Necklaces</option>
                      <option value="earrings">Earrings</option>
                      <option value="bracelets">Bracelets</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Stock Count</label>
                    <input
                      type="number"
                      name="stock"
                      value={editFormData.stock}
                      onChange={handleEditChange}
                      className="w-full bg-luxury-bg border border-luxury-border/60 focus:border-luxury-gold text-gray-200 py-2 px-3 text-xs tracking-wider outline-none rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Metal / Material</label>
                    <input
                      type="text"
                      name="material"
                      value={editFormData.material}
                      onChange={handleEditChange}
                      className="w-full bg-luxury-bg border border-luxury-border/60 focus:border-luxury-gold text-gray-200 py-2 px-3 text-xs tracking-wider outline-none rounded-lg"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Weight</label>
                    <input
                      type="text"
                      name="weight"
                      value={editFormData.weight}
                      onChange={handleEditChange}
                      className="w-full bg-luxury-bg border border-luxury-border/60 focus:border-luxury-gold text-gray-200 py-2 px-3 text-xs tracking-wider outline-none rounded-lg"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold">Description</label>
                  <textarea
                    name="description"
                    rows="3"
                    value={editFormData.description}
                    onChange={handleEditChange}
                    className="w-full bg-luxury-bg border border-luxury-border/60 focus:border-luxury-gold text-gray-200 py-2 px-3 text-xs tracking-wider outline-none rounded-lg resize-none"
                  />
                </div>

                <div className="pt-4 border-t border-luxury-border/20 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="border border-luxury-border/55 text-gray-300 hover:text-luxury-gold hover:border-luxury-gold py-2.5 px-6 rounded text-xs uppercase tracking-widest transition-all font-sans"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-luxury-gold hover:bg-luxury-gold-dark text-black py-2.5 px-6 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300"
                  >
                    Update specifications
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
