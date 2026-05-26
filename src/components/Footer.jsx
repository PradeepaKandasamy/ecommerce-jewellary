import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Compass, Award, ShieldCheck, RefreshCw } from 'lucide-react';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const footerLinks = {
    collections: [
      { name: 'All Jewels', path: '/shop' },
      { name: 'Aura Solitaires', path: '/shop?category=rings' },
      { name: 'Elysian Emeralds', path: '/shop?category=necklaces' },
      { name: 'South Sea Pearls', path: '/shop?category=earrings' },
      { name: 'Helios Cuffs', path: '/shop?category=bracelets' },
    ],
    boutique: [
      { name: 'Bespoke Services', path: '/contact' },
      { name: 'Atelier Story', path: '/about' },
      { name: 'Sustainable Mining', path: '/about' },
      { name: 'Atelier Finder', path: '/contact' },
      { name: 'Bespoke Booking', path: '/contact' },
    ],
    legal: [
      { name: 'Privacy Policy', path: '#' },
      { name: 'Terms of Sale', path: '#' },
      { name: 'GIA Diamond Grading', path: '#' },
      { name: 'Lifetime Guarantee', path: '#' },
    ]
  };

  return (
    <footer className="bg-black border-t border-luxury-border/30 pt-20 pb-10 text-gray-400 font-sans tracking-wide">
      
      {/* Trust Elements */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 pb-16 border-b border-gray-900 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start space-y-3">
          <Compass className="w-6 h-6 text-luxury-gold" />
          <h4 className="text-xs uppercase font-semibold text-luxury-gold-light tracking-widest">Global Insured Shipping</h4>
          <p className="text-[11px] text-gray-500 max-w-xs">Fully insured luxury transport directly to your doorstep in secure, unmarked outer packaging.</p>
        </div>
        <div className="flex flex-col items-center md:items-start space-y-3">
          <Award className="w-6 h-6 text-luxury-gold" />
          <h4 className="text-xs uppercase font-semibold text-luxury-gold-light tracking-widest">Antwerp Certified Stones</h4>
          <p className="text-[11px] text-gray-500 max-w-xs">Every diamond over 0.5 carats includes standard grading credentials from the GIA laboratory.</p>
        </div>
        <div className="flex flex-col items-center md:items-start space-y-3">
          <ShieldCheck className="w-6 h-6 text-luxury-gold" />
          <h4 className="text-xs uppercase font-semibold text-luxury-gold-light tracking-widest">Secured Transactions</h4>
          <p className="text-[11px] text-gray-500 max-w-xs">Dual layer tokenized checkout utilizing standard industry-grade Razorpay credentials.</p>
        </div>
        <div className="flex flex-col items-center md:items-start space-y-3">
          <RefreshCw className="w-6 h-6 text-luxury-gold" />
          <h4 className="text-xs uppercase font-semibold text-luxury-gold-light tracking-widest">Atelier Returns</h4>
          <p className="text-[11px] text-gray-500 max-w-xs">Enjoy bespoke cleaning, professional polishing, and standard resizing under our boutique lifetime policy.</p>
        </div>
      </div>

      {/* Main Links */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Narrative */}
        <div className="md:col-span-4 space-y-6">
          <Link to="/" className="flex flex-col items-start group">
            <span className="text-2xl font-serif tracking-[0.25em] font-semibold text-luxury-gold-light uppercase group-hover:text-luxury-gold">
              Lustra
            </span>
            <span className="text-[7px] tracking-[0.4em] text-gray-500 uppercase -mt-0.5">
              Haute Joaillerie
            </span>
          </Link>
          <p className="text-xs text-gray-500 font-serif leading-relaxed max-w-sm">
            Forging cinematic beauty, ethical craftsmanship, and standard timelessness into spectacular expressions of fine jewelry. Born in Antwerp, crafted for the world.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-8 h-8 rounded-full border border-gray-900 hover:border-luxury-gold flex items-center justify-center text-gray-500 hover:text-luxury-gold transition-colors duration-300" aria-label="Instagram">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full border border-gray-900 hover:border-luxury-gold flex items-center justify-center text-gray-500 hover:text-luxury-gold transition-colors duration-300" aria-label="Facebook">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Links columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:col-span-5">
          <div className="space-y-4">
            <h5 className="text-xs uppercase tracking-[0.15em] font-semibold text-luxury-gold-light">Collections</h5>
            <ul className="space-y-2.5 text-xs text-gray-500">
              {footerLinks.collections.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="hover:text-luxury-gold transition-colors duration-300">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="text-xs uppercase tracking-[0.15em] font-semibold text-luxury-gold-light">The Atelier</h5>
            <ul className="space-y-2.5 text-xs text-gray-500">
              {footerLinks.boutique.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="hover:text-luxury-gold transition-colors duration-300">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4 col-span-2 sm:col-span-1">
            <h5 className="text-xs uppercase tracking-[0.15em] font-semibold text-luxury-gold-light">Legal</h5>
            <ul className="space-y-2.5 text-xs text-gray-500">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="hover:text-luxury-gold transition-colors duration-300">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-3 space-y-6">
          <h5 className="text-xs uppercase tracking-[0.15em] font-semibold text-luxury-gold-light">Atelier Newsletter</h5>
          <p className="text-xs text-gray-500 leading-relaxed font-serif">
            Subscribe to receive standard boutique collection debuts, bespoke showcases, and invitations to regional luxury exhibitions.
          </p>
          
          {subscribed ? (
            <div className="text-xs text-luxury-gold font-serif py-2">
              ✓ Welcome to the Lustra circle. Secure invitations sent.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-luxury-card border border-luxury-border/60 focus:border-luxury-gold rounded py-2.5 pl-4 pr-10 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                  required
                />
                <button type="submit" className="absolute right-3 top-3 text-luxury-gold hover:text-luxury-gold-dark transition-colors">
                  <Mail className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-900 text-center flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-600">
        <p>© {new Date().getFullYear()} Lustra Haute Joaillerie. All rights reserved. Designed for elite elegance.</p>
        <div className="flex space-x-6 mt-4 md:mt-0 font-serif">
          <span>Antwerp Atelier</span>
          <span>•</span>
          <span>Mumbai Boutique</span>
          <span>•</span>
          <span>Geneva Salon</span>
        </div>
      </div>
    </footer>
  );
};
