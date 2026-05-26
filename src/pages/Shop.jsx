import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Grid, Star, X, Sparkles, Filter, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { useWishlist } from '../context/WishlistContext';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Database States
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || 'all');
  const [materialFilter, setMaterialFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [showOnlyWishlist, setShowOnlyWishlist] = useState(searchParams.get('filter') === 'wishlist');
  
  const { wishlistItems } = useWishlist();

  // Load products from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*');

        if (error) throw error;

        if (data) {
          // Normalize schema objects (images arrays, fallback rating)
          const normalized = data.map(p => ({
            ...p,
            images: Array.isArray(p.images) ? p.images : (p.image ? [p.image] : []),
            rating: p.rating || 4.8,
            reviewCount: p.reviewCount || 15,
            inStock: p.stock > 0,
            specs: p.specs || {
              material: p.material || 'Solid Gold',
              purity: '18 Karat',
              weight: p.weight || '5.0g',
              origin: 'Atelier Certified'
            }
          }));
          setProductsList(normalized);
        }
      } catch (err) {
        console.error('[Supabase Shop Fetch] Error loading showroom:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Listen to searchParams changes
  useEffect(() => {
    const qSearch = searchParams.get('search');
    const qCat = searchParams.get('category');
    const qFilter = searchParams.get('filter');

    if (qSearch !== null) setSearchQuery(qSearch);
    if (qCat !== null) setCategoryFilter(qCat);
    if (qFilter === 'wishlist') setShowOnlyWishlist(true);
    else setShowOnlyWishlist(false);
  }, [searchParams]);

  // Handle resets
  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setMaterialFilter('all');
    setPriceRange('all');
    setSortBy('featured');
    setShowOnlyWishlist(false);
    setSearchParams({});
  };

  // Filter Logic in-memory
  const filteredProducts = productsList.filter((prod) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesName = prod.name.toLowerCase().includes(q);
      const matchesTagline = prod.tagline?.toLowerCase().includes(q) || false;
      const matchesDesc = prod.description?.toLowerCase().includes(q) || false;
      const matchesMaterial = prod.specs?.material?.toLowerCase().includes(q) || false;
      if (!matchesName && !matchesTagline && !matchesDesc && !matchesMaterial) return false;
    }

    if (categoryFilter !== 'all' && prod.category !== categoryFilter) return false;

    if (materialFilter !== 'all') {
      const mat = prod.specs?.material?.toLowerCase() || '';
      if (materialFilter === 'gold' && !mat.includes('gold')) return false;
      if (materialFilter === 'rose' && !mat.includes('rose')) return false;
      if (materialFilter === 'white' && !mat.includes('white')) return false;
      if (materialFilter === 'pearl' && !prod.specs?.stone?.toLowerCase().includes('pearl')) return false;
    }

    if (priceRange !== 'all') {
      if (priceRange === 'under-3000' && prod.price >= 3000) return false;
      if (priceRange === '3000-5000' && (prod.price < 3000 || prod.price > 5000)) return false;
      if (priceRange === 'over-5000' && prod.price <= 5000) return false;
    }

    if (showOnlyWishlist) {
      const isFav = wishlistItems.some(item => item.id === prod.id);
      if (!isFav) return false;
    }

    return true;
  });

  // Sorting Logic in-memory
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const categories = ['all', 'rings', 'necklaces', 'earrings', 'bracelets'];
  const materials = [
    { label: 'All Metals', value: 'all' },
    { label: 'Solid Gold', value: 'gold' },
    { label: 'Rose Gold', value: 'rose' },
    { label: 'White Gold', value: 'white' },
    { label: 'Cultured Pearl', value: 'pearl' }
  ];
  const priceRanges = [
    { label: 'All Prices', value: 'all' },
    { label: 'Under $3,000', value: 'under-3000' },
    { label: '$3,000 - $5,000', value: '3000-5000' },
    { label: 'Over $5,000', value: 'over-5000' }
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-[10px] tracking-[0.3em] uppercase text-luxury-gold font-sans font-semibold">The Haute Collections</span>
          <h1 className="text-3xl sm:text-5xl font-serif font-light text-luxury-gold-light uppercase">
            {showOnlyWishlist ? 'Your Private' : 'The Atelier'} <span className="font-semibold text-white">{showOnlyWishlist ? 'Wishlist' : 'Showroom'}</span>
          </h1>
          <div className="w-16 h-[1px] bg-luxury-gold mx-auto mt-2" />
        </div>

        {/* Filter bar */}
        <div className="glass-container p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-4 relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search collection, stone, material..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 pl-10 pr-4 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-gray-500 hover:text-luxury-gold"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="lg:col-span-5 flex flex-wrap gap-2 justify-start lg:justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setCategoryFilter(cat);
                    setSearchParams(prev => {
                      if (cat === 'all') prev.delete('category');
                      else prev.set('category', cat);
                      return prev;
                    });
                  }}
                  className={`py-1.5 px-3.5 rounded text-[10px] uppercase tracking-widest font-sans border transition-all duration-300 ${
                    categoryFilter === cat
                      ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-medium'
                      : 'border-luxury-border/20 text-gray-400 hover:border-luxury-gold/40'
                  }`}
                >
                  {cat === 'all' ? 'All Jewels' : cat}
                </button>
              ))}
            </div>

            <div className="lg:col-span-3 flex items-center justify-between lg:justify-end space-x-4">
              <button
                onClick={() => {
                  setShowOnlyWishlist(!showOnlyWishlist);
                  setSearchParams(prev => {
                    if (!showOnlyWishlist) prev.set('filter', 'wishlist');
                    else prev.delete('filter');
                    return prev;
                  });
                }}
                className={`py-1.5 px-3.5 rounded text-[10px] uppercase tracking-widest font-sans border flex items-center space-x-1.5 transition-all duration-300 ${
                  showOnlyWishlist 
                    ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-medium' 
                    : 'border-luxury-border/20 text-gray-400 hover:border-luxury-gold/40'
                }`}
              >
                <span>Wishlist ({wishlistItems.length})</span>
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-black/60 border border-luxury-border/30 focus:border-luxury-gold rounded text-[10px] uppercase tracking-widest text-gray-300 p-2 outline-none cursor-pointer transition-all"
              >
                <option value="featured" className="bg-luxury-card">Featured</option>
                <option value="price-low" className="bg-luxury-card">Price: Low to High</option>
                <option value="price-high" className="bg-luxury-card">Price: High to Low</option>
                <option value="rating" className="bg-luxury-card">Highly Rated</option>
                <option value="name" className="bg-luxury-card">A - Z Index</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-900 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-sans font-semibold">Metal / Material</label>
              <div className="flex flex-wrap gap-1.5">
                {materials.map((m) => (
                  <button
                    key={m.value}
                    onClick={() => setMaterialFilter(m.value)}
                    className={`py-1 px-2.5 rounded text-[9px] uppercase tracking-wider font-sans border transition-all duration-300 ${
                      materialFilter === m.value 
                        ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold' 
                        : 'border-luxury-border/10 text-gray-500 hover:border-luxury-gold/40'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gray-500 font-sans font-semibold">Investment Tier</label>
              <div className="flex flex-wrap gap-1.5">
                {priceRanges.map((pr) => (
                  <button
                    key={pr.value}
                    onClick={() => setPriceRange(pr.value)}
                    className={`py-1 px-2.5 rounded text-[9px] uppercase tracking-wider font-sans border transition-all duration-300 ${
                      priceRange === pr.value 
                        ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold' 
                        : 'border-luxury-border/10 text-gray-500 hover:border-luxury-gold/40'
                    }`}
                  >
                    {pr.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2 flex flex-col justify-end items-start lg:items-end">
              {(categoryFilter !== 'all' || materialFilter !== 'all' || priceRange !== 'all' || searchQuery || showOnlyWishlist) && (
                <button
                  onClick={handleResetFilters}
                  className="text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 border border-red-900/35 hover:border-red-400 py-1.5 px-4 rounded transition-all duration-300 flex items-center space-x-1.5"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear Atelier Filters</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="popLayout">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 space-y-4">
              <Loader2 className="w-9 h-9 text-luxury-gold animate-spin" />
              <p className="text-xs text-gray-400 font-serif tracking-[0.2em] uppercase">Opening the jewelry display registers...</p>
            </div>
          ) : sortedProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="glass-container py-24 px-6 text-center space-y-4 border border-luxury-border/20 max-w-xl mx-auto"
            >
              <Filter className="w-8 h-8 text-luxury-gold mx-auto opacity-70 animate-pulse-slow" />
              <h3 className="text-lg font-serif tracking-wider text-luxury-gold-light uppercase">No Jewels Match</h3>
              <p className="text-xs text-gray-500 font-serif max-w-sm mx-auto leading-relaxed">
                Adjust filters or searches to find standard jewelry masterpieces.
              </p>
              <button onClick={handleResetFilters} className="bg-luxury-gold text-black py-2 px-6 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all">
                Reset Filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {sortedProducts.map((prod) => (
                <motion.div key={prod.id} layout>
                  <ProductCard
                    product={prod}
                    onQuickView={(p) => setSelectedProduct(p)}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};
