import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const AccordionItem = ({ title, content, idx }) => {
  const [isOpen, setIsOpen] = useState(idx === 0);

  return (
    <div className="border-b border-charcoal/20">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex justify-between items-center text-left focus:outline-none group"
      >
        <span className="font-display text-2xl md:text-3xl text-charcoal group-hover:text-jelly-rust transition-colors">{title}</span>
        <span className="text-2xl text-charcoal/40 font-light transform transition-transform duration-300" style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-lg text-charcoal/60 font-light leading-relaxed pb-8">
              {content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MaterialFilter = () => {
  const [activeCategory, setActiveCategory] = useState('aggregates');

  const categories = {
    'aggregates': [
      { name: '6MM AGGREGATE', image: '/src/assets/agg-6mm.jpg', desc: 'Precision crushed for fine concrete work.' },
      { name: '12MM AGGREGATE', image: '/src/assets/agg-12mm.jpg', desc: 'Optimal interlocking for structural slabs.' },
      { name: '20MM AGGREGATE', image: '/src/assets/agg-20mm.jpg', desc: 'High-strength foundation material.' },
      { name: 'M-SAND', image: '/src/assets/sand-1.jpg', desc: 'Hydro-cyclone washed concrete sand.' },
    ],
    'bricks': [
      { name: '4" SOLID BRICK', image: '/src/assets/4-inch-bg.png', desc: 'Standard partition wall block.' },
      { name: '6" SOLID BRICK', image: '/src/assets/6-inch-bg.png', desc: 'Load-bearing exterior wall block.' },
      { name: '8" SOLID BRICK', image: '/src/assets/8-inch-bg.png', desc: 'Heavy-duty structural brick.' },
    ],
    'aac': [
      { name: '4" AAC BLOCK', image: '/src/assets/4-inch-aac-bg.png', desc: 'Lightweight internal partition block.' },
      { name: '6" AAC BLOCK', image: '/src/assets/6-inch-bg.png', desc: 'Thermal insulated exterior block.' },
      { name: '8" AAC BLOCK', image: '/src/assets/8-inch-bg.png', desc: 'Maximum insulation and fire resistance.' },
    ]
  };

  return (
    <section className="px-12 md:px-24 py-32 w-full border-b border-stone/30">
      <div className="text-xs tracking-[0.2em] text-charcoal/40 font-bold uppercase mb-16 text-center">
        03 &mdash; BROWSE BY GRADE
      </div>
      
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-12 mb-16">
        {['aggregates', 'bricks', 'aac'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-sm tracking-[0.2em] font-bold uppercase pb-2 border-b-2 transition-all ${activeCategory === cat ? 'border-jelly-rust text-jelly-rust' : 'border-transparent text-charcoal/40 hover:text-charcoal'}`}
          >
            {cat === 'aac' ? 'AAC Blocks' : cat}
          </button>
        ))}
      </div>

      {/* Filtered Grid */}
      <motion.div 
        key={activeCategory}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {categories[activeCategory].map((item, idx) => (
          <Link to={`/products/${activeCategory}/1`} key={idx} className="group flex flex-col">
            <div className="aspect-square bg-stone/10 overflow-hidden mb-6 rounded-2xl relative">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
            </div>
            <h4 className="font-display text-2xl text-charcoal group-hover:text-jelly-rust transition-colors mb-2">{item.name}</h4>
            <p className="text-sm font-light text-charcoal/60">{item.desc}</p>
          </Link>
        ))}
      </motion.div>
      
      <div className="flex justify-center mt-16">
        <Link to="/products" className="border border-charcoal/20 px-8 py-3 text-xs tracking-[0.2em] font-bold uppercase hover:bg-charcoal hover:text-warm-white transition-colors">
          VIEW FULL CATALOG
        </Link>
      </div>
    </section>
  );
};

const HorizontalScrollSection = () => {
  const featured = [
    { title: "PREMIUM AAC", img: "/src/assets/6-inch-bg.png" },
    { title: "20MM AGGREGATE", img: "/src/assets/agg-20mm.jpg" },
    { title: "SOLID BRICK", img: "/src/assets/4-inch-bg.png" },
    { title: "M-SAND", img: "/src/assets/sand-1.jpg" },
    { title: "6MM AGGREGATE", img: "/src/assets/agg-6mm.jpg" },
  ];

  return (
    <section className="py-24 bg-charcoal text-warm-white overflow-hidden border-b border-stone/30">
      <div className="px-12 md:px-24 mb-16 flex justify-between items-end">
        <div>
          <div className="text-[10px] tracking-[0.2em] font-bold text-warm-white/40 uppercase mb-4">
            FEATURED STRUCTURAL MATERIALS
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-warm-white">Engineered Additions<span className="text-jelly-rust">.</span></h2>
        </div>
        <div className="hidden md:flex gap-4">
          <button className="w-12 h-12 rounded-full border border-warm-white/20 flex items-center justify-center hover:bg-warm-white hover:text-charcoal transition-colors">←</button>
          <button className="w-12 h-12 rounded-full border border-warm-white/20 flex items-center justify-center hover:bg-warm-white hover:text-charcoal transition-colors">→</button>
        </div>
      </div>
      
      {/* Horizontal Scroll Track */}
      <div className="flex overflow-x-auto gap-8 px-12 md:px-24 pb-12 snap-x hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {featured.map((item, idx) => (
          <div key={idx} className="min-w-[300px] md:min-w-[400px] aspect-[4/5] bg-stone/10 snap-center relative group overflow-hidden rounded-2xl cursor-pointer">
            <img 
              src={item.img} 
              alt={item.title} 
              className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-80" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="font-display text-3xl text-warm-white group-hover:text-jelly-rust transition-colors translate-y-4 group-hover:translate-y-0 duration-500">{item.title}</h3>
              <div className="h-[2px] w-0 bg-jelly-rust mt-4 group-hover:w-12 transition-all duration-500"></div>
            </div>
          </div>
        ))}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}} />
    </section>
  );
};

export default function Home() {
  const materials = [
    {
      num: '01',
      title: 'AGGREGATES',
      subtitle: 'Crushed stone, graded with discipline.',
      description: 'The family\'s relationship with stone began in 1975. Aggregates carry that knowledge forward — material reduced to its most honest form, prepared for structures that stay.',
      imageOverlayText: '[ PRODUCT PHOTOGRAPH — AGGREGATES ]',
      bgImage: '/src/assets/aggregates.png' 
    },
    {
      num: '02',
      title: 'BRICKS / BLOCKS',
      subtitle: 'The building unit, reconsidered.',
      description: 'Brick and block — one material family, shaped for walls that become homes, and homes that become memory.',
      imageOverlayText: '[ PRODUCT PHOTOGRAPH — BRICKS / BLOCKS ]',
      bgImage: '/src/assets/4-inch-aac-bg.png' 
    },
    {
      num: '03',
      title: 'SPECIALTY MATERIALS',
      subtitle: 'The range evolves as the journey continues.',
      description: 'Beyond standard blocks and aggregates, we supply precision-engineered materials for unique architectural demands.',
      imageOverlayText: '[ PRODUCT PHOTOGRAPH — SPECIALTY ]',
      bgImage: 'https://images.unsplash.com/photo-1516158288599-7f3945c22880?q=80&w=1000&auto=format&fit=crop'
    }
  ];

  return (
    <div className="bg-warm-white text-charcoal min-h-screen font-body pt-20">
      
      {/* Full-bleed Hero Section */}
      <section className="relative w-full h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden bg-charcoal">
        {/* Background Image Layer */}
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(/src/assets/hero_bg.jpg)',
            filter: 'brightness(0.5) grayscale(0.2)' 
          }}
        />
        
        {/* Subtle overlay gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-transparent to-charcoal/80"></div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[10px] tracking-[0.4em] font-bold text-warm-white/70 uppercase mb-8"
          >
            MARUTII ROCKS PRESENTS
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-display text-6xl md:text-8xl lg:text-[7rem] text-warm-white leading-[1.1] mb-8"
          >
            Build what <br className="hidden md:block"/> comes next<span className="text-jelly-rust">.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-xl text-warm-white/80 font-light max-w-2xl mb-16"
          >
            Premium solid cement bricks, AAC blocks, and crushed aggregates. Engineered for structural integrity, designed for structures that stay.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <Link to="/products" className="bg-jelly-rust text-warm-white px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-jelly-red transition-colors">
              VIEW CATALOG
            </Link>
            <Link to="/contact" className="border border-warm-white/30 text-warm-white px-10 py-5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-warm-white hover:text-charcoal transition-colors">
              ENQUIRE NOW
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[9px] tracking-[0.3em] font-bold text-warm-white/50 uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-warm-white/50 to-transparent"></div>
        </motion.div>
      </section>

      {/* Featured Horizontal Scroll */}
      <HorizontalScrollSection />

      {/* Intro Section (Blueprint alignment) */}
      <section className="px-12 md:px-24 py-24 w-full border-b border-stone/30 mt-12">
        <div className="text-xs tracking-[0.2em] text-charcoal/40 font-bold uppercase mb-16">
          01 &mdash; THE MATERIAL
        </div>
        
        <div className="flex flex-col lg:flex-row justify-between items-end gap-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl md:text-7xl text-charcoal leading-[1.1] lg:w-1/2"
          >
            Every structure begins <br />
            with material<span className="text-jelly-rust">.</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-charcoal/60 leading-relaxed font-light lg:w-1/3 pb-4"
          >
            Before a wall becomes a home, before a home becomes a memory &mdash; 
            there is stone, crushed and graded; there is brick, formed and finished. 
            This is where Marutii Rocks lives.
          </motion.p>
        </div>
      </section>

      {/* Materials Grid */}
      <section className="w-full px-0">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone/30 border-b border-stone/30">
          {materials.map((item, idx) => (
            <motion.div 
              key={item.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group flex flex-col h-full bg-warm-white"
            >
              {/* Image Header */}
              <div className="aspect-[4/3] relative overflow-hidden bg-stone/10 border-b border-stone/30 flex items-end justify-center p-6">
                {item.bgImage ? (
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                    style={{ backgroundImage: `url(${item.bgImage})` }}
                  />
                ) : (
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,rgba(0,0,0,0.02)_10px,rgba(0,0,0,0.02)_11px)]" />
                )}

                <span className="relative z-10 text-[10px] tracking-[0.2em] font-bold text-white uppercase drop-shadow-md">
                  {item.imageOverlayText}
                </span>
                
                {item.bgImage && <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>}
              </div>

              {/* Card Content */}
              <div className="p-10 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-display text-4xl text-charcoal max-w-[80%] uppercase">{item.title}</h3>
                  <span className="text-xs text-charcoal/40 font-bold">{item.num}</span>
                </div>
                
                <p className="font-display italic text-2xl text-charcoal/80 mb-8">
                  {item.subtitle}
                </p>
                
                <p className="font-body text-base text-charcoal/60 leading-relaxed font-light mb-12">
                  {item.description}
                </p>

                <div className="mt-auto pt-8 border-t border-stone/20">
                  <div className="text-[10px] tracking-[0.2em] text-charcoal/30 font-bold uppercase mb-12">
                    [ TECHNICAL SPECIFICATIONS &mdash; <br />PLACEHOLDER ]
                  </div>
                  
                  <Link to="/products" className="text-xs tracking-[0.2em] font-bold uppercase text-charcoal group-hover:text-jelly-rust transition-colors flex items-center gap-2 border-b border-charcoal/20 pb-2 w-max">
                    EXPLORE THE MATERIAL 
                    <span className="text-lg leading-none transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">↗</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Manufacturing Craftsmanship Accordion */}
      <section className="px-12 md:px-24 py-32 w-full border-b border-stone/30 bg-stone/5">
        <div className="flex flex-col lg:flex-row gap-24">
          <div className="lg:w-1/2">
            <div className="text-xs tracking-[0.2em] text-charcoal/40 font-bold uppercase mb-16">
              02 &mdash; MANUFACTURING & CRAFT
            </div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-5xl md:text-7xl text-charcoal leading-[1.1] mb-8"
            >
              The Science <br />
              of Strength<span className="text-jelly-rust">.</span>
            </motion.h2>
            <p className="text-xl text-charcoal/60 leading-relaxed font-light mb-12">
              From the raw granite of the quarry to the mist-curing chambers, our processes are engineered to maximize structural integrity and longevity.
            </p>
            <div className="aspect-[4/3] w-full bg-stone/20 overflow-hidden rounded-xl">
              <img src="/src/assets/vintage_crusher.jpg" alt="Quarry Operations" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
          </div>
          
          <div className="lg:w-1/2 flex flex-col justify-center">
            {[
              { title: "The Quarry & Crushing", content: "Our aggregates are sourced from prime granite reserves. We utilize advanced multi-stage crushing and VSI (Vertical Shaft Impactor) technology to ensure perfectly cubical particle shapes, crucial for concrete interlocking." },
              { title: "M-Sand Washing Process", content: "Raw crushed sand passes through state-of-the-art hydro-cyclone washing plants. This removes deleterious silt and perfectly balances the micro-fines, resulting in plastering and concrete sand that outperforms river sand." },
              { title: "High-Pressure Autoclaving", content: "Our AAC blocks undergo 12 hours of high-pressure steam curing in massive autoclaves. This precise thermodynamic process forms the tobermorite crystalline structure, giving the blocks exceptional strength at a fraction of the weight." },
              { title: "Mist-Curing Solid Bricks", content: "Unlike traditional drying, our solid cement bricks are cured in controlled 90%+ humidity mist chambers for 72 hours. This maximizes cement hydration, eliminating shrinkage cracks and boosting compressive strength beyond 10 N/mm²." }
            ].map((item, idx) => (
              <AccordionItem key={idx} title={item.title} content={item.content} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Material Filter */}
      <MaterialFilter />

      {/* Footer Disclaimer */}
        <div className="py-12 px-12 text-center text-[10px] tracking-[0.2em] text-charcoal/30 font-bold uppercase">
          [ PRODUCT SPECIFICATIONS, SIZES AND CERTIFICATIONS &mdash; CMS PLACEHOLDER : PUBLISHED AS THE BRAND SUPPLIES VERIFIED DATA ]
        </div>
      </section>
    </div>
  );
}
