import { useState, useRef } from 'react';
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
    top: '38%',
    left: '22%',
  },
  {
    id: 'vijayawada',
    year: '1986',
    location: 'VIJAYAWADA',
    title: 'THE NEXT CHAPTER',
    name: 'Late Shri Jayanthi Lal Dhanji Lal Parasiya',
    type: 'SAWMILL',
    description: 'The next chapter began in Vijayawada with the establishment of a sawmill. This expanded the family footprint in the material sector and deepened our understanding of industrial processing and supply chains.',
    top: '68%',
    left: '52%',
  },
  {
    id: 'bengaluru1',
    year: '1990',
    location: 'BENGALURU / NELAMANGALA',
    title: 'NEW HORIZONS',
    name: 'Shiv Shakthi Stone Crusher',
    type: 'STONE CRUSHER',
    description: 'The family moved to Bengaluru and continued its journey in the construction-material industry through Shiv Shakthi Stone Crusher. This marked a pivotal return to stone and aggregates in a rapidly growing metropolis.',
    top: '78%',
    left: '38%',
  },
  {
    id: 'bengaluru2',
    year: '2006',
    location: 'BENGALURU',
    title: 'THE FOUNDATION',
    name: 'MARUTII ROCKS',
    type: 'COMPANY FOUNDED',
    description: 'The Shiv Shakthi chapter evolved and the next era began. Marutii Rocks became the foundation for the present-day business, establishing a modern, premium standard for building materials that endure.',
    top: '80%',
    left: '40%',
  }
];

export default function JourneyMap() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Create refs for each section to enable smooth scrolling
  const sectionRefs = useRef(journeyData.map(() => ({ current: null })));

  const scrollToSection = (index) => {
    sectionRefs.current[index]?.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };

  return (
    <div className="bg-jelly-dark text-stone font-body relative pt-20">
      
      {/* Top Header Row - Fixed to screen when scrolling past */}
      <div className="w-full px-12 py-8 flex justify-between items-center border-b border-white/5 relative z-20 bg-jelly-dark">
        <div className="text-xs tracking-[0.2em] text-white/40 font-bold uppercase">
          02 &mdash; THE JOURNEY
        </div>
        <div className="text-xs tracking-[0.2em] text-white/40 font-bold flex gap-4">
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

      <div className="px-12 py-6 relative z-10">
        <p className="font-display italic text-2xl text-stone/60">
          Marutii Rocks &mdash; the company behind Jelly Briicks. (Scroll to explore)
        </p>
      </div>

      {/* Main Content Layout: Fixed map on left, scrolling text on right */}
      <div className="relative">

        {/* Left: Map Area — truly fixed to the left half of the screen */}
        <div className="hidden lg:flex fixed top-[96px] left-0 w-1/2 h-[calc(100vh-96px)] items-center justify-center z-10 overflow-hidden">
          <div className="w-full max-w-[600px] aspect-square relative mx-auto px-12">
                    {/* Abstract Grid Map Background */}
          <div className="relative w-full max-w-[600px] aspect-square">
            {/* The India map image, inverted to be white, with very low opacity */}
            <img 
              src="/src/assets/india_map.svg" 
              alt="India Map" 
              className="absolute inset-0 w-full h-full object-contain filter invert opacity-[0.08]"
            />
            
            {/* Subtle Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

            {/* Connecting Path Line - Animated */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {/* Background faint path */}
              <path
                d={`M ${parseFloat(journeyData[0].left)} ${parseFloat(journeyData[0].top)} 
                    L ${parseFloat(journeyData[1].left)} ${parseFloat(journeyData[1].top)} 
                    L ${parseFloat(journeyData[2].left)} ${parseFloat(journeyData[2].top)} 
                    L ${parseFloat(journeyData[3].left)} ${parseFloat(journeyData[3].top)}`}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="0.3"
                strokeDasharray="1 1"
                fill="none"
              />
              
              {/* Animated active segments */}
              {journeyData.slice(0, -1).map((node, idx) => {
                const nextNode = journeyData[idx + 1];
                // If the user has scrolled past this segment, it's fully drawn (1)
                // If they are on or before the start of this segment, it's not drawn (0)
                const length = activeIndex > idx ? 1 : 0;
                
                return (
                  <motion.path
                    key={`segment-${idx}`}
                    d={`M ${parseFloat(node.left)} ${parseFloat(node.top)} L ${parseFloat(nextNode.left)} ${parseFloat(nextNode.top)}`}
                    stroke="#c87a5d"
                    strokeWidth="0.5"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: length }}
                    transition={{ duration: 1, ease: "easeInOut" }}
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
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-1000 cursor-pointer group"
                  style={{ top: node.top, left: node.left }}
                >
                  {/* Outer glow ring for active */}
                  <div className={`absolute w-16 h-16 rounded-full border transition-all duration-1000 ${isActive ? 'border-jelly-rust opacity-40 scale-100' : 'border-white/20 opacity-0 scale-50 group-hover:opacity-20 group-hover:scale-75'}`}></div>
                  
                  {/* Core dot */}
                  <div className={`w-4 h-4 rounded-full transition-all duration-700 ${isActive ? 'bg-jelly-rust shadow-[0_0_20px_rgba(200,122,93,0.8)]' : 'bg-white/20 group-hover:bg-white/60'}`}></div>

                  {/* Location Label on Map */}
                  <div className={`absolute left-8 whitespace-nowrap transition-all duration-700 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 group-hover:opacity-50 group-hover:translate-x-0'}`}>
                    <div className="text-white text-sm font-bold tracking-[0.2em]">{node.location}</div>
                    <div className="text-jelly-rust text-xs font-bold tracking-widest mt-1">{node.year}</div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Scrolling Typography / Info Panel — offset to right half */}
        <div className="w-full lg:ml-[50%] lg:w-1/2 px-12 md:px-24 pb-32 relative">
          
          {/* Vertical Timeline Navigation UI */}
          <div className="hidden lg:flex flex-col gap-8 fixed right-12 top-1/2 -translate-y-1/2 z-50">
            {journeyData.map((node, idx) => (
              <button 
                key={`nav-${idx}`}
                onClick={() => scrollToSection(idx)}
                className="flex items-center justify-end gap-4 group"
              >
                <span className={`text-[10px] tracking-widest font-bold uppercase transition-all duration-300 ${activeIndex === idx ? 'text-jelly-rust opacity-100' : 'text-white/30 opacity-0 group-hover:opacity-100'}`}>
                  {node.year}
                </span>
                <div className={`w-[2px] transition-all duration-300 ${activeIndex === idx ? 'h-8 bg-jelly-rust' : 'h-4 bg-white/20 group-hover:bg-white/60'}`}></div>
              </button>
            ))}
          </div>

          {journeyData.map((node, idx) => (
            <motion.div
              ref={sectionRefs.current[idx]}
              key={node.id}
              className="min-h-[80vh] flex flex-col justify-center pt-20"
              initial={{ opacity: 0.2 }}
              whileInView={{ opacity: 1 }}
              viewport={{ amount: 0.5 }}
              onViewportEnter={() => setActiveIndex(idx)}
              transition={{ duration: 0.5 }}
            >
              <h2 className={`font-display text-[8rem] md:text-[10rem] leading-none transition-colors duration-700 mb-2 ${activeIndex === idx ? 'text-jelly-rust' : 'text-white/10'}`}>
                {node.year}
              </h2>
              <div className="text-xs tracking-[0.3em] text-white/40 font-bold mb-12 uppercase">
                {node.location}
              </div>

              <h3 className="font-display text-5xl md:text-6xl text-white mb-6">
                {node.title}
              </h3>
              
              <p className="font-display italic text-3xl text-stone/80 mb-4">
                {node.name}
              </p>
              
              <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold mb-12 uppercase">
                {node.type}
              </div>

              <p className="font-body text-lg md:text-xl text-white/60 max-w-xl leading-relaxed font-light">
                {node.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
