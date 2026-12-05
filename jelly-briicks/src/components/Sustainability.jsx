import { motion } from 'framer-motion';
import SplitText from './SplitText';

const ecoData = [
  {
    title: 'RIVER CONSERVATION',
    metric: '0%',
    metricLabel: 'RIVER SAND USED',
    description: 'Our M-Sand and C-Sand are 100% produced using closed-loop hydro-cyclone washing. By crushing and washing granite, we eliminate river sand dredging and keep local riverbeds intact.'
  },
  {
    title: 'ENERGY EFFICIENCY',
    metric: '30%',
    metricLabel: 'HVAC ENERGY SAVINGS',
    description: 'Millions of closed air pores inside our AAC Blocks provide strong thermal insulation. Buildings framed with AAC hold indoor temperatures better, cutting ongoing cooling costs.'
  },
  {
    title: 'WATER PRESERVATION',
    metric: '72h',
    metricLabel: 'MIST-CURING CHAMBERS',
    description: 'Open-yard brick watering wastes thousands of liters a day. Our solid bricks cure for 72 hours inside 90%+ humidity mist chambers, giving full strength with a fraction of the water.'
  }
];

export default function Sustainability() {
  return (
    <section className="px-8 md:px-20 py-32 border-b border-white/[0.06] relative overflow-hidden bg-[#050505]">
      {/* Background glow (pure radial gradient, zero GPU blur cost) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{ background: 'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(20, 83, 45, 0.25) 0%, transparent 70%)' }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-green-500/80 font-bold uppercase mb-8 text-center">
          SUSTAINABILITY & IMPACT
        </div>
        
        <h2 className="font-display text-5xl md:text-7xl text-white text-center leading-[1.1] mb-20">
          <SplitText>Quarried with</SplitText><br />
          <span className="italic text-green-400">
            <SplitText delay={0.15}>Care.</SplitText>
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {ecoData.map((item, idx) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="bg-white/[0.02] border border-white/[0.05] p-10 hover:bg-white/[0.04] transition-colors duration-500 rounded-2xl flex flex-col items-start"
            >
              <div className="text-[9px] tracking-[0.3em] text-white/40 font-bold uppercase mb-10">
                {item.title}
              </div>
              <div className="font-display text-6xl text-green-400 mb-2">
                {item.metric}
              </div>
              <div className="text-xs tracking-[0.2em] font-bold text-white/80 uppercase mb-8 pb-4 border-b border-white/10 w-full">
                {item.metricLabel}
              </div>
              <p className="text-sm text-white/50 font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
