import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StorySection = () => {
  const [showMasterpiece, setShowMasterpiece] = useState(false);

  const handleClick = () => {
    setShowMasterpiece(true);
    // Tutup otomatis setelah 6 detik
    setTimeout(() => setShowMasterpiece(false), 6000);
  };

  return (
    <section
      id="story"
      className="relative flex flex-col md:flex-row items-center justify-center text-center md:text-left py-20 px-6 md:px-16 overflow-hidden"
      style={{
        backgroundColor: 'var(--color-primary-red)',
        color: 'var(--color-highlight-white)',
      }}
    >
      {/* Gradasi latar belakang */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, var(--color-shadow-red) 0%, rgba(0,0,0,0.5) 100%)',
          opacity: 0.85,
        }}
      ></div>

      {/* Konten utama */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 max-w-6xl">
        {/* Potret Makima */}
        <div
          className="w-48 h-48 md:w-72 md:h-72 rounded-full bg-center bg-cover shadow-lg"
          style={{
            backgroundImage:
              'url("https://i.pinimg.com/736x/d9/81/60/d98160937c4d1c9f22b782c6d77bc3f6.jpg")',
            border: '2px solid var(--color-accent-yellow)',
            opacity: 0.85,
          }}
        ></div>

        {/* Teks dan tombol */}
        <div className="max-w-xl">
          <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-snug">
            A new kind of control.<br />
            A new kind of flavor.
          </h3>

          <p
            className="text-base md:text-lg mb-8"
            style={{ color: 'var(--color-neutral-gray)' }}
          >
            When desire meets obedience, even hunger bends the knee.  
            Experience McDonald’s like never before — under the quiet authority of Makima.
          </p>

          <button
            onClick={handleClick}
            className="px-8 py-3 font-semibold text-lg rounded-full transition-transform transform hover:scale-105"
            style={{
              backgroundColor: 'var(--color-accent-yellow)',
              color: 'var(--color-secondary-black)',
            }}
          >
            Discover the Story
          </button>
        </div>
      </div>

      {/* Overlay Masterpiece */}
      <AnimatePresence>
        {showMasterpiece && (
          <motion.div
            className="fixed inset-0 flex flex-col items-center justify-center text-center"
            style={{
              background:
                'radial-gradient(circle at center, var(--color-primary-red) 0%, var(--color-shadow-red) 80%)',
              color: 'var(--color-highlight-white)',
              zIndex: 9999,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Efek teks sinematik */}
            <motion.h1
              className="text-6xl md:text-8xl font-extrabold tracking-widest mb-6"
              style={{ color: 'var(--color-accent-yellow)' }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.1, 1], opacity: [0, 1, 1] }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            >
              CONTROL
            </motion.h1>

            <motion.h1
              className="text-6xl md:text-8xl font-extrabold tracking-widest mb-6"
              style={{ color: 'var(--color-highlight-white)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0, 1], y: [20, 0, -10, 0] }}
              transition={{ duration: 2.5, delay: 1 }}
            >
              DESIRE
            </motion.h1>

            <motion.h1
              className="text-6xl md:text-8xl font-extrabold tracking-widest"
              style={{ color: 'var(--color-neutral-gray)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0.8], y: [50, 0, -20, 0] }}
              transition={{ duration: 3, delay: 2 }}
            >
              OBEY
            </motion.h1>

            {/* Efek visual tambahan */}
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(255,215,0,0.1) 0%, transparent 80%)',
                mixBlendMode: 'overlay',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0.2, 0.5, 0.3] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default StorySection;
