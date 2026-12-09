import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';
import TaglineBanner from '../components/TaglineBanner';
import { articlesData } from '../data/articles';

const FILTER_TABS = [
  { key: 'ALL', label: 'All Articles' },
  { key: 'SOLID BLOCKS', label: 'Solid Blocks' },
  { key: 'AAC BLOCKS', label: 'AAC Blocks' },
  { key: 'AGGREGATES & SAND', label: 'Aggregates & Sand' },
  { key: 'SITE ENGINEERING', label: 'Site Engineering' },
  { key: 'LOGISTICS & HERITAGE', label: 'Logistics & Heritage' },
  { key: 'PROJECT CASE STUDY', label: 'Case Studies' },
];

const LOGISTICS_CATEGORIES = new Set([
  'LOGISTICS & SUPPLY',
  'LOGISTICS & HERITAGE',
  'HERITAGE ARCHIVE · 1998',
]);

const ITEMS_PER_PAGE = 12;

export default function Journal() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const gridRef = useRef(null);

  const [featured, ...nonFeatured] = articlesData;

  const isDefaultFilter = selectedCategory === 'ALL' && query.trim() === '';
  const showFeatured = isDefaultFilter && page === 1;

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = isDefaultFilter ? nonFeatured : articlesData;

    return base.filter((article) => {
      const catMatch =
        selectedCategory === 'ALL'
          ? true
          : selectedCategory === 'LOGISTICS & HERITAGE'
          ? LOGISTICS_CATEGORIES.has(article.category)
          : article.category === selectedCategory;

      if (!catMatch) return false;
      if (!q) return true;

      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query, isDefaultFilter, nonFeatured]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pagedArticles = filteredArticles.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleSelectCategory = (key) => {
    setSelectedCategory(key);
    setPage(1);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    if (gridRef.current) {
      const y = gridRef.current.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24">
      <SeoHead
        title="Material Notes & Technical Guides (60 Articles) | Nelamangala, Bengaluru — Jelly Briicks Journal"
        description="Sixty practical field guides, M-Sand grading comparisons, 15–21 day water curing insights, AAC vs solid cement block engineering guides, and site logistics notes from Jelly Briicks by Marutii Rocks in Nelamangala, Bengaluru."
        keywords={[
          'Jelly Briicks Journal',
          'M-Sand vs river sand Nelamangala Bengaluru',
          'solid cement block water curing guide',
          'AAC blocks vs solid cement blocks India',
          'crushed aggregate gradation guide',
        ]}
        path="/journal"
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE_URL}/journal` },
            ],
          },
          {
            '@type': 'CollectionPage',
            name: 'Material Notes — Jelly Briicks Journal',
            url: `${SITE_URL}/journal`,
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: articlesData.length,
              itemListElement: articlesData.slice(0, 20).map((a, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: a.title,
                url: `${SITE_URL}/journal/${a.id}`,
              })),
            },
          },
        ]}
      />

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06]">
        <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-8">
          THE JOURNAL · {articlesData.length} PRACTICAL FIELD NOTES
        </div>
        <h1 className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6">
          <SplitText>Material Notes</SplitText>
          <span className="text-jelly-rust">.</span>
        </h1>
        <p className="text-white/60 font-light max-w-xl leading-relaxed">
          Practical engineering guides, curing yard standards, quarry aggregate notes, and site delivery checklists from the production team at Jelly Briicks.
        </p>
      </section>

      {/* Featured Article (Default filter page 1) */}
      {showFeatured && featured && (
        <section className="px-8 md:px-20 py-16 border-b border-white/[0.06]">
          <Link to={`/journal/${featured.id}`} className="group flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/2 aspect-[16/9] overflow-hidden rounded-2xl relative">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
              />
              {featured.hasVideo && (
                <span className="absolute top-4 left-4 text-[9px] tracking-[0.2em] font-bold uppercase px-3 py-1 rounded bg-black/80 border border-jelly-rust/60 text-jelly-rust">
                  SITE VIDEO INCLUDED
                </span>
              )}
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
      )}

      {/* Filter Tabs + Search Bar */}
      <section ref={gridRef} className="px-8 md:px-20 pt-10 pb-4 border-b border-white/[0.06]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6">
          {/* Categories */}
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar whitespace-nowrap py-1">
            {FILTER_TABS.map((tab) => {
              const isSelected = selectedCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleSelectCategory(tab.key)}
                  className={`relative shrink-0 text-[11px] tracking-[0.2em] font-bold uppercase pb-2 transition-colors cursor-pointer ${
                    isSelected ? 'text-jelly-rust' : 'text-white/50 hover:text-white'
                  }`}
                >
                  {tab.label}
                  {isSelected && (
                    <motion.div
                      layoutId="journal-cat-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-jelly-rust"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-72 shrink-0">
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search blocks, M-Sand, curing..."
              aria-label="Search journal articles"
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-jelly-rust/60 transition-colors"
            />
          </div>
        </div>

        <div className="text-[10px] tracking-[0.22em] font-bold uppercase text-white/40 pb-4">
          {filteredArticles.length === 0
            ? 'NO MATCHING FIELD NOTES FOUND'
            : `SHOWING ${(safePage - 1) * ITEMS_PER_PAGE + 1}–${Math.min(
                safePage * ITEMS_PER_PAGE,
                filteredArticles.length
              )} OF ${filteredArticles.length} FIELD NOTES`}
        </div>
      </section>

      {/* Grid */}
      <section className="px-8 md:px-20 py-16">
        {pagedArticles.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center">
            <p className="font-display text-2xl text-white mb-4">No articles match that filter.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ALL');
                setQuery('');
                setPage(1);
              }}
              className="px-6 py-2.5 rounded-xl border border-jelly-rust/60 text-[10px] tracking-[0.2em] font-bold uppercase text-jelly-rust hover:bg-jelly-rust hover:text-white transition-colors cursor-pointer"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pagedArticles.map((article, idx) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24) }}
              >
                <Link to={`/journal/${article.id}`} className="group glass glass-hover rounded-2xl overflow-hidden h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    {(article.hasVideo || article.hasReel) && (
                      <span className="absolute bottom-3 right-3 text-[8px] tracking-[0.2em] font-bold uppercase px-2.5 py-1 rounded bg-black/80 border border-white/15 text-white/85">
                        {article.hasVideo ? 'VIDEO + PHOTOS' : 'FIELD REEL'}
                      </span>
                    )}
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="text-[9px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-3">
                      {article.category} — {article.date}
                    </div>
                    <h3 className="font-display text-2xl text-white group-hover:text-jelly-rust transition-colors leading-snug mb-3">
                      {article.title}
                    </h3>
                    <p className="text-xs text-white/55 font-light leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-16 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => handlePageChange(safePage - 1)}
              className="px-4 py-2 rounded-lg border border-white/10 text-[10px] tracking-[0.2em] font-bold uppercase text-white/70 hover:border-jelly-rust hover:text-jelly-rust disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              ← PREV
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
              const isCurrent = pageNum === safePage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  className={`w-10 h-9 rounded-lg border text-[11px] font-bold tracking-[0.15em] transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-jelly-rust bg-jelly-rust text-white'
                      : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              className="px-4 py-2 rounded-lg border border-white/10 text-[10px] tracking-[0.2em] font-bold uppercase text-white/70 hover:border-jelly-rust hover:text-jelly-rust disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              NEXT →
            </button>
          </div>
        )}
      </section>

      {/* Tailored Journal Tagline Banner */}
      <TaglineBanner
        tagline="Field knowledge, testing standards, and building insights."
        brandMark="JELLY BRIICKS"
        brandSub="WE BUILT THE BASE."
      />
    </div>
  );
}
