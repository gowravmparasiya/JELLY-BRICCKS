import { useState } from 'react';
import { motion } from 'framer-motion';

const journeyData = [
  {
    id: 'bhuj',
    year: '1975',
    location: 'BHUJ, KUTCH',
    title: 'THE BEGINNING',
    name: 'Late Shri Dhanji Lal Parasiya',
    type: 'STONE CRUSHER',
    description: 'The journey began in 1975, when Late Shri Dhanji Lal Parasiya stepped into the construction-material industry by founding a stone crusher in Bhuj, Kutch. This was the first footprint in a legacy of raw material processing.',
    // Relative positioning % over the India map image
    top: '46%',
    left: '18%',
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

  return (
    <div className="bg-jelly-dark text-stone font-body relative pt-20">
      
      {/* Top Header Row - Fixed to screen when scrolling past */}
      <div className="w-full px-12 py-8 flex justify-between items-center border-b border-white/5 relative z-20 bg-jelly-dark">
        <div className="text-xs tracking-[0.2em] text-white/40 font-bold uppercase">
          02 &mdash; THE JOURNEY
        </div>
        <div className="text-xs tracking-[0.2em] text-white/40 font-bold">
          0{activeIndex + 1} / 0{journeyData.length}
        </div>
      </div>

      <div className="px-12 py-6 relative z-10">
        <p className="font-display italic text-2xl text-stone/60">
          Marutii Rocks &mdash; the company behind Jelly Briicks. (Scroll to explore)
        </p>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row relative z-10 px-12 md:px-24 w-full">
        
        {/* Left: Map Area (Sticky) */}
        <div className="w-full lg:w-1/2 flex items-center justify-center sticky top-[160px] h-[calc(100vh-160px)] overflow-hidden">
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
                <div 
                  key={node.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-1000"
                  style={{ top: node.top, left: node.left }}
                >
                  {/* Outer glow ring for active */}
                  <div className={`absolute w-16 h-16 rounded-full border transition-all duration-1000 ${isActive ? 'border-jelly-rust opacity-40 scale-100' : 'border-white/20 opacity-0 scale-50'}`}></div>
                  
                  {/* Core dot */}
                  <div className={`w-4 h-4 rounded-full transition-all duration-700 ${isActive ? 'bg-jelly-rust shadow-[0_0_20px_rgba(200,122,93,0.8)]' : 'bg-white/20'}`}></div>

                  {/* Location Label on Map */}
                  <div className={`absolute left-8 whitespace-nowrap transition-all duration-700 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                    <div className="text-white text-sm font-bold tracking-[0.2em]">{node.location}</div>
                    <div className="text-jelly-rust text-xs font-bold tracking-widest mt-1">{node.year}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right: Scrolling Typography / Info Panel */}
        <div className="w-full lg:w-1/2 pl-0 lg:pl-20 pb-32">
          {journeyData.map((node, idx) => (
            <motion.div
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
