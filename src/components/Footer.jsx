import React from 'react';

const Footer = () => {
  return (
    <footer
      id="footer"
      className="flex flex-col sm:flex-row items-center justify-between text-center sm:text-left py-6 px-6 md:px-16 border-t"
      style={{
        backgroundColor: 'var(--color-secondary-black)',
        color: 'var(--color-neutral-gray)',
        borderColor: 'var(--color-shadow-red)',
      }}
    >
      {/* Logo teks */}
      <h4
        className="text-sm font-semibold mb-3 sm:mb-0"
        style={{ color: 'var(--color-accent-yellow)' }}
      >
        McDonald’s x Makima
      </h4>

      {/* Navigasi sosial */}
      <div className="flex gap-4 mb-3 sm:mb-0">
        <a
          href="#"
          className="text-xs hover:text-[var(--color-accent-yellow)] transition-colors"
        >
          Twitter
        </a>
        <a
          href="#"
          className="text-xs hover:text-[var(--color-accent-yellow)] transition-colors"
        >
          Instagram
        </a>
        <a
          href="#"
          className="text-xs hover:text-[var(--color-accent-yellow)] transition-colors"
        >
          YouTube
        </a>
      </div>

      {/* Link tambahan */}
      <div className="flex gap-3 text-xs">
        <a
          href="#"
          className="hover:text-[var(--color-accent-yellow)] transition-colors"
        >
          Privacy Policy
        </a>
        <span>|</span>
        <a
          href="#"
          className="hover:text-[var(--color-accent-yellow)] transition-colors"
        >
          Japan Collab Info
        </a>
      </div>
    </footer>
  );
};

export default Footer;
