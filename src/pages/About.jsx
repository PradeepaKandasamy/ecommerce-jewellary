import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, ShieldCheck, Heart, Sparkles, Gem } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About = () => {
  const tenets = [
    {
      icon: <Gem className="w-6 h-6 text-luxury-gold" />,
      title: "Sovereign Craftsmanship",
      desc: "Every setting undergoes a hundred-hour process of precision sculpting. Our smiths represent generations of European jewelry expertise, blending historic techniques with state-of-the-art detailing."
    },
    {
      icon: <Compass className="w-6 h-6 text-luxury-gold" />,
      title: "Ethical Custodianship",
      desc: "Every diamond, emerald, and South Sea pearl is conflict-free and Antwerp certified. We trace each gemstone from responsible mines to ensure carbon neutrality and absolute community respect."
    },
    {
      icon: <Award className="w-6 h-6 text-luxury-gold" />,
      title: "The Lifetime Promise",
      desc: "Our bond does not end at checkout. Every Lustra purchase carries standard boutique cleaning, professional ultrasonic washing, resizing support, and lifetime certified authenticity."
    }
  ];

  return (
    <div className="relative pt-20 overflow-hidden font-sans">
      
      {/* Cinematic Header Banner */}
      <section className="relative min-h-[50vh] flex items-center justify-center py-20 px-6 overflow-hidden border-b border-luxury-border/10">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-luxury-bg/40 to-luxury-bg z-10" />
          <img
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1600&auto=format&fit=crop&q=80"
            alt="Crafting luxury diamonds"
            className="w-full h-full object-cover scale-105 opacity-80"
          />
        </div>

        <div className="relative z-10 text-center max-w-3xl space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 border border-luxury-border bg-luxury-gold/5 px-3 py-1 rounded-full text-[10px] text-luxury-gold tracking-widest uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR LEGACY & MANIFESTO</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-6xl font-serif font-light text-luxury-gold-light uppercase tracking-wider leading-tight"
          >
            The Art of <span className="font-semibold text-white">Lustra</span>
          </motion.h1>
          <div className="w-16 h-[1px] bg-luxury-gold mx-auto" />
        </div>
      </section>

      {/* Main Narrative Split Column */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Narrative Text */}
        <div className="space-y-6 text-left">
          <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-sans font-semibold">Chapter I: The Antwerp Genesis</span>
          <h2 className="text-3xl font-serif text-white uppercase font-light">
            A Heritage Born in <span className="text-luxury-gold-light font-semibold">Fire & Gold</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 font-serif leading-relaxed">
            Forged in 1978 within the diamond quarter of Antwerp, Belgium, Lustra began as a private family workshop catering exclusively to European nobility. Our founder, Arthur Lustra, believed that a gemstone was not merely jewelry, but a captured ray of cosmic fire meant to tell a story of sovereign romance.
          </p>
          <p className="text-xs sm:text-sm text-gray-400 font-serif leading-relaxed">
            Today, Lustra has expanded into premier salons in Geneva, Mumbai, and New York. While our horizons have grown, our core philosophy remains unchanged. We do not mass-produce; we limit our curations to select handcrafted pieces annually, ensuring that each acquisition remains standard, timeless, and completely unique.
          </p>
          <div className="flex pt-4 space-x-4">
            <Link
              to="/shop"
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-black px-6 py-3 rounded text-[10px] uppercase tracking-widest font-semibold font-sans transition-all shadow-gold gold-shimmer"
            >
              Browse Salon
            </Link>
            <Link
              to="/contact"
              className="border border-luxury-border hover:border-luxury-gold text-white hover:text-luxury-gold px-6 py-3 rounded text-[10px] uppercase tracking-widest font-sans transition-all"
            >
              Custom Commissions
            </Link>
          </div>
        </div>

        {/* Narrative Image display with overlays */}
        <div className="relative">
          <div className="absolute -inset-4 border border-luxury-border/20 rounded z-0" />
          <div className="absolute inset-0 bg-luxury-gold/5 z-10" />
          <img
            src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&auto=format&fit=crop&q=80"
            alt="Gold diamond ring in showcase"
            className="relative z-10 rounded border border-luxury-border/30 shadow-gold-lg w-full h-[400px] object-cover"
          />
        </div>
      </section>

      {/* Tenets section */}
      <section className="py-24 bg-black/60 border-y border-luxury-border/10">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-sans font-semibold">Our Principles</span>
            <h3 className="text-2xl font-serif text-white uppercase font-light">The Pillars of Our <span className="text-luxury-gold-light font-semibold">Salons</span></h3>
            <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {tenets.map((ten, idx) => (
              <motion.div
                key={ten.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="glass-container p-8 space-y-5 hover:border-luxury-gold/30 hover:shadow-gold transition-all duration-300 text-left"
              >
                <div className="w-12 h-12 rounded-full border border-luxury-border/30 bg-luxury-card flex items-center justify-center shadow">
                  {ten.icon}
                </div>
                <h4 className="text-sm font-sans font-semibold uppercase tracking-wider text-luxury-gold-light">{ten.title}</h4>
                <p className="text-xs text-gray-500 font-serif leading-relaxed">{ten.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Crafting Process Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-3">
          <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-sans font-semibold">Behind The Glass</span>
          <h3 className="text-2xl font-serif text-white uppercase font-light">The Alchemy of <span className="text-luxury-gold-light font-semibold">Creation</span></h3>
          <div className="w-12 h-[1px] bg-luxury-gold mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="space-y-4 text-left">
            <div className="h-64 rounded border border-luxury-border/20 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80" 
                alt="Gemstone Selection" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h4 className="text-xs uppercase tracking-widest text-luxury-gold font-sans font-semibold">Phase I: Geological Curation</h4>
            <p className="text-xs text-gray-500 font-serif leading-relaxed">
              Our specialists travel globally to inspect raw conflict-free stones under microscopic standard lenses, selecting only the top 1% for luster, purity, and saturation.
            </p>
          </div>

          <div className="space-y-4 text-left">
            <div className="h-64 rounded border border-luxury-border/20 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop&q=80" 
                alt="Metallurgy" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h4 className="text-xs uppercase tracking-widest text-luxury-gold font-sans font-semibold">Phase II: Metallurgy & Forge</h4>
            <p className="text-xs text-gray-500 font-serif leading-relaxed">
              Solid 18-karat golds are refined and cast inside pressurized inert gas environments, preventing any molecular impurities from dulling the metallic shine.
            </p>
          </div>

          <div className="space-y-4 text-left">
            <div className="h-64 rounded border border-luxury-border/20 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80" 
                alt="Micro-Polishing" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h4 className="text-xs uppercase tracking-widest text-luxury-gold font-sans font-semibold">Phase III: Atelier Appraisal</h4>
            <p className="text-xs text-gray-500 font-serif leading-relaxed">
              Each gemstone setting is checked by a master jeweler before undergoing double-tier ultrasonic micro-polishing to achieve Lustra's signature high-gloss mirror finish.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};
