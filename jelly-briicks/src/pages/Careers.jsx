import { motion } from 'framer-motion';
import SplitText from '../components/SplitText';
import Magnetic from '../components/Magnetic';

export default function Careers() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-12">
          JOIN THE TEAM
        </div>
        <h1 className="font-display text-5xl md:text-7xl mb-12">
          <SplitText>Careers</SplitText>
        </h1>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/50 font-light"
        >
          <p className="text-xl mb-12 leading-relaxed">
            We are always looking for driven engineers, operators, and sales professionals to join the Marutii Rocks family. Build a career with a company that values integrity, hard work, and structural perfection.
          </p>
          
          <div className="glass p-12 rounded-2xl text-center">
            <h3 className="font-display text-3xl text-white mb-4">No open positions currently</h3>
            <p className="text-sm mb-8">However, we are always open to meeting talented people.</p>
            <Magnetic>
              <a href="mailto:jellybriicks@gmail.com" className="inline-block px-8 py-3 bg-white/5 border border-white/10 hover:border-jelly-rust hover:text-jelly-rust text-xs tracking-[0.2em] font-bold transition-all">
                SEND YOUR RESUME
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
