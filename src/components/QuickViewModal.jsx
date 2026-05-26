import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Star, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export const QuickViewModal = ({ product, onClose }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('7');
  const [selectedMaterial, setSelectedMaterial] = useState('18k Yellow Gold');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedMaterial);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
    onClose();
  };

  const sizes = product.category === 'rings' 
    ? ['6', '7', '8', '9'] 
    : product.category === 'bracelets' 
      ? ['Standard', 'Custom Fit'] 
      : ['16 Inch', '18 Inch', '20 Inch'];

  const materials = ['18k Yellow Gold', '18k White Gold', '18k Rose Gold', '950 Platinum'];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-4xl bg-luxury-card border border-luxury-border rounded-xl shadow-gold-lg overflow-hidden z-10 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-20 text-gray-400 hover:text-luxury-gold p-1 bg-black/50 rounded-full border border-luxury-border/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Images */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-4 border-b md:border-b-0 md:border-r border-luxury-border/20 bg-black/20">
            <div className="relative aspect-square overflow-hidden rounded border border-luxury-border/25">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>
            
            {/* Gallery */}
            <div className="flex space-x-2.5 overflow-x-auto pb-1 justify-center">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-14 h-14 rounded overflow-hidden border transition-all duration-300 ${
                    selectedImage === index ? 'border-luxury-gold scale-105 shadow-gold' : 'border-luxury-border/30 hover:border-luxury-gold/50'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="p-6 md:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="text-[10px] tracking-[0.25em] uppercase font-sans text-gray-500 font-semibold">{product.category}</span>
                <h2 className="text-xl md:text-2xl font-serif font-semibold tracking-wider text-luxury-gold-light">
                  {product.name}
                </h2>
                <p className="text-xs text-luxury-gold font-serif italic tracking-wide">{product.tagline}</p>
              </div>

              {/* Price & Rating */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-900">
                <span className="text-xl font-sans font-medium text-luxury-gold">
                  ${product.price.toLocaleString()}
                </span>
                <div className="flex items-center text-xs text-gray-400">
                  <span className="flex items-center text-luxury-gold mr-1.5">
                    <Star className="w-3.5 h-3.5 fill-luxury-gold text-transparent mr-0.5" />
                    {product.rating}
                  </span>
                  <span>({product.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-400 font-serif leading-relaxed">
                {product.description.slice(0, 180)}...
              </p>

              {/* Metal selection */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-sans font-medium">Configure Metal:</label>
                <div className="grid grid-cols-2 gap-2">
                  {materials.slice(0, 3).map((mat) => (
                    <button
                      key={mat}
                      onClick={() => setSelectedMaterial(mat)}
                      className={`py-1.5 px-3 rounded text-[10px] uppercase tracking-wider font-sans border transition-all duration-300 ${
                        selectedMaterial === mat 
                          ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold' 
                          : 'border-luxury-border/30 text-gray-400 hover:border-luxury-gold/50'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size selection */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-gray-400 font-sans font-medium">
                  <label>Select Size:</label>
                </div>
                <div className="flex space-x-2">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-9 h-9 rounded-full text-xs font-sans border flex items-center justify-center transition-all duration-300 ${
                        selectedSize === sz 
                          ? 'border-luxury-gold bg-luxury-gold/5 text-luxury-gold' 
                          : 'border-luxury-border/30 text-gray-400 hover:border-luxury-gold/50'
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
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-sans font-medium">Quantity:</label>
                  <div className="flex items-center border border-luxury-border rounded h-9 px-2 space-x-3">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-gray-400 hover:text-luxury-gold p-1"
                    >
                      -
                    </button>
                    <span className="text-xs text-gray-200 font-sans w-5 text-center">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="text-gray-400 hover:text-luxury-gold p-1"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-6 mt-6 border-t border-gray-900">
              {product.inStock ? (
                <button
                  onClick={handleAddToCart}
                  disabled={added}
                  className={`w-full py-3 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                    added 
                      ? 'bg-green-600 text-white' 
                      : 'bg-luxury-gold hover:bg-luxury-gold-dark text-black gold-shimmer'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{added ? '✓ Item In Bag' : 'Add to Atelier Bag'}</span>
                </button>
              ) : (
                <button
                  disabled
                  className="w-full bg-gray-900 text-gray-500 py-3 rounded text-xs uppercase tracking-widest font-sans font-semibold cursor-not-allowed"
                >
                  Sold Out / Out of Stock
                </button>
              )}

              <button
                onClick={handleViewDetails}
                className="w-full text-center border border-luxury-border hover:border-luxury-gold text-gray-300 hover:text-luxury-gold py-2.5 rounded text-xs uppercase tracking-widest font-sans transition-all duration-300"
              >
                View Full Details
              </button>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-900/60 text-[9px] text-gray-500 font-serif">
              <span className="flex items-center"><Truck className="w-3.5 h-3.5 mr-1 text-luxury-gold/75" /> Complimentary Delivery</span>
              <span className="flex items-center"><ShieldCheck className="w-3.5 h-3.5 mr-1 text-luxury-gold/75" /> Certificate of Authenticity</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
