const Footer = () => {
  return (
    <footer id="contact" className="w-full bg-nobu-black border-t border-nobu-gold/20 py-12 sm:py-16 lg:py-20 px-6 sm:px-8 relative overflow-hidden">

      {/* Subtle gold glow top edge */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-nobu-gold/60 to-transparent" />

      <div className="max-w-7xl mx-auto">

        {/* Decorative heading */}
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-nobu-gold text-[1.1rem] tracking-[0.4em] uppercase font-light mb-3">
            — Est. in Shediac, NB —
          </p>
          <h2 className="text-[3.5rem] sm:text-[5rem] font-serif text-nobu-cream tracking-widest leading-none">
            GOLDEN ERA
          </h2>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-nobu-gold/60" />
            <span className="text-nobu-gold text-[1rem] tracking-widest">✦</span>
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-nobu-gold/60" />
          </div>
          <p className="text-[1.3rem] text-nobu-cream/50 font-light mt-4 tracking-wide">
            Chinese Buffet · Vietnamese & Thai · Licensed · Take Out Available
          </p>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12 mb-12 sm:mb-16">

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="text-[1.3rem] text-nobu-gold tracking-[0.25em] uppercase mb-6 font-light flex items-center gap-3 justify-center sm:justify-start">
              <span className="h-[1px] w-6 bg-nobu-gold/50 hidden sm:block" />
              Quick Links
            </h4>
            <nav className="flex flex-col gap-1">
              {['Home', 'Our Menu', 'Buffet & Combos', 'Contact'].map((label, i) => {
                const hrefs = ['#home', '#menu', '#buffet', '#contact'];
                return (
                  <a
                    key={label}
                    href={hrefs[i]}
                    className="group text-[1.3rem] text-nobu-cream/60 font-light py-2 flex items-center gap-3 justify-center sm:justify-start transition-all duration-300 hover:text-nobu-gold"
                  >
                    <span className="w-0 group-hover:w-4 h-[1px] bg-nobu-gold transition-all duration-300 hidden sm:block" />
                    {label}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Contact */}
          <div className="text-center sm:text-left">
            <h4 className="text-[1.3rem] text-nobu-gold tracking-[0.25em] uppercase mb-6 font-light flex items-center gap-3 justify-center sm:justify-start">
              <span className="h-[1px] w-6 bg-nobu-gold/50 hidden sm:block" />
              Find Us
            </h4>
            <div className="flex flex-col gap-5 items-center sm:items-start">
              <a
                href="https://maps.google.com/?q=529+Main+St+Shediac+NB"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 transition-all duration-300 hover:text-nobu-gold"
              >
                <i className="fas fa-map-marker-alt text-nobu-gold text-[1.4rem] mt-1 shrink-0 group-hover:scale-125 transition-transform duration-300" />
                <p className="text-[1.3rem] text-nobu-cream/60 font-light group-hover:text-nobu-gold transition-colors duration-300">
                  529 Main St.<br />Shediac, NB E4P 2C4
                </p>
              </a>
              <a
                href="tel:5065326886"
                className="group flex items-center gap-3 transition-all duration-300"
              >
                <i className="fas fa-phone text-nobu-gold text-[1.4rem] shrink-0 group-hover:rotate-12 group-hover:scale-125 transition-all duration-300" />
                <span className="text-[1.3rem] text-nobu-cream/60 font-light group-hover:text-nobu-gold transition-colors duration-300">
                  506-532-6886
                </span>
              </a>
              <div className="flex gap-3 mt-1">
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center border border-nobu-gold/30 text-nobu-gold rounded-sm transition-all duration-300 hover:bg-nobu-gold hover:text-nobu-black hover:scale-110 hover:shadow-lg hover:shadow-nobu-gold/30"
                >
                  <i className="fab fa-facebook-f text-[1.2rem]" />
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="text-center sm:text-left sm:col-span-2 lg:col-span-1">
            <h4 className="text-[1.3rem] text-nobu-gold tracking-[0.25em] uppercase mb-6 font-light flex items-center gap-3 justify-center sm:justify-start">
              <span className="h-[1px] w-6 bg-nobu-gold/50 hidden sm:block" />
              Opening Hours
            </h4>
            <div className="flex flex-col gap-0 max-w-xs mx-auto sm:mx-0">
              {[
                { day: 'Monday',       hours: '4:00 PM – 8:00 PM',  closed: false },
                { day: 'Tuesday',      hours: 'Closed',              closed: true  },
                { day: 'Wed – Sun',    hours: '11AM – 9:00 PM',    closed: false },
              ].map(({ day, hours, closed }) => (
                <div
                  key={day}
                  className="group flex justify-between items-center py-3 border-b border-nobu-grey/20 transition-all duration-300 hover:border-nobu-gold/40 hover:px-2"
                >
                  <span className="text-[1.3rem] text-nobu-cream/60 font-light group-hover:text-nobu-cream transition-colors duration-300">
                    {day}
                  </span>
                  <span className={`text-[1.3rem] font-light transition-colors duration-300 ${closed ? 'text-nobu-cream/30 group-hover:text-nobu-cream/50' : 'text-nobu-gold group-hover:text-nobu-light-gold'}`}>
                    {hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-nobu-gold/10 flex flex-col md:flex-row justify-between items-center gap-3 text-center">
          <p className="text-[1.2rem] text-nobu-cream/30 font-light tracking-wide">
            © 2025 Golden Era Restaurant. All rights reserved.
          </p>
          <p className="text-[1.2rem] text-nobu-cream/30 font-light tracking-wide">
            * Prices do not include tax
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
