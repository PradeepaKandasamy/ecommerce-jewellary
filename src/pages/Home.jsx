import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Sparkles, Shield, Star, ShieldCheck, Heart, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';

export const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*');

        if (error) throw error;

        if (data) {
          // Normalize names / images if array structure differs
          const normalized = data.map(p => ({
            ...p,
            images: Array.isArray(p.images) ? p.images : (p.image ? [p.image] : []),
            rating: p.rating || 4.8,
            reviewCount: p.reviewCount || 12,
            inStock: p.stock > 0,
            specs: p.specs || {
              material: p.material || 'Solid Gold',
              purity: '18 Karat',
              weight: p.weight || '5.0g',
              origin: 'Atelier Certified'
            }
          }));

          setFeatured(normalized.filter(p => p.is_featured || p.isFeatured).slice(0, 3));
          setTrending(normalized.filter(p => p.is_trending || p.isTrending).slice(0, 3));
        }
      } catch (err) {
        console.error('[Supabase Home Fetch] Failed:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeProducts();
  }, []);

  const collections = [
    {
      name: 'Rings',
      tagline: 'Timeless Solitaires & Bands',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80',
      path: '/shop?category=rings'
    },
    {
      name: 'Necklaces',
      tagline: 'Celestial Emeralds & Pendants',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80',
      path: '/shop?category=necklaces'
    },
    {
      name: 'Bracelets',
      tagline: 'Structured Cuffs & Nodes',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&auto=format&fit=crop&q=80',
      path: '/shop?category=bracelets'
    }
  ];

  return (
    <div className="relative overflow-hidden pt-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-6 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-bg via-luxury-bg/70 to-transparent z-10" />
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src="https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=1600&auto=format&fit=crop&q=80"
            alt="Lustra Luxury Hero"
            className="w-full h-full object-cover object-center opacity-85 scale-105"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-left">
            
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center space-x-2 border border-luxury-border bg-luxury-gold/5 px-3 py-1 rounded-full text-xs text-luxury-gold tracking-widest font-sans uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE EXCLUSIVE SOLITAIRE DEBUT</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-wider font-light text-luxury-gold-light leading-tight"
            >
              Cinematic <br className="hidden sm:inline" />
              <span className="font-semibold text-white gold-text-glow">Elite Elegance</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-sm sm:text-base text-gray-400 font-serif leading-relaxed max-w-xl"
            >
              Forging conflict-free diamonds, certified South Sea pearls, and solid 18-karat gold into breathtaking expressions of luxury. Handcrafted inside Antwerp's legendary workshops for the discerning few.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 pt-4"
            >
              <Link
                to="/shop"
                className="bg-luxury-gold hover:bg-luxury-gold-dark text-black px-8 py-3 rounded text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-gold gold-shimmer text-center"
              >
                Explore The Collection
              </Link>
              <Link
                to="/contact"
                className="border border-luxury-border hover:border-luxury-gold text-white hover:text-luxury-gold px-8 py-3 rounded text-xs uppercase tracking-widest transition-all duration-300 text-center"
              >
                Bespoke Consultations
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TRUST SIGNALS */}
      <section className="bg-black/90 py-10 border-y border-luxury-border/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <span className="text-xl font-serif text-luxury-gold font-medium">100%</span>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Ethically Sourced</p>
          </div>
          <div className="space-y-1">
            <span className="text-xl font-serif text-luxury-gold font-medium">GIA</span>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Certified Diamonds</p>
          </div>
          <div className="space-y-1">
            <span className="text-xl font-serif text-luxury-gold font-medium">Free</span>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Insured Shipping</p>
          </div>
          <div className="space-y-1">
            <span className="text-xl font-serif text-luxury-gold font-medium">Lifetime</span>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Atelier Guarantee</p>
          </div>
        </div>
      </section>

      {/* 3. CURATED CATEGORIES */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-sans font-semibold">The Atelier Categories</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-luxury-gold-light uppercase">
            Curated <span className="font-semibold text-white">Collections</span>
          </h2>
          <div className="w-20 h-[1px] bg-luxury-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((coll, idx) => (
            <motion.div
              key={coll.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="glass-container relative group overflow-hidden h-[400px] flex flex-col justify-end p-8 hover:shadow-gold transition-all duration-500 border border-luxury-border/20"
            >
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 transition-colors duration-500 group-hover:bg-black/60" />
                <img
                  src={coll.image}
                  alt={coll.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-20 space-y-3">
                <h3 className="text-xl font-serif font-semibold text-white group-hover:text-luxury-gold transition-colors">
                  {coll.name}
                </h3>
                <p className="text-xs text-gray-400 font-serif">{coll.tagline}</p>
                <Link
                  to={coll.path}
                  className="inline-flex items-center space-x-1.5 text-xs text-luxury-gold font-semibold font-sans uppercase tracking-widest pt-2 group-hover:underline"
                >
                  <span>Acquire</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. BRAND STORY */}
      <section className="py-24 bg-black/40 border-y border-luxury-border/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6 text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-sans font-semibold">The Lustra Manifesto</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-luxury-gold-light uppercase leading-tight">
              An Ancestry of <br />
              <span className="font-semibold text-white">Supreme Craftsmanship</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-serif leading-relaxed">
              Established inside Antwerp, Belgium, Lustra was born from a singular pursuit: to sculpt diamonds and gold into forms that capture raw celestial brilliance. Every ring, cuff, and emerald drop is an individual masterpiece, undergoing hundred-hour processes by multi-generational master smiths.
            </p>
            <p className="text-xs sm:text-sm text-gray-400 font-serif leading-relaxed">
              We pledge eternal fidelity to conflict-free practices. We trace every raw stone from certified, ethical mines in Colombia, Western Australia, and Africa, ensuring respect for the earth and the communities that nurture these geologic treasures.
            </p>
            <div className="pt-4">
              <Link
                to="/about"
                className="border-b border-luxury-gold text-luxury-gold pb-1 text-xs uppercase tracking-widest font-sans font-semibold hover:text-luxury-gold-light hover:border-luxury-gold-light transition-colors"
              >
                Our Legacy Narrative →
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 border border-luxury-border/30 rounded z-0" />
            <div className="absolute inset-0 bg-luxury-gold/5 rounded z-10" />
            <img
              src="https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&auto=format&fit=crop&q=80"
              alt="Bespoke jewelry making"
              className="relative z-10 rounded border border-luxury-border/25 shadow-gold-lg w-full h-[450px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. TRENDING SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-sans font-semibold">The Seasonal Curations</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-luxury-gold-light uppercase">
            Trending <span className="font-semibold text-white">Masterpieces</span>
          </h2>
          <div className="w-20 h-[1px] bg-luxury-gold mx-auto mt-2" />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <Loader2 className="w-8 h-8 text-luxury-gold animate-spin" />
            <p className="text-xs text-gray-500 font-serif tracking-widest uppercase">Consulting Showroom registers...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {trending.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onQuickView={(p) => setSelectedProduct(p)}
              />
            ))}
          </div>
        )}
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-24 bg-black/80 border-t border-luxury-border/10">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-sans font-semibold">Bespoke Testimonials</span>
          
          <div className="relative">
            <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-7xl text-luxury-gold/15 font-serif">“</span>
            <p className="text-base sm:text-lg text-gray-300 font-serif leading-relaxed italic relative z-10">
              "Lustra is not simply jewelry; it is wearable sculpture. The diamond fire of my Aura Solitaire catches light with an intensity that GIA certifications alone cannot describe. The personal atelier shopping experience was absolutely elite."
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="text-xs uppercase tracking-widest text-luxury-gold font-sans font-semibold">Lady Isabella Montgomery</h4>
            <p className="text-[10px] text-gray-500 font-serif uppercase tracking-widest">Geneva, Switzerland</p>
          </div>
          
          <div className="flex justify-center items-center space-x-1 text-luxury-gold">
            <Star className="w-4 h-4 fill-current text-transparent" />
            <Star className="w-4 h-4 fill-current text-transparent" />
            <Star className="w-4 h-4 fill-current text-transparent" />
            <Star className="w-4 h-4 fill-current text-transparent" />
            <Star className="w-4 h-4 fill-current text-transparent" />
          </div>
        </div>
      </section>

      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};
