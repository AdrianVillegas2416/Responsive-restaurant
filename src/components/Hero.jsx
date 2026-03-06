import { useState, useEffect } from 'react';

const Hero = ({ onReserveClick }) => {
  const backgroundImages = [
    { url: '/pho.jpg', alt: 'Vietnamese Pho' },
    { url: '/vermicelli.jpg', alt: 'Pad Thai' },
    { url: '/lomein.webp', alt: 'Lo Mein Stir Fry' },
    { url: '/bowl.jpg', alt: 'Vietnamese Vermicelli Bowl' },
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % backgroundImages.length
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images — all stacked, crossfade via opacity */}
      <div className="absolute inset-0 z-0 bg-nobu-black">
        {backgroundImages.map((img, index) => (
          <img
            key={img.url}
            src={img.url}
            alt={img.alt}
            className="absolute inset-0 w-full h-full"
            style={{
              objectFit: 'contain',
              objectPosition: 'center center',
              opacity: index === currentImageIndex ? 1 : 0,
              transition: 'opacity 1.2s ease-in-out',
              transform: 'scale(0.92)',
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-nobu-black/70 via-nobu-black/40 to-nobu-black/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-5xl mx-auto">
        <p className="text-nobu-gold text-[1.2rem] lg:text-[1.4rem] tracking-[0.3em] uppercase mb-6 font-light">
          Chinese · Vietnamese · Thai
        </p>
        <h1 className="text-[4rem] lg:text-[7rem] font-serif font-medium text-nobu-gold mb-6 leading-tight tracking-wide">
          Golden Era
        </h1>
        <p className="text-[1.6rem] lg:text-[2rem] text-nobu-gold mb-4 font-light max-w-2xl mx-auto leading-relaxed">
          Chinese Buffet — Specializing in Vietnamese & Thai
        </p>
        <p className="text-[1.4rem] lg:text-[1.6rem] text-nobu-gold mb-12 font-light">
          529 Main St., Shediac, NB &nbsp;·&nbsp; 506-532-6886
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href="/menu.html"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-nobu-gold text-nobu-black text-[1.2rem] tracking-widest uppercase font-medium transition-all duration-300 shadow-lg cursor-pointer hover:bg-nobu-light-gold hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-nobu-gold/40"
          >
            View Full Menu
          </a>
          <button
            onClick={onReserveClick}
            className="px-10 py-4 border-2 border-nobu-cream text-nobu-cream text-[1.2rem] tracking-widest uppercase font-light transition-all duration-300 cursor-pointer hover:bg-nobu-cream hover:text-nobu-black hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-white/20"
          >
            Reserve Table
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-[1px] h-16 bg-nobu-gold/50"></div>
      </div>
    </section>
  );
};

export default Hero;
