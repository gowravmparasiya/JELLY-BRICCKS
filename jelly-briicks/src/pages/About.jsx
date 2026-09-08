import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const journeyData = [
  {
    id: 'bhuj',
    year: '1975',
    location: 'BHUJ, KUTCH',
    name: 'Late Shri Dhanji Lal Parasiya',
    description: 'The journey began in Bhuj, Kutch, with the founding of a stone crusher and an entry into the construction-material industry.',
    cx: 250,
    cy: 150
  },
  {
    id: 'vijayawada',
    year: '1986',
    location: 'VIJAYAWADA',
    name: 'Late Shri Jayanthi Lal Dhanji Lal Parasiya',
    description: 'The next chapter began in Vijayawada with the establishment of a sawmill.',
    cx: 550,
    cy: 350
  },
  {
    id: 'bengaluru1',
    year: '1990',
    location: 'BENGALURU / NELAMANGALA',
    name: 'Shiv Shakthi Stone Crusher',
    description: 'The family moved to Bengaluru/Nelamangala and continued its journey in the construction-material industry through Shiv Shakthi Stone Crusher.',
    cx: 350,
    cy: 480
  },
  {
    id: 'bengaluru2',
    year: '2006',
    location: 'BENGALURU',
    name: 'MARUTII ROCKS',
    description: 'The Shiv Shakthi Stone Crusher chapter came to an end and the next chapter began. This became the foundation for the present-day business.',
    cx: 370,
    cy: 530
  }
];

export default function About() {
  const [activeNode, setActiveNode] = useState(journeyData[0]);

  return (
    <div className="pt-32 pb-24 px-6 max-w-6xl mx-auto min-h-screen flex flex-col items-center">
      <div className="max-w-4xl text-center mb-32">
        <h1 className="text-5xl md:text-6xl font-bold mb-12">ABOUT JELLY BRIICKS</h1>
        <div className="text-xl text-charcoal/80 space-y-8 leading-relaxed">
          <p>
            <strong>JELLY BRIICKS</strong> is the building-material brand of MARUTII ROCKS.
          </p>
          <p>
            We supply the essential materials that build what comes next. From solid cement bricks and AAC blocks to carefully graded aggregates and sand, our approach is built on precision, quality, and consistent supply.
          </p>
          <p>
            We are not just a supplier; we are a material partner, backed by decades of experience in the construction material industry.
          </p>
        </div>
      </div>

      <div className="w-full border-t border-stone/30 pt-24 pb-12">
        <h2 className="text-4xl font-bold mb-16 text-center tracking-tight">OUR JOURNEY</h2>
        
        <div className="flex flex-col lg:flex-row gap-16 items-start justify-center">
          
          {/* Architectural SVG Map */}
          <div className="w-full lg:w-1/2 relative bg-stone/5 p-8 border border-stone/20 rounded-sm aspect-square flex items-center justify-center">
            <svg viewBox="0 0 800 700" className="w-full h-full drop-shadow-sm">
              {/* Abstract Map Background Grids */}
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(28, 28, 28, 0.03)" strokeWidth="1"/>
              </pattern>
              <rect width="800" height="700" fill="url(#grid)" />

              {/* Connecting Paths */}
              <motion.path 
                d={`M ${journeyData[0].cx} ${journeyData[0].cy} 
                    L ${journeyData[1].cx} ${journeyData[1].cy} 
                    L ${journeyData[2].cx} ${journeyData[2].cy} 
                    L ${journeyData[3].cx} ${journeyData[3].cy}`} 
                fill="none" 
                stroke="#d4d0c8" 
                strokeWidth="2"
                strokeDasharray="6 6"
              />

              {/* Highlight Path up to active node */}
              <motion.path 
                d={`M ${journeyData[0].cx} ${journeyData[0].cy} 
                    ${journeyData.slice(1, journeyData.findIndex(n => n.id === activeNode.id) + 1).map(n => `L ${n.cx} ${n.cy}`).join(' ')}`} 
                fill="none" 
                stroke="#ff3b3f" 
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />

              {/* Nodes */}
              {journeyData.map((node, idx) => (
                <g 
                  key={node.id} 
                  className="cursor-pointer group"
                  onClick={() => setActiveNode(node)}
                  onMouseEnter={() => setActiveNode(node)}
                >
                  <circle 
                    cx={node.cx} 
                    cy={node.cy} 
                    r={activeNode.id === node.id ? 10 : 6} 
                    fill={activeNode.id === node.id ? '#ff3b3f' : '#2a2a2a'} 
                    className="transition-all duration-300"
                  />
                  <circle 
                    cx={node.cx} 
                    cy={node.cy} 
                    r={24} 
                    fill="transparent" 
                    stroke={activeNode.id === node.id ? 'rgba(255, 59, 63, 0.2)' : 'transparent'} 
                    strokeWidth="1"
                    className="transition-all duration-300"
                  />
                  <text 
                    x={node.cx + 20} 
                    y={node.cy + 5} 
                    className={`text-sm font-bold tracking-widest transition-colors duration-300 ${activeNode.id === node.id ? 'fill-jelly-red' : 'fill-charcoal/50 group-hover:fill-charcoal'}`}
                  >
                    {node.year}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Interactive Info Panel */}
          <div className="w-full lg:w-1/2 min-h-[400px] flex flex-col justify-center bg-white p-12 border border-stone/20 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-jelly-red transition-all duration-500"></div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-jelly-red font-bold tracking-widest text-lg mb-2 block">{activeNode.year}</span>
                <h3 className="text-4xl font-bold mb-4 text-charcoal">{activeNode.location}</h3>
                <h4 className="text-xl font-bold mb-6 text-charcoal/90">{activeNode.name}</h4>
                <p className="text-lg text-charcoal/70 leading-relaxed">
                  {activeNode.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
