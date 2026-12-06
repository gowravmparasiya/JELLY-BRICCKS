import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SplitText from '../components/SplitText';
import WallAssembly from '../components/WallAssembly';
import { Helmet } from 'react-helmet-async';
import { productsData, categoryBriefings } from '../data/products';

const filters = ['all', 'blocks', 'aac', 'aggregates', 'sand'];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const normalizedParam = categoryParam === 'bricks' ? 'blocks' : categoryParam;
  const active = filters.includes(normalizedParam) ? normalizedParam : 'blocks';
  const filtered = active === 'all' ? productsData : productsData.filter((p) => p.category === active);
  const briefing = categoryBriefings[active] || categoryBriefings.all;

  const handleSelectFilter = (f) => {
    setSearchParams(f === 'blocks' ? {} : { category: f }, { replace: true });
  };

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24">
      <Helmet>
        <title>Material Catalog | Jelly Briicks</title>
        <meta
          name="description"
          content="Browse our complete range of hydro-pressed solid cement blocks, AAC blocks, aggregates, and construction sands with full technical briefings."
        />
      </Helmet>

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-60 pointer-events-none" />
        <div className="relative">
          <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-8">
            MATERIAL CATALOG
          </div>
          <h1 className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6">
            <SplitText>Every Material,</SplitText>
            <br />
            <span className="italic text-jelly-rust">
              <SplitText delay={0.1}>Purpose-Built.</SplitText>
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-lg text-white/60 font-light max-w-xl leading-relaxed"
          >
            Explore detailed product briefings, structural specifications, and site applications across every material line.
          </motion.p>
        </div>
      </section>

      {/* ── Interactive Wall Assembly ── */}
      <WallAssembly />

      {/* Filter Tabs */}
      <section className="px-6 md:px-20 py-6 md:py-8 border-b border-white/[0.06] overflow-hidden">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-6 md:gap-10 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap py-2 px-1">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => handleSelectFilter(f)}
                className={`relative shrink-0 text-xs tracking-[0.2em] font-bold uppercase pb-2.5 transition-colors cursor-pointer ${
                  active === f ? 'text-jelly-rust' : 'text-white/50 hover:text-white'
                }`}
              >
                {f === 'blocks' ? 'Solid Blocks' : f === 'aac' ? 'AAC Blocks' : f === 'all' ? 'All Products' : f === 'sand' ? 'Sands' : 'Aggregates'}
                {active === f && (
                  <motion.div
                    layoutId="catalog-filter-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-jelly-rust"
                  />
                )}
              </button>
            ))}
          </div>
          <div className="hidden md:block text-[10px] tracking-[0.25em] text-white/40 font-bold uppercase shrink-0">
            {filtered.length} {filtered.length === 1 ? 'ITEM' : 'ITEMS'}
          </div>
        </div>
      </section>

      {/* Category Briefing Banner */}
      <section className="px-8 md:px-20 pt-14 pb-4">
        <motion.div
          key={`briefing-${active}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {briefing.img && (
            <div className="lg:col-span-4 relative aspect-[16/10] lg:aspect-auto min-h-[210px] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.06]">
              <img
                src={briefing.img}
                alt={briefing.imgAlt || briefing.title}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover opacity-85 ${briefing.imgPos || ''}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              {briefing.imgBadge && (
                <span className="absolute bottom-3.5 left-4 text-[9px] tracking-[0.22em] font-bold uppercase px-3 py-1 rounded bg-black/80 border border-white/10 text-jelly-rust">
                  {briefing.imgBadge}
                </span>
              )}
            </div>
          )}

          <div className="lg:col-span-8 p-8 md:p-10 flex flex-col xl:flex-row xl:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-[10px] tracking-[0.25em] text-jelly-rust font-bold uppercase mb-3">
                {briefing.eyebrow}
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-white mb-3">
                {briefing.title}
              </h2>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                {briefing.summary}
              </p>
            </div>
            <div className="flex flex-wrap xl:flex-col gap-2.5 shrink-0">
              {briefing.highlights.map((h) => (
                <span
                  key={h}
                  className="text-[10px] tracking-[0.18em] font-bold uppercase px-4 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/80"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Products Grid */}
      <section className="px-8 md:px-20 py-14 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, idx) => {
            const detailUrl = `/products/${p.categorySlug}/${p.slug}`;
            const quoteUrl = `/contact?material=${encodeURIComponent(p.quoteMaterial)}&item=${encodeURIComponent(p.name)}`;

            return (
              <motion.div
                key={`${active}-${p.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.15) }}
                className="glass glass-hover rounded-2xl overflow-hidden group flex flex-col"
              >
                <Link to={detailUrl} className="aspect-[4/3] overflow-hidden block">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                </Link>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[9px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-3">
                      {p.grade}
                    </div>
                    <Link to={detailUrl} className="block">
                      <h3 className="font-display text-3xl text-white mb-4 group-hover:text-jelly-rust transition-colors">
                        {p.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-white/55 font-light leading-relaxed mb-5 line-clamp-2">
                      {p.overview}
                    </p>
                    <ul className="space-y-2 mb-7">
                      {p.specs.map((s, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-white/60 font-light">
                          <span className="w-1 h-1 rounded-full bg-jelly-rust shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                    <Link
                      to={detailUrl}
                      className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] font-bold uppercase text-white/75 hover:text-jelly-rust transition-colors"
                    >
                      VIEW BRIEFING <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                    <Link
                      to={quoteUrl}
                      className="text-[10px] tracking-[0.2em] font-bold uppercase text-jelly-rust hover:text-white transition-colors"
                    >
                      ENQUIRE ↗
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
