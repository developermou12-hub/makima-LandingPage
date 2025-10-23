import React from 'react';

const Header = () => {
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 z-50"
      style={{
        backgroundColor: 'var(--color-secondary-black)',
        color: 'var(--color-highlight-white)',
      }}
    >
      <h1
        className="text-lg font-semibold tracking-wide"
        style={{ color: 'var(--color-accent-yellow)' }}
      >
        McDonald’s x Makima
      </h1>

      <nav className="flex gap-6">
        {[
          { id: 'hero', label: 'Hero' },
          { id: 'menu', label: 'Menu' },
          { id: 'story', label: 'Story' },
          { id: 'promo', label: 'Promo' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => handleScroll(item.id)}
            className="text-base font-medium transition-colors duration-300 hover:text-[var(--color-accent-yellow)]"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-highlight-white)',
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default Header;
