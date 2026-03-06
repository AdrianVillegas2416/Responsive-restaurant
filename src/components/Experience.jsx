const Experience = () => {
  return (
    <section className="w-full bg-nobu-black py-32 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          {/* Text Content */}
          <div>
            <p className="text-nobu-gold text-[1.2rem] tracking-[0.3em] uppercase mb-4 font-light">
              Our Promise to You
            </p>
            <h2 className="text-[3.5rem] lg:text-[4.5rem] font-serif text-nobu-cream mb-8 leading-tight">
              More Than Just a Meal
            </h2>
            <p className="text-[1.5rem] text-nobu-cream/70 font-light leading-relaxed mb-6">
              At Golden Era, we believe that dining out is about more than just food—it's about creating a home away from home. Our philosophy centers on making every guest feel valued and cherished, ensuring each visit is as comforting as it is delicious.
            </p>
            <p className="text-[1.5rem] text-nobu-cream/70 font-light leading-relaxed mb-8">
              We take pride in not just serving meals, but in crafting experiences that bring people together. From our warm welcome to our attentive service, every detail is designed to make you feel like family. Our doors are always open, ready to welcome you back, whatever the season or occasion.
            </p>
            <a
              href="#about"
              className="inline-flex items-center text-nobu-gold text-[1.3rem] tracking-wider uppercase hover:text-nobu-light-gold transition-colors group"
            >
              Learn More
              <i className="fas fa-arrow-right ml-3 group-hover:translate-x-2 transition-transform"></i>
            </a>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"
                alt="Fine Dining Experience"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 border border-nobu-gold/30 -z-10"></div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pt-16 border-t border-nobu-grey/30">
          <div className="text-center">
            <h3 className="text-[4rem] font-serif text-nobu-gold mb-2">10+</h3>
            <p className="text-[1.3rem] text-nobu-cream/60 tracking-wider uppercase font-light">Years of Service</p>
          </div>
          <div className="text-center">
            <h3 className="text-[4rem] font-serif text-nobu-gold mb-2">1K+</h3>
            <p className="text-[1.3rem] text-nobu-cream/60 tracking-wider uppercase font-light">Happy Guests</p>
          </div>
          <div className="text-center">
            <h3 className="text-[4rem] font-serif text-nobu-gold mb-2">52</h3>
            <p className="text-[1.3rem] text-nobu-cream/60 tracking-wider uppercase font-light">Weeks of Buffet</p>
            <p className="text-nobu-gold/70 text-sm mt-1">Every weekend</p>
          </div>
          <div className="text-center">
            <h3 className="text-[4rem] font-serif text-nobu-gold mb-2">100%</h3>
            <p className="text-[1.3rem] text-nobu-cream/60 tracking-wider uppercase font-light">Satisfaction</p>
            <p className="text-nobu-gold/70 text-sm mt-1">Guaranteed</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
