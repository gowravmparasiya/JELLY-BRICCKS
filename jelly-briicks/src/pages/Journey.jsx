import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const journeyData = [
  {
    id: 'kutch',
    year: '1975',
    location: 'BHUJ, KUTCH',
    title: 'THE BEGINNING',
    name: 'Late Shri Dhanji Lal Parasiya',
    type: 'STONE CRUSHER',
    description: 'The foundation was laid with a single stone crusher in Gujarat. This established the family\'s core philosophy: a deep respect for the material and an uncompromising approach to quality.',
    top: '48%',
    left: '15%',
  },
  {
    id: 'vijayawada',
    year: '1986',
    location: 'VIJAYAWADA',
    title: 'THE NEXT CHAPTER',
    name: 'Late Shri Jayanthi Lal Dhanji Lal Parasiya',
    type: 'SAWMILL',
    description: 'The next chapter began in Vijayawada with the establishment of a sawmill. This expanded the family footprint in the material sector and deepened our understanding of industrial processing and supply chains.',
    top: '72%',
    left: '42%',
  },
  {
    id: 'bengaluru1',
    year: '1990',
    location: 'BENGALURU / NELAMANGALA',
    title: 'NEW HORIZONS',
    name: 'Shiv Shakthi Stone Crusher',
    type: 'STONE CRUSHER',
    description: 'The family moved to Bengaluru and continued its journey in the construction-material industry through Shiv Shakthi Stone Crusher. This marked a pivotal return to stone and aggregates in a rapidly growing metropolis.',
    top: '84%',
    left: '31%',
  },
  {
    id: 'bengaluru2',
    year: '2006',
    location: 'BENGALURU',
    title: 'THE FOUNDATION',
    name: 'MARUTII ROCKS',
    type: 'COMPANY FOUNDED',
    description: 'The Shiv Shakthi chapter evolved and the next era began. Marutii Rocks became the foundation for the present-day business, establishing a modern, premium standard for building materials that endure.',
    top: '86%',
    left: '33%',
  }
];

export default function JourneyMap() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);
  const sectionEls = useRef([]);

  // Scroll the right panel to a specific section
  const scrollToSection = (index) => {
    const el = sectionEls.current[index];
    const container = scrollContainerRef.current;
    if (!el || !container) return;
    container.scrollTo({
      top: el.offsetTop - container.offsetTop - 80,
      behavior: 'smooth',
    });
  };

  // Detect which section is in view as the right panel scrolls
  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const midpoint = container.scrollTop + container.clientHeight * 0.4;
    let closest = 0;
    sectionEls.current.forEach((el, idx) => {
      if (el && el.offsetTop <= midpoint) closest = idx;
    });
    setActiveIndex(closest);
  }, []);

  return (
    <div className="bg-jelly-dark text-stone font-body flex flex-col" style={{ height: '100dvh', paddingTop: '96px' }}>

      {/* Top Header */}
      <div className="w-full px-12 py-5 flex justify-between items-center border-b border-white/5 shrink-0 bg-jelly-dark z-20">
        <div className="text-xs tracking-[0.2em] text-white/40 font-bold uppercase">
          02 &mdash; THE JOURNEY
        </div>
        <div className="text-xs tracking-[0.2em] text-white/40 font-bold flex gap-6">
          {journeyData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSection(idx)}
              className={`hover:text-jelly-rust transition-colors ${activeIndex === idx ? 'text-jelly-rust' : ''}`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Split Screen Body */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT — Map Watermark (Absolute on Mobile, Side-by-Side on Desktop) */}
        <div className="absolute lg:relative inset-0 w-full lg:w-1/2 flex shrink-0 items-center justify-center overflow-hidden pointer-events-none lg:pointer-events-auto z-0 opacity-40 lg:opacity-100">
          <div className="relative w-full max-w-[580px] aspect-square mx-auto px-6 md:px-12">

            {/* India map watermark */}
            <img
              src="/assets/india_map.svg"
              alt="India Map"
              className="absolute inset-0 w-full h-full object-contain opacity-10 pointer-events-none"
            />

            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

            {/* Animated connecting path */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <path
                d={`M ${parseFloat(journeyData[0].left)} ${parseFloat(journeyData[0].top)}
                    L ${parseFloat(journeyData[1].left)} ${parseFloat(journeyData[1].top)}
                    L ${parseFloat(journeyData[2].left)} ${parseFloat(journeyData[2].top)}
                    L ${parseFloat(journeyData[3].left)} ${parseFloat(journeyData[3].top)}`}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="0.5"
                strokeDasharray="2 2"
              />
              {journeyData.slice(0, -1).map((node, idx) => {
                const next = journeyData[idx + 1];
                return (
                  <motion.path
                    key={`seg-${idx}`}
                    d={`M ${parseFloat(node.left)} ${parseFloat(node.top)} L ${parseFloat(next.left)} ${parseFloat(next.top)}`}
                    stroke="#c87a5d"
                    strokeWidth="0.5"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: activeIndex > idx ? 1 : 0 }}
                    transition={{ duration: 1, ease: 'easeInOut' }}
                  />
                );
              })}
            </svg>

            {/* Nodes */}
            {journeyData.map((node, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={node.id}
                  onClick={() => scrollToSection(idx)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group pointer-events-auto"
                  style={{ top: node.top, left: node.left }}
                >
                  <div className={`absolute w-12 md:w-16 h-12 md:h-16 rounded-full border transition-all duration-700 ${isActive ? 'border-jelly-rust opacity-40 scale-100' : 'border-white/10 opacity-0 scale-50 group-hover:opacity-20 group-hover:scale-75'}`} />
                  <div className={`w-3 md:w-4 h-3 md:h-4 rounded-full transition-all duration-500 ${isActive ? 'bg-jelly-rust shadow-[0_0_20px_rgba(200,122,93,0.8)]' : 'bg-white/20 group-hover:bg-white/60'}`} />
                  <div className={`absolute left-6 md:left-8 whitespace-nowrap transition-all duration-500 hidden md:block ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-40 group-hover:translate-x-0'}`}>
                    <div className="text-white text-xs font-bold tracking-[0.2em]">{node.location}</div>
                    <div className="text-jelly-rust text-xs font-bold tracking-widest mt-1">{node.year}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT — Scrollable Text Panel */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="w-full lg:w-1/2 overflow-y-auto px-6 md:px-16 relative z-10"
          style={{ scrollbarWidth: 'none' }}
          data-lenis-prevent="true"
        >
          <style dangerouslySetInnerHTML={{ __html: `.journey-scroll::-webkit-scrollbar { display: none; }` }} />

          {/* Vertical sidebar nav dots */}
          <div className="hidden lg:flex flex-col gap-8 fixed right-10 top-1/2 -translate-y-1/2 z-50">
            {journeyData.map((node, idx) => (
              <button
                key={`nav-${idx}`}
                onClick={() => scrollToSection(idx)}
                className="flex items-center justify-end gap-3 group"
              >
                <span className={`text-[10px] tracking-widest font-bold uppercase transition-all duration-300 ${activeIndex === idx ? 'text-jelly-rust opacity-100' : 'text-white/30 opacity-0 group-hover:opacity-100'}`}>
                  {node.year}
                </span>
                <div className={`w-[2px] transition-all duration-300 ${activeIndex === idx ? 'h-8 bg-jelly-rust' : 'h-3 bg-white/20 group-hover:bg-white/50'}`} />
              </button>
            ))}
          </div>

          {/* Text Sections */}
          {journeyData.map((node, idx) => (
            <div
              key={node.id}
              ref={(el) => { sectionEls.current[idx] = el; }}
              className="min-h-[85vh] flex flex-col justify-center py-16"
            >
              <motion.div
                initial={{ opacity: 0.15, x: 30 }}
                animate={activeIndex === idx ? { opacity: 1, x: 0 } : { opacity: 0.15, x: 30 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <h2 className={`font-display text-[8rem] md:text-[10rem] leading-none mb-2 transition-colors duration-700 ${activeIndex === idx ? 'text-jelly-rust' : 'text-white/10'}`}>
                  {node.year}
                </h2>
                <div className="text-xs tracking-[0.3em] text-white/40 font-bold mb-10 uppercase">
                  {node.location}
                </div>
                <h3 className="font-display text-5xl md:text-6xl text-white mb-6">
                  {node.title}
                </h3>
                <p className="font-display italic text-2xl text-stone/70 mb-3">
                  {node.name}
                </p>
                <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold mb-10 uppercase">
                  {node.type}
                </div>
                <p className="font-body text-lg text-white/55 max-w-lg leading-relaxed font-light">
                  {node.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
