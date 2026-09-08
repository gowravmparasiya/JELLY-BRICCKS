import { motion } from 'framer-motion';

const familyData = [
  {
    num: 'I',
    imagePlaceholder: '/src/assets/vintage_crusher.jpg', // AI generated vintage photo
    yearLocation: '1975 — BHUJ, KUTCH',
    name: 'Late Shri Dhanji Lal Parasiya',
    subtitle: 'STONE CRUSHER — THE BEGINNING'
  },
  {
    num: 'II',
    imagePlaceholder: 'https://images.unsplash.com/photo-1542156822-6924d1a71ace?q=80&w=800&auto=format&fit=crop', // Stock founder portrait
    yearLocation: '1986 — VIJAYAWADA',
    name: 'Late Shri Jayanthi Lal Dhanji Lal Parasiya',
    subtitle: 'SAWMILL — THE JOURNEY EXPANDS'
  },
  {
    num: 'III',
    imagePlaceholder: 'https://images.unsplash.com/photo-1508215885820-4585e5610d28?q=80&w=800&auto=format&fit=crop', // Stock industrial archive
    yearLocation: '1990 — BENGALURU / NELAMANGALA',
    name: 'Shiv Shakthi Stone Crusher',
    subtitle: 'THE MATERIAL JOURNEY CONTINUES'
  },
  {
    num: 'IV',
    imagePlaceholder: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop', // Stock dual portraits
    yearLocation: '2006 — PRESENT · BENGALURU',
    name: 'Manoj & Rohith Jayanthilal Parasiya',
    subtitle: 'MARUTII ROCKS — THE NEXT CHAPTER'
  }
];

export default function Family() {
  return (
    <div className="bg-warm-white text-charcoal min-h-screen font-body pt-20">
      
      {/* Intro Section */}
      <section className="px-12 py-24 w-full border-b border-stone/30">
        <div className="text-xs tracking-[0.2em] text-charcoal/40 font-bold uppercase mb-16">
          03 &mdash; THE FAMILY
        </div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-7xl md:text-8xl text-charcoal leading-[1.1] mb-12"
        >
          Before the material, <br />
          there was a family<span className="text-jelly-rust">.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-charcoal/60 max-w-2xl leading-relaxed font-light"
        >
          Three generations. Decades of material experience. The story moved across 
          places, businesses and generations &mdash; from stone crushing to sawmill 
          operations, from Shiv Shakthi Stone Crusher to Marutii Rocks.
        </motion.p>
      </section>

      {/* Timeline List */}
      <section className="w-full pb-32">
        {familyData.map((item, idx) => (
          <motion.div 
            key={item.num}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row items-center border-b border-stone/30 py-24 px-12 group"
          >
            {/* Numeral */}
            <div className="w-full lg:w-1/12 mb-12 lg:mb-0">
              <span className="font-display text-7xl text-stone/40 group-hover:text-charcoal/40 transition-colors duration-500">
                {item.num}
              </span>
            </div>

            {/* Image Placeholder */}
            <div className="w-full lg:w-5/12 pr-0 lg:pr-16 mb-12 lg:mb-0">
              <div className="aspect-[4/3] bg-stone/10 border border-stone/30 relative overflow-hidden flex items-center justify-center p-0 text-center">
                <motion.img 
                  src={item.imagePlaceholder} 
                  alt={item.name}
                  className="w-full h-full object-cover filter grayscale opacity-80 mix-blend-multiply group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                />
                {/* Corner markers */}
                <div className="absolute top-4 left-4 text-stone/40 text-xs">+</div>
                <div className="absolute top-4 right-4 text-stone/40 text-xs">+</div>
                <div className="absolute bottom-4 left-4 text-stone/40 text-xs">+</div>
                <div className="absolute bottom-4 right-4 text-stone/40 text-xs">+</div>
              </div>
            </div>

            {/* Text Content */}
            <div className="w-full lg:w-6/12 pl-0 lg:pl-16">
              <div className="text-xs tracking-[0.2em] text-jelly-rust font-bold uppercase mb-6">
                {item.yearLocation}
              </div>
              <h3 className="font-display text-5xl text-charcoal mb-4">
                {item.name}
              </h3>
              <div className="text-xs tracking-[0.2em] text-charcoal/40 font-bold uppercase">
                {item.subtitle}
              </div>
            </div>
          </motion.div>
        ))}
      </section>

    </div>
  );
}
