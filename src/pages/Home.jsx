import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeatureMenu from '../components/FeatureMenu';
import StorySection from '../components/StorySection';
import PromoBanner from '../components/PromoBanner';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div
      className="w-full min-h-screen flex flex-col"
      style={{
        backgroundColor: 'var(--color-secondary-black)',
        color: 'var(--color-highlight-white)',
        scrollBehavior: 'smooth',
      }}
    >
      {/* Header tetap di atas */}
      <Header />

      {/* Semua section utama */}
      <main className="flex flex-col mt-20">
        <section id="hero">
          <HeroSection />
        </section>

        <section id="menu">
          <FeatureMenu />
        </section>

        <section id="story">
          <StorySection />
        </section>

        <section id="promo">
          <PromoBanner />
        </section>
      </main>

      {/* Footer */}
      <footer id="footer">
        <Footer />
      </footer>
    </div>
  );
};

export default Home;
