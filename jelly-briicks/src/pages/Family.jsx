import { motion } from 'framer-motion';
import SplitText from '../components/SplitText';

const familyData = [
  {
    num: 'I',
    image: '/assets/dhanjilal-parasiya.jpg',
    imagePos: 'object-top',
    yearLocation: '1975 — KUTCH BHUJ',
    name: 'Late Shri Dhanji Lal Parasiya',
    subtitle: 'STONE CRUSHER — THE BEGINNING',
  },
  {
    num: 'II',
    image: '/assets/jayanthilal-parasiya.jpg',
    imagePos: 'object-top',
    yearLocation: '1986 — VIJAYAWADA',
    name: 'Late Shri Jayanthi Lal Dhanji Lal Parasiya',
    subtitle: 'SAWMILL — THE JOURNEY EXPANDS',
  },
  {
    num: 'III',
    image: '/assets/shiv-shakthi-crusher.jpg',
    imagePos: 'object-center',
    yearLocation: '1998 • NELAMANGALA, BENGALURU',
    name: 'Shiv Shakthi Stone Crusher',
    subtitle: 'FOUNDED BY JAYANTHILAL — HERITAGE ARCHIVE',
    hasModal: true,
  },
  {
    num: 'IV',
    image: null,
    yearLocation: '2006 — PRESENT · NELAMANGALA, BENGALURU',
    name: 'Marutii Rocks',
    subtitle: 'THE NEXT CHAPTER',
    namesLine: 'Manoj Jayanthilal Parasiya & Rohith Jayanthilal Parasiya',
  },
];

export default function Family({ onOpenHeritage }) {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-20 overflow-x-clip">
      {/* Intro Section */}
      <section className="px-6 md:px-12 py-20 md:py-24 w-full border-b border-white/[0.06]">
        <div className="text-xs tracking-[0.2em] text-white/60 font-bold uppercase mb-12 md:mb-16">
          03 &mdash; THE FAMILY
        </div>
        <h1 className="font-display text-4xl sm:text-7xl md:text-8xl text-white leading-[1.1] mb-10 md:mb-12">
          <SplitText>Before the material,</SplitText>
          <br />
          <SplitText delay={0.12}>there was a family</SplitText>
          <span className="text-jelly-rust">.</span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed font-light"
        >
          Three generations. Decades of material experience. The story moved across
          places, businesses and generations &mdash; from stone crushing to sawmill
          operations, from Shiv Shakthi Stone Crusher to Marutii Rocks.
        </motion.p>
      </section>

      {/* Timeline List */}
      <section className="w-full pb-32">
        {familyData.map((item) => {
          const interactiveProps =
            item.hasModal && onOpenHeritage
              ? {
                  role: 'button',
                  tabIndex: 0,
                  onClick: onOpenHeritage,
                  onKeyDown: (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenHeritage();
                    }
                  },
                }
              : {};

          return (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55 }}
              {...interactiveProps}
              className={`flex flex-col lg:flex-row items-start lg:items-center border-b border-white/[0.06] py-14 md:py-24 px-6 md:px-12 group touch-pan-y ${
                item.hasModal ? 'cursor-pointer hover:bg-white/[0.025] transition-colors duration-300' : ''
              }`}
            >
              {/* Numeral */}
              <div className="w-full lg:w-1/12 mb-8 lg:mb-0">
                <span className="font-display text-6xl md:text-7xl text-stone/40 group-hover:text-jelly-rust transition-colors duration-500 block">
                  {item.num}
                </span>
                <div className="h-[2px] w-0 bg-jelly-rust mt-3 group-hover:w-10 transition-all duration-500" />
              </div>

              {/* Archival Image (when present) */}
              {item.image && (
                <div className="w-full lg:w-5/12 pr-0 lg:pr-16 mb-10 lg:mb-0">
                  <div className="aspect-[4/3] bg-white/[0.04] border border-white/[0.06] group-hover:border-jelly-rust/30 relative overflow-hidden flex items-center justify-center rounded-xl transition-colors duration-500">
                    <motion.img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${item.imagePos} filter grayscale opacity-85 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105`}
                    />
                    {/* Corner markers */}
                    <div className="absolute top-4 left-4 text-stone/40 text-xs">+</div>
                    <div className="absolute top-4 right-4 text-stone/40 text-xs">+</div>
                    <div className="absolute bottom-4 left-4 text-stone/40 text-xs">+</div>
                    <div className="absolute bottom-4 right-4 text-stone/40 text-xs">+</div>
                  </div>
                </div>
              )}

              {/* Text Content */}
              <div className={item.image ? 'w-full lg:w-6/12 pl-0 lg:pl-16' : 'w-full lg:w-11/12 pl-0 lg:pl-16'}>
                <div className="text-xs tracking-[0.2em] text-jelly-rust font-bold uppercase mb-6">
                  {item.yearLocation}
                </div>
                <h3 className="font-display text-4xl md:text-5xl text-white group-hover:text-jelly-rust transition-colors mb-4">
                  {item.name}
                </h3>
                <div className="text-xs tracking-[0.2em] text-white/60 font-bold uppercase">
                  {item.subtitle}
                </div>

                {item.hasModal && onOpenHeritage && (
                  <div className="mt-7">
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-jelly-rust/40 bg-jelly-rust/10 text-[10px] tracking-[0.2em] font-bold uppercase text-jelly-rust group-hover:bg-jelly-rust group-hover:text-white transition-all duration-300">
                      View Heritage Details <span>↗</span>
                    </span>
                  </div>
                )}

                {item.namesLine && (
                  <p className="mt-4 text-sm font-medium text-white/60 tracking-normal">
                    {item.namesLine}
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}
