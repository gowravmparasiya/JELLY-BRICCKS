import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const values = [
  { num: '01', title: 'Honesty of Material', desc: 'We never compromise on grade. Every product that leaves our facility is tested, documented, and honest to its specification.' },
  { num: '02', title: 'Generational Thinking', desc: 'We build for structures that outlive us. Every decision is made with a 50-year horizon — not a quarterly target.' },
  { num: '03', title: 'Craft over Speed', desc: 'Mist-curing takes 72 hours. Autoclaving takes 12. We do not rush the process because the process is the product.' },
  { num: '04', title: 'The Land We Come From', desc: 'From the quarries of Bhuj to the construction sites of Bengaluru — we are tied to this land and responsible to it.' },
];

export default function About() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24">

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-40 pointer-events-none" />
        <div className="relative">
          <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-8">THE FAMILY</div>
          <h1 className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6">
            <span className="block overflow-hidden"><motion.span className="block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}>Three Generations.</motion.span></span>
            <span className="block overflow-hidden"><motion.span className="block italic text-jelly-rust" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}>One Obsession.</motion.span></span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-lg text-white/40 font-light max-w-2xl leading-relaxed"
          >
            Marutii Rocks is not a company. It is a family's relationship with stone, spanning half a century and three generations.
          </motion.p>
        </div>
      </section>

      {/* Narrative */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06]">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          <div className="lg:w-1/2">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
              className="aspect-[4/5] rounded-2xl overflow-hidden glass"
            >
              <img src="/assets/vintage_crusher.jpg" alt="Legacy" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 hover:opacity-90 transition-all duration-1000" />
            </motion.div>
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center gap-10">
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="font-display text-3xl md:text-4xl text-white/80 italic leading-snug"
            >
              "The first time my grandfather touched granite in Bhuj, he knew it was more than stone. It was the material of permanence."
            </motion.p>
            <div className="space-y-6 text-white/45 font-light leading-relaxed text-base">
              <p>
                In 1975, Late Shri Dhanji Lal Parasiya founded a stone crusher in Bhuj, Kutch. This was not a business plan — it was a calling. An instinct for material, for structure, for the honest weight of things built to last.
              </p>
              <p>
                The family grew with India. From Kutch to Vijayawada, from a sawmill to a stone crusher in Nelamangala, each chapter added depth. In 2006, Marutii Rocks was established in Bengaluru — the natural evolution of five decades of learning.
              </p>
              <p>
                Today, Jelly Briicks is the consumer face of that legacy — a premium product line that brings the family's engineering discipline to every construction project across Karnataka.
              </p>
            </div>
            <Link to="/journey" className="text-[11px] tracking-[0.25em] font-bold uppercase text-jelly-rust hover:text-white transition-colors border-b border-jelly-rust/30 hover:border-white pb-1 w-max">
              EXPLORE THE FULL JOURNEY →
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06]">
        <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-16">CORE VALUES</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v, idx) => (
            <motion.div key={v.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass glass-hover rounded-2xl p-10"
            >
              <span className="text-[10px] tracking-[0.3em] text-white/20 font-bold uppercase">{v.num}</span>
              <h3 className="font-display text-3xl text-white mt-4 mb-4">{v.title}</h3>
              <p className="text-sm text-white/40 font-light leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 md:px-20 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust opacity-40 pointer-events-none" />
        <div className="relative text-center max-w-2xl mx-auto">
          <h2 className="font-display text-5xl text-white mb-6">Build with heritage<span className="text-jelly-rust">.</span></h2>
          <p className="text-white/40 font-light mb-10">Reach out to the Marutii Rocks team for your next project.</p>
          <Link to="/contact" className="px-12 py-4 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust">
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </div>
  );
}
