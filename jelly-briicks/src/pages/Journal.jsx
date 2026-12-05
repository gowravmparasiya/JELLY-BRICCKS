import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import SplitText from '../components/SplitText';
import { articlesData } from '../data/articles';

export default function Journal() {
  const [featured, ...rest] = articlesData;

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24">
      <Helmet>
        <title>Journal | Material Intelligence by Jelly Briicks</title>
        <meta
          name="description"
          content="Engineering guides, IS specification insights, and quarry stories from Jelly Briicks by Marutii Rocks."
        />
      </Helmet>

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06]">
        <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-8">THE JOURNAL</div>
        <h1 className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6">
          <SplitText>Material Intelligence</SplitText>
          <span className="text-jelly-rust">.</span>
        </h1>
        <p className="text-white/60 font-light max-w-xl leading-relaxed">
          Insights, case studies, and technical deep-dives from the material engineers at Jelly Briicks.
        </p>
      </section>

      {/* Featured Article */}
      <section className="px-8 md:px-20 py-16 border-b border-white/[0.06]">
        <Link to={`/journal/${featured.id}`} className="group flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/2 aspect-[16/9] overflow-hidden rounded-2xl">
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
            />
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center">
            <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-4">
              {featured.category} — {featured.date}
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-white group-hover:text-jelly-rust transition-colors leading-tight mb-6">
              {featured.title}
            </h2>
            <p className="text-white/60 font-light leading-relaxed mb-8">{featured.excerpt}</p>
            <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] font-bold uppercase text-white/60 group-hover:text-jelly-rust transition-colors border-b border-white/10 group-hover:border-jelly-rust pb-1 w-max">
              READ ARTICLE <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </div>
        </Link>
      </section>

      {/* Grid */}
      <section className="px-8 md:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
            >
              <Link to={`/journal/${article.id}`} className="group glass glass-hover rounded-2xl overflow-hidden block h-full">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-8">
                  <div className="text-[9px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-3">
                    {article.category} — {article.date}
                  </div>
                  <h3 className="font-display text-2xl text-white group-hover:text-jelly-rust transition-colors leading-snug mb-3">
                    {article.title}
                  </h3>
                  <p className="text-xs text-white/55 font-light leading-relaxed">{article.excerpt}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
