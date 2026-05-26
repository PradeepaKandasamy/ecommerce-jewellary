import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Phone, MapPin, Clock, Sparkles, Send, 
  ChevronDown, HelpCircle
} from 'lucide-react';

export const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('bespoke-ring');
  const [budget, setBudget] = useState('5000-10000');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [activeFaq, setActiveFaq] = useState(null);

  const boutiques = [
    {
      city: "Antwerp Atelier",
      address: "Pelikaanstraat 78, Diamond Quarter",
      country: "Belgium",
      phone: "+32 3 203 8900",
      hours: "Mon - Sat: 10:00 - 18:00 (Appt Only)"
    },
    {
      city: "Geneva Salon",
      address: "Rue du Rhône 42, Haute Horlogerie district",
      country: "Switzerland",
      phone: "+41 22 310 4400",
      hours: "Mon - Fri: 10:00 - 19:00 (Appt Only)"
    },
    {
      city: "Mumbai Boutique",
      address: "Taj Mahal Palace Hotel, Apollo Bunder",
      country: "India",
      phone: "+91 22 6665 3300",
      hours: "Everyday: 11:00 - 20:00 (Walk-in Welcome)"
    }
  ];

  const faqs = [
    {
      q: "Are Lustra diamonds conflict-free & GIA certified?",
      a: "Without exception. Every single diamond above 0.5 carats in our collections is sourced in strict compliance with the Kimberley Process. Each stone is certified directly by the Gemological Institute of America (GIA), accompanied by standard laser inscriptions."
    },
    {
      q: "What is the timeframe for a custom Bespoke Commission?",
      a: "A custom bespoke masterpiece typically requires 6 to 12 weeks from initial digital/sketch design alignment to final high-gloss hand polishing. This guarantees our artisans have sufficient time to cast, set, and appraise your specific design."
    },
    {
      q: "How does worldwide transport security operate?",
      a: "We ship all international acquisitions via elite fully-insured overnight couriers. The package is delivered in standard, completely unmarked outer boxes to ensure absolute discretion, requiring direct signature and passport check upon receipt."
    },
    {
      q: "Do you support resizing & adjustments?",
      a: "Yes. Every client is entitled to complimentary initial ring resizing or necklace adjustments at any worldwide Lustra boutique within 12 months of purchase. Resizing is handled by our master bench jewellers."
    }
  ];

  const handleBespokeSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Title */}
        <div className="text-center space-y-3">
          <span className="text-[10px] tracking-[0.3em] uppercase text-luxury-gold font-sans font-semibold">Atelier Access</span>
          <h1 className="text-3xl sm:text-5xl font-serif font-light text-luxury-gold-light uppercase">
            Connect <span className="font-semibold text-white">With Us</span>
          </h1>
          <div className="w-16 h-[1px] bg-luxury-gold mx-auto mt-2" />
        </div>

        {/* Contact Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Directory */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-4">
              <h2 className="text-xl font-serif text-white uppercase font-light">Worldwide Salons</h2>
              <p className="text-xs text-gray-500 font-serif leading-relaxed">
                Experience Lustra firsthand. Schedule a private viewing inside our secure salons to inspect raw gemstones, adjust bands, or collaborate on bespoke commissions with our expert diamond guides.
              </p>
            </div>

            <div className="space-y-6">
              {boutiques.map((btq) => (
                <div key={btq.city} className="glass-container p-5 hover:border-luxury-gold/30 hover:shadow-gold transition-all duration-300 space-y-3">
                  <h3 className="text-xs font-sans font-semibold uppercase tracking-wider text-luxury-gold-light flex items-center">
                    <MapPin className="w-4 h-4 text-luxury-gold mr-2" />
                    <span>{btq.city}</span>
                  </h3>
                  <div className="pl-6 space-y-1 text-xs text-gray-500 font-serif leading-relaxed">
                    <p>{btq.address}</p>
                    <p>{btq.country}</p>
                    <p className="text-luxury-gold/80 mt-1 flex items-center">
                      <Phone className="w-3 h-3 mr-1.5" /> {btq.phone}
                    </p>
                    <p className="text-[10px] text-gray-600 mt-0.5 flex items-center">
                      <Clock className="w-3 h-3 mr-1.5" /> {btq.hours}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="glass-container p-6 sm:p-8 space-y-6 text-left relative overflow-hidden">
              
              <div className="space-y-2">
                <span className="inline-flex items-center space-x-1.5 text-[9px] uppercase tracking-widest text-luxury-gold border border-luxury-border/30 bg-luxury-gold/5 py-1 px-2.5 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  <span>Bespoke Commission Portal</span>
                </span>
                <h2 className="text-xl font-serif text-white uppercase font-light">Inquire Custom Commission</h2>
                <p className="text-xs text-gray-500 font-serif leading-relaxed">
                  Submit your custom requirements. A master Lustra design guide will reply within 24 hours to schedule your digital workspace alignment.
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-luxury-gold/5 border border-luxury-border/40 p-8 rounded text-center space-y-4"
                >
                  <Sparkles className="w-8 h-8 text-luxury-gold mx-auto animate-pulse" />
                  <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-luxury-gold-light">Commission Received</h3>
                  <p className="text-xs text-gray-400 font-serif max-w-sm mx-auto leading-relaxed">
                    Your bespoke inquiry has been registered in our Antwerp records. An advisor will contact you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="border border-luxury-border text-xs text-gray-400 hover:text-luxury-gold hover:border-luxury-gold py-1.5 px-4 rounded font-sans uppercase tracking-widest transition-all"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleBespokeSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Signature Name:</label>
                      <input
                        type="text"
                        placeholder="e.g. Marcus Sterling"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Atelier Email Address:</label>
                      <input
                        type="email"
                        placeholder="e.g. marcus@luxury.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Commission Focus:</label>
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full bg-black/60 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 px-3 text-xs tracking-widest outline-none text-gray-200 transition-all font-sans cursor-pointer"
                      >
                        <option value="bespoke-ring" className="bg-luxury-card">Engagement / Solitaire Ring</option>
                        <option value="emerald-necklace" className="bg-luxury-card">Colombian Emerald Pendant</option>
                        <option value="cuff-bracelet" className="bg-luxury-card">Diamond Structured Cuff</option>
                        <option value="custom-earrings" className="bg-luxury-card">Bespoke Diamond Earrings</option>
                      </select>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Estimated Budget Allocation:</label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full bg-black/60 border border-luxury-border/40 focus:border-luxury-gold rounded py-2.5 px-3 text-xs tracking-widest outline-none text-gray-200 transition-all font-sans cursor-pointer"
                      >
                        <option value="under-5000" className="bg-luxury-card">Under $5,000</option>
                        <option value="5000-10000" className="bg-luxury-card">$5,000 - $10,000</option>
                        <option value="10000-25000" className="bg-luxury-card">$10,000 - $25,000</option>
                        <option value="over-25000" className="bg-luxury-card">Premium Over $25,000</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-gray-400 font-sans block">Narrative Requirements detail:</label>
                    <textarea
                      rows={4}
                      placeholder="Describe your design inspirations, gemstone shapes, sizing, and details..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-black/40 border border-luxury-border/40 focus:border-luxury-gold rounded py-2 px-3 text-xs tracking-wider outline-none text-gray-200 transition-all font-sans"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-black py-3 rounded text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-gold gold-shimmer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Bespoke Commission</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* FAQs Accordion */}
        <section className="border-t border-gray-900 pt-16 text-left">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h3 className="text-xl font-serif text-white uppercase font-light">Atelier Frequently Asked Questions</h3>
              <div className="w-12 h-[1px] bg-luxury-gold mx-auto" />
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div key={idx} className="glass-container p-4 overflow-hidden transition-all duration-300">
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full flex justify-between items-center text-left"
                    >
                      <span className="text-xs sm:text-sm font-sans font-semibold uppercase tracking-wider text-luxury-gold-light pr-4">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-luxury-gold' : ''}`} />
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="pt-3 text-xs text-gray-400 font-serif leading-relaxed border-t border-gray-900 mt-3"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
