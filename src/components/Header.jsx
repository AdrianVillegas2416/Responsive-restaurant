const Header = ({ onMenuClick, onSearchClick, onLoginClick, searchOpen, loginOpen, sidebarOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 w-full z-[1000] flex items-center justify-between py-6 px-8 lg:px-16 bg-nobu-black/95 backdrop-blur-sm border-b border-nobu-grey/30">
      <a href="#" className="text-[2rem] lg:text-[2.4rem] font-serif font-medium text-nobu-gold tracking-wider transition-all duration-300 hover:text-white hover:scale-105 inline-block">
        GOLDEN ERA
      </a>

      <nav className="hidden lg:flex items-center gap-12 text-[1.3rem] font-light tracking-widest uppercase">
        <a href="#home" className="text-nobu-gold transition-all duration-300 hover:text-white hover:-translate-y-[2px] inline-block relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full">Home</a>
        <a href="#menu" className="text-nobu-gold transition-all duration-300 hover:text-white hover:-translate-y-[2px] inline-block relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full">Menu</a>
        <a href="#contact" className="text-nobu-gold transition-all duration-300 hover:text-white hover:-translate-y-[2px] inline-block relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full">Contact</a>
      </nav>

      <div className="flex gap-6 items-center">
        <button
          className="lg:hidden w-10 h-10 flex items-center justify-center text-nobu-cream transition-all duration-200 hover:text-nobu-gold hover:scale-110 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onMenuClick();
          }}
        >
          <i className="fas fa-bars text-[1.8rem]"></i>
        </button>
        <button
          className="w-10 h-10 flex items-center justify-center text-nobu-cream transition-all duration-200 hover:text-nobu-gold hover:scale-110 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onSearchClick();
          }}
        >
          <i className="fas fa-search text-[1.6rem]"></i>
        </button>
        <button className="w-10 h-10 flex items-center justify-center text-nobu-cream transition-all duration-200 hover:text-nobu-gold hover:scale-110 cursor-pointer">
          <i className="fas fa-shopping-bag text-[1.6rem]"></i>
        </button>
        <button
          className="hidden lg:inline-block px-6 py-2 border-2 border-nobu-gold text-nobu-gold text-[1.2rem] tracking-wider uppercase font-medium transition-all duration-300 cursor-pointer hover:bg-nobu-gold hover:text-nobu-black hover:-translate-y-1 hover:scale-105 hover:shadow-lg hover:shadow-nobu-gold/40"
          onClick={(e) => {
            e.stopPropagation();
            onLoginClick();
          }}
        >
          Reserve
        </button>
      </div>

      {/* Search Form */}
      <div
        className={`absolute top-full left-0 right-0 w-full bg-nobu-dark/98 backdrop-blur-md border-b border-nobu-grey/30 transition-all duration-500 overflow-hidden ${
          searchOpen ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-4xl mx-auto px-8 py-8">
          <input
            type="search"
            placeholder="Search our menu..."
            className="w-full bg-transparent text-[1.8rem] text-nobu-cream px-0 py-2 border-b border-nobu-gold/50 outline-none placeholder-nobu-cream/40 focus:border-nobu-gold transition-colors font-light"
          />
        </div>
      </div>

      {/* Reservation Form */}
      <div
        className={`absolute top-full right-8 w-[36rem] bg-nobu-dark/98 backdrop-blur-md border border-nobu-grey/30 shadow-2xl transition-all duration-300 ${
          loginOpen ? 'opacity-100 visible translate-y-4' : 'opacity-0 invisible translate-y-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          <h3 className="text-[2.2rem] font-serif text-nobu-cream mb-6 tracking-wide">Make a Reservation</h3>
          <input
            type="text"
            placeholder="Name"
            className="w-full mb-4 bg-nobu-grey/50 border-b border-nobu-gold/30 p-3 text-[1.4rem] text-nobu-cream outline-none placeholder-nobu-cream/40 focus:border-nobu-gold transition-colors"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full mb-4 bg-nobu-grey/50 border-b border-nobu-gold/30 p-3 text-[1.4rem] text-nobu-cream outline-none placeholder-nobu-cream/40 focus:border-nobu-gold transition-colors"
          />
          <input
            type="tel"
            placeholder="Phone"
            className="w-full mb-4 bg-nobu-grey/50 border-b border-nobu-gold/30 p-3 text-[1.4rem] text-nobu-cream outline-none placeholder-nobu-cream/40 focus:border-nobu-gold transition-colors"
          />
          <div className="flex gap-4 mb-6">
            <input
              type="date"
              className="flex-1 bg-nobu-grey/50 border-b border-nobu-gold/30 p-3 text-[1.3rem] text-nobu-cream outline-none focus:border-nobu-gold transition-colors"
            />
            <input
              type="time"
              className="flex-1 bg-nobu-grey/50 border-b border-nobu-gold/30 p-3 text-[1.3rem] text-nobu-cream outline-none focus:border-nobu-gold transition-colors"
            />
          </div>
          <button className="w-full py-3 bg-nobu-gold text-nobu-black text-[1.3rem] tracking-widest uppercase font-medium transition-all duration-300 cursor-pointer hover:bg-nobu-light-gold hover:-translate-y-1 hover:shadow-lg hover:shadow-nobu-gold/40">
            Reserve Table
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
