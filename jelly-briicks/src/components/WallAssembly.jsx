import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const layers = [
  {
    id: 'structure',
    name: '1. Structure',
    material: 'Aggregates & M-Sand',
    desc: 'The load-bearing core. Our 20mm & 40mm granite aggregates combined with washed M-Sand form high-strength M30+ grade structural concrete.',
    color: '#2a2a2a',
    bg: 'url(/assets/agg-20mm.jpg)',
    zIndex: 10,
  },
  {
    id: 'masonry',
    name: '2. Masonry',
    material: 'AAC Blocks / Solid Bricks',
    desc: 'The thermal and physical barrier. Our precision mist-cured bricks and autoclaved blocks form perfectly plumb walls with exceptional fire resistance.',
    color: '#3d3836',
    bg: 'url(/assets/8-inch-bg.png)',
    zIndex: 20,
  },
  {
    id: 'plaster',
    name: '3. Plaster',
    material: 'C-Sand (Plastering)',
    desc: 'The finishing foundation. Premium micro-fine crushed sand creates a perfectly smooth, zero-crack plastering surface ready for paint.',
    color: '#8b8b8b',
    bg: 'url(/assets/c-sand.jpg)',
    zIndex: 30,
  },
  {
    id: 'finish',
    name: '4. Finish',
    material: 'Premium Paint / Facade',
    desc: 'The final aesthetic layer. Built upon the flawless geometry of Marutii Rocks materials, requiring less putty and fewer coats of paint.',
    color: '#C87A5D',
    bg: 'none',
    zIndex: 40,
  }
];

export default function WallAssembly() {
  const [activeLayer, setActiveLayer] = useState(3); // Start with Finish

  return (
    <section className="px-8 md:px-20 py-32 border-b border-white/[0.06] bg-[#030303] flex flex-col lg:flex-row items-center gap-16">
      
      {/* Left: Interactive Visualizer */}
      <div className="w-full lg:w-1/2 h-[500px] relative rounded-xl overflow-hidden glass shadow-2xl border border-white/10">
        <AnimatePresence>
          {layers.map((layer, idx) => (
            idx <= activeLayer && (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ 
                  backgroundColor: layer.bg === 'none' ? layer.color : '#111', 
                  backgroundImage: layer.bg !== 'none' ? layer.bg : 'none',
                  zIndex: layer.zIndex,
                  filter: layer.bg !== 'none' ? 'brightness(0.6) contrast(1.2)' : 'none'
                }}
              >
                {layer.id === 'finish' && (
                  <div className="absolute inset-0 bg-jelly-rust opacity-90 mix-blend-multiply" />
                )}
                <div className="absolute bottom-8 left-8 p-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg">
                  <div className="text-[10px] tracking-widest uppercase text-white/50 mb-1">{layer.name}</div>
                  <div className="text-sm font-bold text-white tracking-widest">{layer.material}</div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      {/* Right: Controls & Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-6">
          INTERACTIVE WALL ASSEMBLY
        </div>
        <h2 className="font-display text-4xl md:text-5xl text-white leading-tight mb-8">
          The Anatomy of a <br/><span className="italic text-white/50">Perfect Wall.</span>
        </h2>
        
        <p className="text-white/50 font-light leading-relaxed mb-12 max-w-lg">
          A structure is only as strong as its layers. Click through the assembly below to strip back the facade and see how Marutii Rocks materials form the DNA of modern construction.
        </p>

        {/* Layer Controls */}
        <div className="flex flex-col gap-3 max-w-md">
          {[...layers].reverse().map((layer, reversedIdx) => {
            const actualIdx = 3 - reversedIdx;
            const isActive = activeLayer === actualIdx;
            return (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(actualIdx)}
                className={`text-left p-5 border-l-2 transition-all duration-300 ${
                  isActive 
                    ? 'border-jelly-rust bg-white/[0.03]' 
                    : 'border-white/[0.05] hover:border-white/20 hover:bg-white/[0.01]'
                }`}
              >
                <div className={`text-xs tracking-[0.2em] font-bold uppercase mb-2 ${isActive ? 'text-white' : 'text-white/40'}`}>
                  {layer.name}
                </div>
                <div className={`text-sm font-light leading-relaxed transition-all duration-300 ${isActive ? 'text-white/70 h-auto opacity-100 mt-2' : 'h-0 opacity-0 overflow-hidden'}`}>
                  {layer.desc}
                </div>
              </button>
            );
          })}
        </div>

      </div>

    </section>
  );
}
