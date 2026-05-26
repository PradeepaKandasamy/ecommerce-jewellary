import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Star, ShoppingBag, CreditCard, ChevronDown, Check, 
  Truck, Award, ShieldCheck, Heart, ArrowLeft, Send, Loader2
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // States
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState('18k Yellow Gold');
  const [selectedSize, setSelectedSize] = useState('7');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [isAdded, setIsAdded] = useState(false);

  // Review States
  const [reviewsList, setReviewsList] = useState([]);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  // Fetch product data & reviews
  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        // 1. Fetch product
        const { data: prodData, error: prodError } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .maybeSingle();

        if (prodError) throw prodError;

        if (prodData) {
          const normalizedProd = {
            ...prodData,
            images: Array.isArray(prodData.images) ? prodData.images : (prodData.image ? [prodData.image] : []),
            rating: prodData.rating || 4.9,
            reviewCount: prodData.reviewCount || 10,
            inStock: prodData.stock > 0,
            specs: prodData.specs || {
              material: prodData.material || 'Solid Gold',
              purity: '18 Karat',
              stone: 'Brilliant Cut Accent',
              carat: '1.25 ct',
              weight: prodData.weight || '5.5g',
              origin: 'Ethically Sourced'
            }
          };
          setProduct(normalizedProd);
          setSelectedImage(0);
          setQuantity(1);

          if (normalizedProd.category === 'rings') setSelectedSize('7');
          else if (normalizedProd.category === 'bracelets') setSelectedSize('Standard');
          else setSelectedSize('18 Inch');

          // 2. Fetch reviews
          const { data: revData, error: revError } = await supabase
            .from('reviews')
            .select('*')
            .eq('product_id', id)
            .order('created_at', { ascending: false });

          if (revError) throw revError;
          setReviewsList(revData || []);

          // 3. Fetch related
          const { data: relData, error: relError } = await supabase
            .from('products')
            .select('*')
            .eq('category', normalizedProd.category)
            .limit(4);

          if (relError) throw relError;
          
          const filteredRel = (relData || [])
            .filter(p => p.id !== id)
            .slice(0, 3)
            .map(p => ({
              ...p,
              images: Array.isArray(p.images) ? p.images : (p.image ? [p.image] : []),
              rating: p.rating || 4.8,
              inStock: p.stock > 0
            }));
          
          setRelatedProducts(filteredRel);
        } else {
          setProduct(null);
        }
      } catch (err) {
        console.error('[Supabase Product Fetch] Failed to load details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
    setReviewSubmitted(false);
    setNewAuthor('');
    setNewComment('');
    setNewRating(5);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center space-y-4 pt-28">
        <Loader2 className="w-9 h-9 text-luxury-gold animate-spin" />
        <p className="text-xs text-gray-500 font-serif tracking-[0.2em] uppercase">Summoning jeweler ledger registers...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center space-y-6 pt-28">
        <h2 className="text-2xl font-serif text-luxury-gold-light uppercase tracking-wider">Acquisition Not Found</h2>
        <p className="text-xs text-gray-500 font-serif max-w-sm">This specific jewelry masterpiece does not exist in our Antwerp registers.</p>
        <Link to="/shop" className="bg-luxury-gold text-black py-2 px-6 rounded text-xs uppercase tracking-widest font-sans font-semibold">
          Return to Showroom
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedMaterial);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize, selectedMaterial);
    navigate('/checkout');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (newAuthor.trim() && newComment.trim()) {
      try {
        const payload = {
          product_id: product.id,
          author_name: newAuthor,
          rating: newRating,
          comment: newComment,
          created_at: new Date().toISOString()
        };

        const { data, error } = await supabase
          .from('reviews')
          .insert(payload)
          .select()
          .single();

        if (error) throw error;

        // Update UI locally
        const normalizedReview = {
          id: data?.id || `rev-user-${Date.now()}`,
          author: newAuthor,
          author_name: newAuthor,
          rating: newRating,
          comment: newComment,
          date: new Date().toISOString().split('T')[0]
        };

        setReviewsList(prev => [normalizedReview, ...prev]);
        setReviewSubmitted(true);
      } catch (err) {
        console.error('[Supabase Submit Appraisal] Failed:', err);
      }
    }
  };

  const isFavorited = isInWishlist(product.id);

  const materials = ['18k Yellow Gold', '18k White Gold', '18k Rose Gold', '950 Platinum'];
  const sizes = product.category === 'rings' 
    ? ['6', '7', '8', '9'] 
    : product.category === 'bracelets' 
      ? ['Standard', 'Custom Fit'] 
      : ['16 Inch', '18 Inch', '20 Inch'];

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Back Link */}
        <Link to="/shop" className="inline-flex items-center space-x-1.5 text-xs text-gray-400 hover:text-luxury-gold uppercase tracking-widest font-sans font-medium transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Showroom</span>
        </Link>

        {/* Core Detail layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Image Showcase */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-square overflow-hidden rounded-xl border border-luxury-border/30 bg-black/30">
              <img
                src={product.images[selectedImage] || product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-300"
              />
              
              {product.isFeatured && (
                <span className="absolute left-6 top-6 bg-luxury-gold text-black text-[9px] uppercase tracking-widest font-sans font-semibold py-1 px-3 rounded shadow">
                  Bespoke Choice
                </span>
              )}
            </div>

            {/* Thumbs Gallery */}
            {product.images.length > 1 && (
              <div className="flex space-x-3 justify-center">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border transition-all duration-300 ${
                      selectedImage === index ? 'border-luxury-gold scale-105 shadow-gold' : 'border-luxury-border/20 hover:border-luxury-gold/50'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Information Panel */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              <div className="space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-gray-500 font-sans font-semibold">{product.category}</span>
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="w-9 h-9 rounded-full bg-luxury-card border border-luxury-border/20 flex items-center justify-center text-gray-400 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-300"
                    aria-label="Add to Wishlist"
                  >
                    <Heart className={`w-4 h-4 transition-transform duration-300 ${isFavorited ? 'fill-luxury-gold text-luxury-gold scale-110' : 'text-gray-300'}`} />
                  </button>
                </div>
                <h1 className="text-3xl sm:text-4xl font-serif font-semibold tracking-wider text-luxury-gold-light uppercase">
                  {product.name}
                </h1>
                <p className="text-sm text-luxury-gold font-serif italic tracking-wide">{product.tagline}</p>
              </div>

              {/* Price & Star Reviews */}
              <div className="flex items-center justify-between pb-6 border-b border-gray-900">
                <span className="text-2xl font-sans font-medium text-luxury-gold">
                  ${Number(product.price).toLocaleString()}
                </span>
                
                <div className="flex items-center text-xs text-gray-400">
                  <span className="flex items-center text-luxury-gold mr-2">
                    <Star className="w-4 h-4 fill-luxury-gold text-transparent mr-0.5" />
                    {product.rating}
                  </span>
                  <span>({reviewsList.length} reviews)</span>
                </div>
              </div>

              {/* Metals selection */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-sans font-medium">1. Choose Atelier Precious Metal:</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {materials.map((mat) => (
                    <button
                      key={mat}
                      onClick={() => setSelectedMaterial(mat)}
                      className={`py-2 px-3 rounded text-[10px] uppercase tracking-wider font-sans border transition-all duration-300 ${
                        selectedMaterial === mat 
                          ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-medium' 
                          : 'border-luxury-border/20 text-gray-500 hover:border-luxury-gold/40'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size selection */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-gray-400 font-sans font-medium">
                  <label>2. Select Boutique Sizing:</label>
                </div>
                <div className="flex space-x-2">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-10 h-10 rounded-full text-xs font-sans border flex items-center justify-center transition-all duration-300 ${
                        selectedSize === sz 
                          ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-medium' 
                          : 'border-luxury-border/20 text-gray-500 hover:border-luxury-gold/40'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              {product.inStock && (
                <div className="flex items-center space-x-4 pt-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-sans font-medium">3. Quantity:</label>
                  <div className="flex items-center border border-luxury-border rounded h-10 px-3.5 space-x-4">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-gray-400 hover:text-luxury-gold text-lg"
                    >
                      -
                    </button>
                    <span className="text-xs text-gray-200 font-sans w-6 text-center">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="text-gray-400 hover:text-luxury-gold text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-6 border-t border-gray-900">
              {product.inStock ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={isAdded}
                    className={`py-3.5 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 flex items-center justify-center space-x-2 border border-luxury-border ${
                      isAdded 
                        ? 'bg-green-600 text-white border-transparent' 
                        : 'bg-transparent text-white hover:bg-white/5 hover:border-luxury-gold'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{isAdded ? '✓ Added to Bag' : 'Add to Bag'}</span>
                  </button>
                  
                  <button
                    onClick={handleBuyNow}
                    className="bg-luxury-gold hover:bg-luxury-gold-dark text-black py-3.5 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 gold-shimmer flex items-center justify-center space-x-2"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Buy Masterpiece Now</span>
                  </button>
                </div>
              ) : (
                <button
                  disabled
                  className="w-full bg-gray-900 text-gray-500 py-3.5 rounded text-xs uppercase tracking-widest font-sans font-semibold cursor-not-allowed"
                >
                  Sold Out / Out of Stock
                </button>
              )}
            </div>

            {/* Accordion Tabs */}
            <div className="glass-container p-4 space-y-4">
              <div className="flex border-b border-gray-900/60 pb-2 text-[10px] uppercase tracking-widest font-sans font-semibold">
                <button 
                  onClick={() => setActiveTab('details')}
                  className={`flex-1 text-center pb-1 transition-colors ${activeTab === 'details' ? 'text-luxury-gold border-b border-luxury-gold' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  Description
                </button>
                <button 
                  onClick={() => setActiveTab('specs')}
                  className={`flex-1 text-center pb-1 transition-colors ${activeTab === 'specs' ? 'text-luxury-gold border-b border-luxury-gold' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  Specifications
                </button>
                <button 
                  onClick={() => setActiveTab('shipping')}
                  className={`flex-1 text-center pb-1 transition-colors ${activeTab === 'shipping' ? 'text-luxury-gold border-b border-luxury-gold' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  Delivery & Care
                </button>
              </div>

              <div className="text-xs text-gray-400 font-serif leading-relaxed min-h-[90px] pt-1">
                {activeTab === 'details' && (
                  <p>{product.description}</p>
                )}
                
                {activeTab === 'specs' && (
                  <div className="grid grid-cols-2 gap-y-2 text-[11px] font-sans">
                    <div className="text-gray-500 uppercase tracking-wider">Metal Finish</div>
                    <div className="text-gray-200">{product.specs.material} ({product.specs.purity || '18 Karat'})</div>
                    <div className="text-gray-500 uppercase tracking-wider">Core Gemstone</div>
                    <div className="text-gray-200">{product.specs.stone || 'None'}</div>
                    <div className="text-gray-500 uppercase tracking-wider">Carat Spec</div>
                    <div className="text-gray-200">{product.specs.carat || 'N/A'}</div>
                    <div className="text-gray-500 uppercase tracking-wider">Craft Weight</div>
                    <div className="text-gray-200">{product.specs.weight}</div>
                    <div className="text-gray-500 uppercase tracking-wider">Origin Trace</div>
                    <div className="text-gray-200">{product.specs.origin}</div>
                  </div>
                )}

                {activeTab === 'shipping' && (
                  <div className="space-y-2">
                    <p>• <strong>Complimentary Shipping:</strong> Fully insured standard overnight courier transit within carbon-neutral presentation cases.</p>
                    <p>• <strong>Lifetime Service:</strong> Complimentary annual diamond checking, custom ultrasonic bubble cleaning, and professional metal re-polishing at any worldwide atelier.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Reviews Section */}
        <section className="border-t border-gray-900 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-7 space-y-6 text-left">
              <h3 className="text-xl font-serif text-luxury-gold-light uppercase tracking-wider mb-6">Client Appraisals ({reviewsList.length})</h3>
              
              {reviewsList.length === 0 ? (
                <p className="text-xs text-gray-500 font-serif">Be the first to appraisal this spectacular jewelry masterpiece.</p>
              ) : (
                <div className="space-y-6">
                  {reviewsList.map((rev) => (
                    <div key={rev.id} className="border-b border-gray-900 pb-5 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-luxury-gold-light tracking-wide">{rev.author_name || rev.author}</span>
                        <div className="flex items-center text-luxury-gold">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3 h-3 ${i < rev.rating ? 'fill-luxury-gold text-transparent' : 'text-gray-800'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-600 font-serif block">{new Date(rev.created_at || rev.date).toLocaleDateString()}</span>
                      <p className="text-xs text-gray-400 font-serif leading-relaxed italic font-light">"{rev.comment}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Write a review form */}
            <div className="lg:col-span-5">
              <div className="glass-container p-6 space-y-5 text-left">
                <h4 className="text-sm font-sans font-semibold uppercase tracking-widest text-luxury-gold-light">Submit Atelier Appraisal</h4>
                
                {reviewSubmitted ? (
                  <div className="bg-luxury-gold/5 border border-luxury-gold/25 p-4 rounded text-xs text-center text-luxury-gold font-serif">
                    ✓ Appraisal submitted successfully and is live on the boutique showrooms. Thank you!
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Signature Name:</label>
                      <input
                        type="text"
                        placeholder="e.g. Countess Sterling"
                        value={newAuthor}
                        onChange={(e) => setNewAuthor(e.target.value)}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Select Rating:</label>
                      <select
                        value={newRating}
                        onChange={(e) => setNewRating(Number(e.target.value))}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-widest outline-none text-gray-200 transition-all font-sans bg-black"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (Exquisite - 5 Star)</option>
                        <option value={4}>⭐⭐⭐⭐ (Superb - 4 Star)</option>
                        <option value={3}>⭐⭐⭐ (Fair - 3 Star)</option>
                        <option value={2}>⭐⭐ (Average - 2 Star)</option>
                        <option value={1}>⭐ (Unacceptable - 1 Star)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Your Review Appraisal:</label>
                      <textarea
                        rows={4}
                        placeholder="Describe the gemstone luster, band weight, and craftsmanship..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-black py-2.5 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 flex items-center justify-center space-x-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Appraisal</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* Related */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-gray-900 pt-16">
            <div className="text-center space-y-3 mb-10">
              <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-sans font-semibold">Perfect Accompaniments</span>
              <h3 className="text-2xl font-serif text-white uppercase">Related <span className="text-luxury-gold-light font-semibold">Masterpieces</span></h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {relatedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onQuickView={(p) => navigate(`/product/${p.id}`)}
                />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
