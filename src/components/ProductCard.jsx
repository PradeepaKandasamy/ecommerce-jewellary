import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isFavorited = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="glass-container group overflow-hidden flex flex-col h-full hover:shadow-gold-lg transition-all duration-500"
    >
      <div className="relative aspect-square overflow-hidden bg-black/40">
        
        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute right-4 top-4 z-20 w-8 h-8 rounded-full bg-luxury-bg/75 backdrop-blur border border-luxury-border/30 flex items-center justify-center text-gray-400 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-300"
          aria-label="Add to Wishlist"
        >
          <Heart className={`w-4 h-4 transition-transform duration-300 ${isFavorited ? 'fill-luxury-gold text-luxury-gold scale-110' : 'text-gray-300'}`} />
        </button>

        {/* Dynamic Badge */}
        {product.isFeatured && (
          <span className="absolute left-4 top-4 z-20 bg-luxury-gold text-black text-[8px] uppercase tracking-widest font-sans font-semibold py-1 px-2.5 rounded">
            Elite Choice
          </span>
        )}
        {!product.inStock && (
          <span className="absolute left-4 top-4 z-20 bg-gray-900 text-gray-400 text-[8px] uppercase tracking-widest font-sans font-semibold py-1 px-2.5 rounded">
            Sold Out
          </span>
        )}

        {/* Product Image */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />

        {/* Hover Quick Actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 space-y-3 z-10">
          <div className="flex space-x-2">
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 bg-transparent hover:bg-white/10 text-white border border-white/20 hover:border-white rounded py-2 text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 flex items-center justify-center space-x-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </button>
            
            {product.inStock && (
              <button
                onClick={() => addToCart(product, 1)}
                className="w-10 h-10 bg-luxury-gold hover:bg-luxury-gold-dark text-black rounded flex items-center justify-center transition-colors duration-300"
                aria-label="Add to Cart"
              >
                <ShoppingBag className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Info details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-gray-500 font-sans">
            <span>{product.category}</span>
            <span className="flex items-center text-luxury-gold/80">
              <Star className="w-3 h-3 fill-luxury-gold/80 text-transparent mr-0.5" />
              {product.rating}
            </span>
          </div>
          
          <h3 className="text-sm font-sans font-semibold tracking-wider text-luxury-gold-light group-hover:text-luxury-gold transition-colors truncate">
            {product.name}
          </h3>
          
          <p className="text-[11px] text-gray-400 font-serif tracking-wide truncate">
            {product.tagline}
          </p>
        </div>

        <div className="flex justify-between items-center pt-4 mt-auto border-t border-gray-900/60">
          <span className="text-sm font-sans font-medium text-luxury-gold">
            ${product.price.toLocaleString()}
          </span>
          <button
            onClick={() => onQuickView(product)}
            className="text-[10px] text-gray-400 hover:text-luxury-gold uppercase tracking-widest font-sans font-medium transition-colors"
          >
            Explore →
          </button>
        </div>
      </div>
    </motion.div>
  );
};
