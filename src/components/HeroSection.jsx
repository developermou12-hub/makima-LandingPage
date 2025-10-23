import React from 'react';

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center text-center min-h-screen"
      style={{
        backgroundColor: 'var(--color-primary-red)',
        color: 'var(--color-highlight-white)',
      }}
    >
      {/* Overlay bayangan merah gelap */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, var(--color-shadow-red), rgba(0,0,0,0.4))',
          opacity: 0.85,
        }}
      ></div>

      {/* Konten utama */}
      <div className="relative z-10 flex flex-col items-center px-6">
        <h2
          className="text-4xl md:text-6xl font-bold mb-6 tracking-wide"
          style={{ color: 'var(--color-highlight-white)' }}
        >
          Obey Your Hunger
        </h2>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Tombol "Order Now" */}
          <button
            className="px-8 py-3 font-semibold text-lg rounded-full transition-transform transform hover:scale-105"
            style={{
              backgroundColor: 'var(--color-accent-yellow)',
              color: 'var(--color-secondary-black)',
            }}
          >
            Order Now
          </button>

          {/* Tombol "Watch Ad" */}
          <button
            className="px-8 py-3 font-semibold text-lg rounded-full border transition-colors duration-300 hover:bg-[var(--color-accent-yellow)] hover:text-[var(--color-secondary-black)]"
            style={{
              borderColor: 'var(--color-accent-yellow)',
              color: 'var(--color-accent-yellow)',
              backgroundColor: 'transparent',
            }}
          >
            Watch Ad
          </button>
        </div>
      </div>

      {/* Placeholder gambar background (nanti bisa diganti link visual Makima) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://i.pinimg.com/1200x/eb/94/8b/eb948b939f7cb18cfb79a60398df86cc.jpg")',
          opacity: 0.35,
        }}
      ></div>
    </section>
  );
};

export default HeroSection;
