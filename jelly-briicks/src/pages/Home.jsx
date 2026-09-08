import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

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
        <div 
          className="absolute inset-0 bg-cover bg-center transform scale-105"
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

        {/* Footer Disclaimer */}
        <div className="py-12 px-12 text-center text-[10px] tracking-[0.2em] text-charcoal/30 font-bold uppercase">
          [ PRODUCT SPECIFICATIONS, SIZES AND CERTIFICATIONS &mdash; CMS PLACEHOLDER : PUBLISHED AS THE BRAND SUPPLIES VERIFIED DATA ]
        </div>
      </section>
    </div>
  );
}
