import { motion } from 'framer-motion';
import SplitText from '../components/SplitText';

export default function TechnicalSpecs() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-12">
          ENGINEERING DATA
        </div>
        <h1 className="font-display text-5xl md:text-7xl mb-12">
          <SplitText>Technical Specs</SplitText>
        </h1>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="prose prose-invert prose-lg max-w-none text-white/50 font-light"
        >
          <p className="text-xl mb-8">Detailed engineering specifications and testing data for our aggregates, solid bricks, and AAC blocks.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">Solid Cement Bricks</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Compressive Strength</span> <span className="text-white">&gt;10 N/mm²</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Water Absorption</span> <span className="text-white">&lt;10%</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Dry Density</span> <span className="text-white">1800 kg/m³</span></li>
              </ul>
            </div>
            
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">AAC Blocks</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Compressive Strength</span> <span className="text-white">3-4 N/mm²</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Thermal Conductivity (k)</span> <span className="text-white">0.16 W/mK</span></li>
                <li className="flex justify-between border-b border-white/5 pb-2"><span>Fire Resistance</span> <span className="text-white">Up to 4 hours</span></li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
