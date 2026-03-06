const Menu = () => {
  const menuItems = [
    {
      id: 1,
      name: 'Pho Soup',
      description: 'Served with rice noodle — your choice of chicken or beef',
      price: '16.99',
      image: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      name: 'Pad Thai',
      description: 'Classic Thai stir-fried rice noodles with your choice of protein',
      price: '17.99',
      image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      name: 'Vermicelli Bowl',
      description: 'Served with salad & fish sauce — add spring roll or skewers',
      price: '16.99',
      image: '/bowl.jpg',
    },
  ];

  return (
    <section id="menu" className="w-full bg-nobu-dark py-32 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="text-nobu-gold text-[1.2rem] tracking-[0.3em] uppercase mb-4 font-light">
            Chinese · Vietnamese · Thai
          </p>
          <h2 className="text-[4rem] lg:text-[5.5rem] font-serif text-nobu-cream mb-6 tracking-wide">
            Our Menu
          </h2>
          <div className="w-24 h-[1px] bg-nobu-gold mx-auto"></div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden mb-6 aspect-[4/3]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-nobu-black/20 group-hover:bg-nobu-black/40 transition-colors duration-500"></div>
              </div>

              {/* Content */}
              <div className="text-left">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-[2rem] font-serif text-nobu-cream group-hover:text-nobu-gold transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-[1.6rem] text-nobu-gold font-light ml-4">
                    ${item.price}
                  </span>
                </div>
                <p className="text-[1.3rem] text-nobu-cream/60 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="text-center mt-20">
          <a
            href="/menu.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 border-2 border-nobu-gold text-nobu-gold text-[1.2rem] tracking-widest uppercase font-medium transition-all duration-300 cursor-pointer hover:bg-nobu-gold hover:text-nobu-black hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-nobu-gold/40"
          >
            Check Our Full Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;
