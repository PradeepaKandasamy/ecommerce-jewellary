import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const LoadingScreen = () => {
  const [isDone, setIsDone] = useState(false);

  if (isDone) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.2, duration: 0.6 }}
      onAnimationComplete={() => {
        document.body.style.overflow = 'unset';
        setIsDone(true);
      }}
      className="fixed inset-0 bg-[#070708] z-[9999] flex flex-col items-center justify-center"
    >
      <div className="relative flex flex-col items-center">
        {/* Glowing aura */}
        <div className="absolute w-72 h-72 bg-luxury-gold opacity-10 rounded-full blur-3xl" />

        {/* Monogram drawing */}
        <motion.svg
          width="120"
          height="120"
          viewBox="0 0 100 100"
          className="relative z-10 text-luxury-gold"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            d="M30 20 C30 20, 50 10, 70 20 C70 20, 80 40, 50 50 C20 60, 30 80, 30 80 C30 80, 50 90, 70 80"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          <motion.path
            d="M50 20 L50 80"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.5, duration: 1.2, ease: "easeInOut" }}
          />
        </motion.svg>

        {/* Brand Text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-6 text-center"
        >
          <h1 className="text-3xl tracking-[0.3em] font-serif font-medium text-luxury-gold-light uppercase gold-text-glow">
            Lustra
          </h1>
          <p className="text-[10px] tracking-[0.5em] text-gray-500 uppercase mt-2">
            Haute Joaillerie
          </p>
        </motion.div>

        {/* Dynamic progress bar line */}
        <div className="w-48 h-[1px] bg-gray-900 mt-8 overflow-hidden rounded">
          <motion.div
            initial={{ left: '-100%' }}
            animate={{ left: '100%' }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-full h-full bg-luxury-gold relative"
          />
        </div>
      </div>
    </motion.div>
  );
};
