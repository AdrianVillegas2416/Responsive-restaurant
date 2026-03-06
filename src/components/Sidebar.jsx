const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[998] lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 w-[280px] h-screen bg-nobu-dark/98 backdrop-blur-md border-r border-nobu-gold/20 z-[999] flex flex-col pt-24 transition-all duration-500 lg:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-8 mb-12">
          <h2 className="text-[2rem] font-serif text-nobu-cream tracking-wider">GOLDEN ERA</h2>
        </div>
        
        <nav className="flex flex-col w-full px-8 space-y-1">
          <a
            href="#home"
            className="py-4 text-nobu-cream text-[1.4rem] tracking-widest uppercase font-light transition-all duration-200 hover:text-nobu-gold hover:pl-3 border-b border-nobu-grey/30 cursor-pointer"
            onClick={onClose}
          >
            Home
          </a>
          <a
            href="#menu"
            className="py-4 text-nobu-cream text-[1.4rem] tracking-widest uppercase font-light transition-all duration-200 hover:text-nobu-gold hover:pl-3 border-b border-nobu-grey/30 cursor-pointer"
            onClick={onClose}
          >
            Menu
          </a>
          <a
            href="#contact"
            className="py-4 text-nobu-cream text-[1.4rem] tracking-widest uppercase font-light transition-all duration-200 hover:text-nobu-gold hover:pl-3 border-b border-nobu-grey/30 cursor-pointer"
            onClick={onClose}
          >
            Contact
          </a>
        </nav>

        <div className="mt-auto px-8 pb-12">
          <button className="w-full py-3 border-2 border-nobu-gold text-nobu-gold text-[1.2rem] tracking-widest uppercase font-medium transition-all duration-300 cursor-pointer hover:bg-nobu-gold hover:text-nobu-black hover:scale-105 hover:shadow-lg hover:shadow-nobu-gold/40">
            Reserve Now
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
