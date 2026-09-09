import { motion } from 'framer-motion';
import SplitText from '../components/SplitText';

export default function Sustainability() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-12">
          ENVIRONMENT & FUTURE
        </div>
        <h1 className="font-display text-5xl md:text-7xl mb-12">
          <SplitText>Sustainability</SplitText>
        </h1>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="prose prose-invert prose-lg max-w-none text-white/50 font-light"
        >
          <p className="text-xl mb-8 leading-relaxed">
            At Marutii Rocks, our commitment to the future is built into every material we produce. From zero-waste quarrying to water recycling, we ensure our processes protect the land we draw from.
          </p>

          <div className="space-y-12 mt-16">
            <div className="border-l-2 border-jelly-rust pl-6">
              <h3 className="text-white text-2xl font-display mb-3">100% Water Recycling</h3>
              <p className="text-sm">Our M-Sand hydro-cyclone washing plants operate on a closed-loop system, purifying and recycling 100% of the water used in the washing process.</p>
            </div>
            <div className="border-l-2 border-jelly-rust pl-6">
              <h3 className="text-white text-2xl font-display mb-3">Fly Ash Utilization</h3>
              <p className="text-sm">Our AAC blocks incorporate industrial fly ash, preventing millions of tons of waste from reaching landfills while increasing the thermal efficiency of our blocks.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
