import React from 'react';

const FeatureMenu = () => {
  const menuItems = [
    { name: 'Makima Meal Box', status: 'Coming Soon' },
    { name: 'Devil Fries', status: 'Coming Soon' },
    { name: 'Blood Red Float', status: 'Coming Soon' },
  ];

  return (
    <section
      id="menu"
      className="py-20 flex flex-col items-center text-center"
      style={{
        backgroundColor: 'var(--color-secondary-black)',
        color: 'var(--color-highlight-white)',
      }}
    >
      <h2
        className="text-3xl md:text-5xl font-bold mb-12 tracking-wide"
        style={{ color: 'var(--color-accent-yellow)' }}
      >
        Feature Menu
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-6xl w-full px-6">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center rounded-2xl p-8 h-64 border text-center shadow-lg transition-transform transform hover:scale-105"
            style={{
              backgroundColor: 'var(--color-primary-red)',
              borderColor: 'var(--color-shadow-red)',
            }}
          >
            <h3 className="text-2xl font-semibold mb-4">
              {item.name}
            </h3>
            <p
              className="text-sm mb-6"
              style={{ color: 'var(--color-neutral-gray)' }}
            >
              {item.status}
            </p>
            <button
              disabled
              className="px-6 py-2 rounded-full font-medium cursor-not-allowed opacity-70"
              style={{
                backgroundColor: 'var(--color-accent-yellow)',
                color: 'var(--color-secondary-black)',
              }}
            >
              See Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureMenu;
