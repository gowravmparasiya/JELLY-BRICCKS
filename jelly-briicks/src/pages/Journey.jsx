import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';

const journeyData = [
  {
    id: 'kutch',
    year: '1975',
    location: 'BHUJ, KUTCH',
    title: 'THE BEGINNING',
    name: 'Late Shri Dhanji Lal Parasiya',
    type: 'STONE CRUSHER',
    description: 'The business began with a single stone crusher in Gujarat, built on steady work and honest material quality.',
    top: '43.7%',
    left: '5.4%',
    labelAlign: 'right',
  },
  {
    id: 'vijayawada',
    year: '1986',
    location: 'VIJAYAWADA',
    title: 'THE NEXT CHAPTER',
    name: 'Late Shri Jayanthi Lal Dhanji Lal Parasiya',
    type: 'SAWMILL',
    description: 'The next chapter began in Vijayawada with a sawmill operation, expanding the family footprint in construction supply and industrial timber processing.',
    top: '68.0%',
    left: '41.7%',
    labelAlign: 'right',
  },
  {
    id: 'bengaluru1',
    year: '1998',
    location: 'NELAMANGALA, BENGALURU',
    title: 'STONE CRUSHING HERITAGE',
    name: 'Shiv Shakthi Stone Crusher',
    type: 'ESTABLISHED BY JAYANTHILAL',
    description: 'Founded and established in 1998 by Jayanthilal in Nelamangala, Bengaluru — laying the raw-material quality and stone crushing foundation behind Marutii Rocks.',
    top: '78.3%',
    left: '24.6%',
    labelAlign: 'right',
    hasModal: true,
  },
  {
    id: 'bengaluru2',
    year: '2006',
    location: 'BENGALURU',
    title: 'THE FOUNDATION',
    name: 'MARUTII ROCKS',
    type: 'COMPANY FOUNDED',
    description: 'Shiv Shakthi Stone Crusher grew into Marutii Rocks, forming the base for our present-day quarrying, crushing, and solid cement block manufacturing operations.',
    top: '81.6%',
    left: '27.8%',
    labelAlign: 'right',
  },
];

export default function JourneyMap({ onOpenHeritage }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const scrollContainerRef = useRef(null);
  const sectionEls = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Scroll the right panel (desktop) or window (mobile) to a specific milestone
  const scrollToSection = (index) => {
    const el = sectionEls.current[index];
    if (!el) return;
    if (isDesktop && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      container.scrollTo({
        top: el.offsetTop - container.offsetTop - 80,
        behavior: 'smooth',
      });
    } else {
      const targetY = el.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      setActiveIndex(index);
    }
  };

  // Detect active milestone in desktop split panel
  const handleScroll = useCallback(() => {
    if (!isDesktop) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    const midpoint = container.scrollTop + container.clientHeight * 0.4;
    let closest = 0;
    sectionEls.current.forEach((el, idx) => {
      if (el && el.offsetTop <= midpoint) closest = idx;
    });
    setActiveIndex(closest);
  }, [isDesktop]);

  // Update active milestone cleanly on mobile window scroll without trapping touch events
  useEffect(() => {
    if (isDesktop) return undefined;
    const onWindowScroll = () => {
      const midY = window.innerHeight * 0.45;
      let closest = 0;
      sectionEls.current.forEach((el, idx) => {
        if (el && el.getBoundingClientRect().top <= midY) closest = idx;
      });
      setActiveIndex(closest);
    };
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', onWindowScroll);
  }, [isDesktop]);

  return (
    <div className="bg-jelly-dark text-stone font-body flex flex-col pt-24 lg:h-[100dvh] lg:overflow-hidden overflow-x-clip">
      {/* Top Header */}
      <div className="w-full px-6 md:px-12 py-5 flex justify-between items-center border-b border-white/5 shrink-0 bg-jelly-dark z-20">
        <div className="text-xs tracking-[0.2em] text-white/60 font-bold uppercase">
          02 &mdash; THE JOURNEY
        </div>
        <div className="text-xs tracking-[0.2em] text-white/60 font-bold flex gap-4 sm:gap-6">
          {journeyData.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSection(idx)}
              className={`hover:text-jelly-rust transition-colors cursor-pointer ${
                activeIndex === idx ? 'text-jelly-rust' : ''
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Split Screen Body (Natural vertical flow on mobile, pinned split-screen on desktop) */}
      <div className="relative flex flex-col lg:flex-row flex-1 lg:overflow-hidden">
        {/* LEFT — Interactive Map */}
        <div className="relative w-full lg:w-1/2 py-8 lg:py-0 px-4 lg:px-8 flex flex-col shrink-0 items-center justify-center overflow-hidden border-b border-white/[0.06] lg:border-b-0 z-0 opacity-95 lg:opacity-100">
          <div className="relative w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[560px] aspect-square mx-auto">
            {/* India map watermark with highlighted GJ, AP & KA state borders */}
            <img
              src="/assets/india_map.svg"
              alt="India Map highlighting Gujarat, Andhra Pradesh, and Karnataka"
              className="absolute inset-0 w-full h-full object-contain opacity-95 pointer-events-none"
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
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="0.45"
                strokeDasharray="1.8 1.8"
              />
              {journeyData.slice(0, -1).map((node, idx) => {
                const next = journeyData[idx + 1];
                return (
                  <motion.path
                    key={`seg-${idx}`}
                    d={`M ${parseFloat(node.left)} ${parseFloat(node.top)} L ${parseFloat(next.left)} ${parseFloat(next.top)}`}
                    stroke="#c87a5d"
                    strokeWidth="0.55"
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
              const isLeftLabel = node.labelAlign === 'left';
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => scrollToSection(idx)}
                  aria-label={`${node.year} ${node.location}`}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group pointer-events-auto cursor-pointer p-1.5 ${
                    isActive ? 'z-20' : 'z-10'
                  }`}
                  style={{ top: node.top, left: node.left }}
                >
                  <div
                    className={`absolute w-10 md:w-14 h-10 md:h-14 rounded-full border transition-all duration-700 pointer-events-none ${
                      isActive ? 'border-jelly-rust opacity-50 scale-100' : 'border-white/10 opacity-0 scale-50 group-hover:opacity-25 group-hover:scale-75'
                    }`}
                  />
                  <div
                    className={`w-2.5 md:w-3.5 h-2.5 md:h-3.5 rounded-full transition-all duration-500 ${
                      isActive
                        ? 'bg-jelly-rust ring-2 ring-white/80 shadow-[0_0_20px_rgba(200,122,93,0.9)]'
                        : 'bg-white/40 group-hover:bg-white/80'
                    }`}
                  />
                  <div
                    className={`absolute whitespace-nowrap transition-all duration-500 pointer-events-none px-2 py-1 rounded bg-black/75 backdrop-blur-sm border border-white/10 ${
                      isLeftLabel ? 'right-6 md:right-7 text-right' : 'left-6 md:left-7 text-left'
                    } ${
                      isActive ? 'opacity-100 translate-x-0' : 'hidden md:block opacity-0 group-hover:opacity-60'
                    }`}
                  >
                    <div className="text-white text-[9px] md:text-[11px] font-bold tracking-[0.18em] leading-none">
                      {node.location}
                    </div>
                    <div className="text-jelly-rust text-[9px] md:text-[10px] font-bold tracking-widest mt-1 leading-none">
                      {node.year}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* State Boundary Color Key (placed cleanly below map silhouette so it never overlaps on mobile) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[9px] tracking-[0.18em] uppercase font-bold text-white/75 pointer-events-none">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm border-2 border-[#FF9933] bg-[#FF9933]/20" />
              GJ · Kesari
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm border-2 border-[#4F46E5] bg-[#4F46E5]/20" />
              AP · Indigo
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm overflow-hidden flex flex-col border border-white/25">
                <span className="flex-1 bg-[#FACC15]" />
                <span className="flex-1 bg-[#DC2626]" />
              </span>
              KA · State Flag
            </span>
          </div>
        </div>

        {/* RIGHT — Scrollable Text Panel (flows naturally with page on mobile, independently scrollable on desktop) */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="w-full lg:w-1/2 lg:overflow-y-auto overflow-x-hidden px-6 md:px-16 relative z-10 no-scrollbar"
          data-lenis-prevent={isDesktop ? 'true' : undefined}
        >
          {journeyData.map((node, idx) => (
            <div
              key={node.id}
              ref={(el) => {
                sectionEls.current[idx] = el;
              }}
              className="py-12 md:py-16 lg:min-h-[85vh] flex flex-col justify-center border-b border-white/[0.04] lg:border-b-0"
            >
              <motion.div
                initial={false}
                animate={
                  !isDesktop || activeIndex === idx
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0.2, y: 12 }
                }
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <h2
                  className={`font-display text-6xl sm:text-8xl md:text-[10rem] leading-none mb-2 transition-colors duration-700 ${
                    !isDesktop || activeIndex === idx ? 'text-jelly-rust' : 'text-white/15'
                  }`}
                >
                  {node.year}
                </h2>
                <div className="text-xs tracking-[0.3em] text-white/60 font-bold mb-6 md:mb-10 uppercase">
                  {node.location}
                </div>
                <h3 className="font-display text-3xl sm:text-5xl md:text-6xl text-white mb-4 md:mb-6">
                  {node.title}
                </h3>
                <p className="font-display italic text-xl md:text-2xl text-stone/75 mb-3">
                  {node.name}
                </p>
                <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold mb-6 md:mb-10 uppercase">
                  {node.type}
                </div>
                <p className="font-body text-base md:text-lg text-white/65 max-w-lg leading-relaxed font-light">
                  {node.description}
                </p>

                {node.hasModal && onOpenHeritage && (
                  <button
                    type="button"
                    onClick={onOpenHeritage}
                    className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-jelly-rust/40 bg-jelly-rust/10 text-[10px] tracking-[0.2em] font-bold uppercase text-jelly-rust hover:bg-jelly-rust hover:text-white transition-all duration-300 cursor-pointer"
                  >
                    View Heritage Details <span>↗</span>
                  </button>
                )}
              </motion.div>
            </div>
          ))}
        </div>

        {/* Vertical sidebar nav dots (desktop) */}
        <div className="hidden lg:flex flex-col gap-8 absolute right-10 top-1/2 -translate-y-1/2 z-40">
          {journeyData.map((node, idx) => (
            <button
              key={`nav-${idx}`}
              type="button"
              onClick={() => scrollToSection(idx)}
              className="flex items-center justify-end gap-3 group cursor-pointer"
            >
              <span
                className={`text-[10px] tracking-widest font-bold uppercase transition-all duration-300 ${
                  activeIndex === idx ? 'text-jelly-rust opacity-100' : 'text-white/50 opacity-0 group-hover:opacity-100'
                }`}
              >
                {node.year}
              </span>
              <div
                className={`w-[2px] transition-all duration-300 ${
                  activeIndex === idx ? 'h-8 bg-jelly-rust' : 'h-3 bg-white/20 group-hover:bg-white/50'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
