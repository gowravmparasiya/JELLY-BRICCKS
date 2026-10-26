import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const articles = [
  { id: 1, title: "The Shift to Manufactured Sand in Modern Construction", category: "INDUSTRY INSIGHTS", date: "OCT 12", image: "/assets/sand-1.jpg", excerpt: "As river sand extraction becomes heavily regulated, manufactured sand (M-Sand) emerges as the sustainable, high-strength alternative." },
  { id: 2, title: "Understanding Compressive Strength in Solid Cement Bricks", category: "TECHNICAL SERIES", date: "SEP 28", image: "/assets/6-inch-bg.png", excerpt: "A deep dive into load-bearing capacities and why our strict curing processes yield superior structural integrity." },
  { id: 3, title: "AAC Blocks: Thermal Insulation in High-Rise Architecture", category: "CASE STUDY", date: "SEP 15", image: "/assets/4-inch-aac-bg.png", excerpt: "How aerated concrete drastically reduces HVAC loads in modern commercial towers." },
  { id: 4, title: "Grading Aggregates: How Particle Shape Affects Concrete Quality", category: "TECHNICAL SERIES", date: "AUG 30", image: "/assets/agg-20mm.jpg", excerpt: "The hidden science behind aggregate geometry — and why cubical particles outperform flaky ones in structural mixes." },
  { id: 5, title: "Nelamangala: The Stone Quarry at the Heart of Bengaluru's Growth", category: "BRAND STORY", date: "AUG 10", image: "/assets/vintage_crusher.jpg", excerpt: "A portrait of the quarry town that quietly powers India's construction capital." },
  { id: 6, title: "Why M-Sand Outperforms River Sand for High-Strength Concrete", category: "INDUSTRY INSIGHTS", date: "JUL 22", image: "/assets/sand-2.jpg", excerpt: "Technical comparison: silt content, grading curves, and workability across natural and manufactured sands." },
];

export default function Journal() {
  const [featured, ...rest] = articles;

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24">

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06]">
        <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-8">THE JOURNAL</div>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
          className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6"
        >
          Material Intelligence<span className="text-jelly-rust">.</span>
        </motion.h1>
        <p className="text-white/60 font-light max-w-xl leading-relaxed">
          Insights, case studies, and technical deep-dives from the material engineers at Jelly Briicks.
        </p>
      </section>

      {/* Featured Article */}
      <section className="px-8 md:px-20 py-16 border-b border-white/[0.06]">
        <Link to={`/journal/${featured.id}`} className="group flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2 aspect-[16/9] overflow-hidden rounded-2xl">
            <img src={featured.image} alt={featured.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-1000" />
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center">
            <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-4">{featured.category} — {featured.date}</div>
            <h2 className="font-display text-4xl md:text-5xl text-white group-hover:text-jelly-rust transition-colors leading-tight mb-6">{featured.title}</h2>
            <p className="text-white/60 font-light leading-relaxed mb-8">{featured.excerpt}</p>
            <span className="text-[10px] tracking-[0.25em] font-bold uppercase text-white/50 group-hover:text-jelly-rust transition-colors border-b border-white/10 group-hover:border-jelly-rust pb-1 w-max">READ ARTICLE →</span>
          </div>
        </Link>
      </section>

      {/* Grid */}
      <section className="px-8 md:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((article, idx) => (
            <motion.div key={article.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: idx * 0.08 }}>
              <Link to={`/journal/${article.id}`} className="group glass glass-hover rounded-2xl overflow-hidden block">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
                </div>
                <div className="p-8">
                  <div className="text-[9px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-3">{article.category} — {article.date}</div>
                  <h3 className="font-display text-2xl text-white group-hover:text-jelly-rust transition-colors leading-snug mb-3">{article.title}</h3>
                  <p className="text-xs text-white/50 font-light leading-relaxed">{article.excerpt}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
