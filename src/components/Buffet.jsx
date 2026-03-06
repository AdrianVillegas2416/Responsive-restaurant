import { useEffect, useRef } from 'react';

const Buffet = () => {
  const gridRef = useRef(null);
  const comboRef = useRef(null);

  const categories = [
    {
      name: 'Chinese',
      items: ['Chop Suey', 'Lomein (Noodle)', 'Cantonese Chowmein', 'Ginger Chicken', 'General Tao Chicken', 'Szechuan']
    },
    {
      name: 'Vietnamese',
      items: ['Pho Soup (Rice Noodle)', 'Pho Chowfun', 'Vermicelli with Spring Roll', 'Vermicelli with Skewers']
    },
    {
      name: 'Thai',
      items: ['Tom Yum Soup', 'Tom Kha (Coconut Cream)', 'Pad Thai', 'Thai Chili Basil', 'Curry', 'Thai Curry Noodle']
    },
    {
      name: 'Sweet & Sour',
      items: ['Chicken Balls (18) — $17.99', 'Shrimp Balls (14) — $17.99', 'Beef Fried Wonton (12) — $8.99', 'Crab Ragoons (12) — $14.99', 'French Fries — $6.49']
    },
    {
      name: 'Fried Rice & Sides',
      items: ['Plain Fried Rice — $11.49', 'Pork / Chicken / Beef / Tofu — $15.99', 'Special Fried Rice — $19.99', 'Shrimp Fried Rice — $19.99', 'Steam Rice — $5.99']
    },
  ];

  const combos = [
    { name: 'No. 1', desc: 'Veg Spring Roll · Plain Chowmein · Plain Fried Rice', price: '11.99' },
    { name: 'No. 3', desc: 'Egg Roll · Spare Ribs · Plain Fried Rice', price: '14.99' },
    { name: 'No. 6', desc: 'Egg Roll · Chicken Balls · Chicken Chowmein · Plain Fried Rice', price: '14.99' },
    { name: 'No. 13', desc: 'Egg Roll · Spare Ribs · Chicken Balls · Beef Broccoli · Plain Fried Rice', price: '16.99' },
    { name: 'No. 16', desc: 'Egg Roll · Spare Ribs · Chicken Balls · Shrimp Balls · Almond Chicken Soo Guy · Chicken Chowmein · Plain Fried Rice', price: '23.99' },
  ];

  // Direction per card index (3-col grid: left, center, right)
  const getDirection = (index) => {
    const col = index % 3;
    if (col === 0) return { x: '-100px', y: '0px' };
    if (col === 2) return { x: '100px', y: '0px' };
    return { x: '0px', y: '60px' }; // center cards slide up
  };

  useEffect(() => {
    const animateCards = (ref) => {
      if (!ref.current) return;
      const cards = ref.current.querySelectorAll('[data-card]');

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              cards.forEach((card, i) => {
                setTimeout(() => {
                  card.style.opacity = '1';
                  card.style.transform = 'translate(0, 0)';
                }, i * 120);
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      observer.observe(ref.current);
      return observer;
    };

    const o1 = animateCards(gridRef);
    const o2 = animateCards(comboRef);

    return () => {
      o1?.disconnect();
      o2?.disconnect();
    };
  }, []);

  return (
    <section id="buffet" className="w-full bg-nobu-black py-24 px-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-nobu-gold text-[1.2rem] tracking-[0.3em] uppercase mb-4 font-light">
            Dine In · Take Out
          </p>
          <h2 className="text-[3.5rem] lg:text-[4.5rem] font-serif text-nobu-cream mb-6 leading-tight">
            Chinese Buffet
          </h2>
          <p className="text-[1.5rem] text-nobu-cream/70 font-light max-w-3xl mx-auto">
            Specializing in Vietnamese and Thai — Licensed
          </p>
          <div className="mt-8 bg-nobu-dark/80 inline-block px-8 py-4 border border-nobu-gold/30">
            <p className="text-nobu-gold text-[1.4rem] font-light">
              Mon 4PM–8PM &nbsp;·&nbsp; Wed–Sun 11AM–9PM &nbsp;·&nbsp; Tue: Closed
            </p>
          </div>
        </div>

        {/* Category Grid — scroll-animated */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {categories.map((category, index) => {
            const dir = getDirection(index);
            return (
              <div
                key={index}
                data-card
                style={{
                  opacity: 0,
                  transform: `translate(${dir.x}, ${dir.y})`,
                  transition: `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s`,
                }}
                className="bg-nobu-dark/60 p-8 border border-nobu-gold/10 cursor-default
                           hover:border-nobu-gold/50 hover:-translate-y-2 hover:shadow-xl
                           hover:shadow-nobu-gold/10 hover:bg-nobu-dark/90"
              >
                <h3 className="text-nobu-gold text-[1.8rem] font-serif mb-6 pb-4 border-b border-nobu-gold/20">
                  {category.name}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-start text-nobu-cream/80 text-[1.2rem] font-light">
                      <span className="text-nobu-gold mr-3 mt-[2px]">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Combo Deals — scroll-animated */}
        <div
          ref={comboRef}
          className="bg-gradient-to-br from-nobu-gold/10 to-nobu-gold/5 p-10 border border-nobu-gold/20 mb-16"
        >
          <h3 className="text-nobu-gold text-[2.2rem] font-serif mb-8 text-center">Dinner Combos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {combos.map((combo, i) => (
              <div
                key={i}
                data-card
                style={{
                  opacity: 0,
                  transform: i % 2 === 0 ? 'translateX(-80px)' : 'translateX(80px)',
                  transition: `opacity 0.55s ease ${i * 0.1}s, transform 0.55s ease ${i * 0.1}s`,
                }}
                className="flex justify-between items-start border-b border-nobu-gold/10 pb-4
                           hover:border-nobu-gold/40 transition-colors duration-200"
              >
                <div className="flex-1 pr-4">
                  <p className="text-nobu-cream text-[1.4rem] font-serif">{combo.name}</p>
                  <p className="text-nobu-cream/60 text-[1.1rem] font-light mt-1">{combo.desc}</p>
                </div>
                <span className="text-nobu-gold text-[1.4rem] font-light whitespace-nowrap">${combo.price}</span>
              </div>
            ))}
          </div>
          <p className="text-nobu-cream/40 text-[1.1rem] text-center mt-8">* Prices do not include tax</p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="tel:5065326886"
            className="inline-block px-12 py-4 bg-nobu-gold text-nobu-black text-[1.2rem] font-medium tracking-wider uppercase transition-all duration-300 cursor-pointer hover:bg-nobu-light-gold hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-nobu-gold/50"
          >
            Order by Phone: 506-532-6886
          </a>
          <p className="mt-6 text-nobu-cream/50 text-[1.2rem]">
            Take out available · 529 Main St., Shediac, NB
          </p>
        </div>
      </div>
    </section>
  );
};

export default Buffet;
