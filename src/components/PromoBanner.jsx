import React from 'react';
import { motion } from 'framer-motion';

const PromoBanner = () => {
  return (
    <section
      id="promo"
      className="relative flex flex-col items-center justify-center text-center py-24 overflow-hidden"
      style={{
        backgroundColor: 'var(--color-secondary-black)',
        color: 'var(--color-highlight-white)',
      }}
    >
      {/* Efek latar merah gelap dengan gradasi */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, var(--color-shadow-red) 0%, rgba(0,0,0,0.8) 100%)',
          opacity: 0.9,
        }}
      ></div>

      <div className="relative z-10 flex flex-col items-center px-6">
        {/* Animasi teks "Coming Soon" */}
        <motion.h2
          className="text-5xl md:text-7xl font-extrabold tracking-wide mb-6"
          style={{ color: 'var(--color-accent-yellow)' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0, 1, 0.6, 1],
            scale: [0.8, 1, 1.05, 1],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
          }}
        >
          Coming Soon
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl font-medium tracking-wide"
          style={{ color: 'var(--color-neutral-gray)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0.7, 1] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          Limited Edition Menu – Available until December 31
        </motion.p>
      </div>

      {/* Efek partikel halus di latar */}
      <motion.div
        className="absolute w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, var(--color-primary-red) 0%, transparent 70%)',
          mixBlendMode: 'overlay',
        }}
      ></motion.div>
    </section>
  );
};

export default PromoBanner;
