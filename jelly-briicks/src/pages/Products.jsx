import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SplitText from '../components/SplitText';
import WallAssembly from '../components/WallAssembly';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import TaglineBanner from '../components/TaglineBanner';
import { productsData, categoryBriefings } from '../data/products';

const filters = ['all', 'blocks', 'aac', 'aggregates', 'sand'];

const CATEGORY_PATHS = {
  all: '/products',
  blocks: '/products/solid-blocks',
  aac: '/products/aac-blocks',
  aggregates: '/products/aggregates',
  sand: '/products/sands',
};

const PARAM_TO_FILTER = {
  all: 'all',
  blocks: 'blocks',
  bricks: 'blocks',
  'solid-blocks': 'blocks',
  'solid-cement-blocks': 'blocks',
  aac: 'aac',
  'aac-blocks': 'aac',
  aggregates: 'aggregates',
  sand: 'sand',
  sands: 'sand',
};

const SERVICE_CORRIDORS = [
  'Nelamangala',
  'Dasanapura',
  'Makali',
  'Tumkur Road',
  'Madavara',
  'Dabaspet',
  'Peenya',
  'Hesaraghatta',
  'Yeshwanthpur',
  'Magadi',
  'Bengaluru / Bangalore',
];

const CATEGORY_FAQS = {
  all: [
    {
      q: 'How do I check current 4 inch or 6 inch cement block price, AAC block price, or M-Sand price in Bangalore?',
      a: 'We issue project-specific factory-direct quotations based on block thickness (4", 6", 8"), total quantity (tractor load or bulk tipper), and delivery location across Nelamangala, Tumkur Road, Peenya, Dasanapura, and Bengaluru. Use "Request Latest Quotation / Bulk Order Price" or call +91 95130 01155.',
    },
    {
      q: 'Can I order cement blocks by tractor load or wholesale factory-direct dispatch?',
      a: 'Yes — both tight-street low-bed tractor loads and high-volume wholesale factory dispatches are coordinated straight from our Nelamangala yard across Dasanapura, Makali, Madavara, Dabaspet, Yeshwanthpur, and Hesaraghatta.',
    },
  ],
  blocks: [
    {
      q: 'How can I get the latest 6 inch cement block price or 4 inch cement block price in Bangalore?',
      a: 'Because transport distance and order volume vary per build, we provide live factory-direct bulk pricing rather than static online rates. Click Request Latest Quotation / Bulk Order Price with your site corridor (Nelamangala, Peenya, Dasanapura, Magadi, or Bangalore) and block count.',
    },
    {
      q: 'Do you supply hydro-pressed solid concrete blocks wholesale by tractor load direct from the factory?',
      a: 'Yes — our 4", 6", and 8" solid concrete blocks (400×200 mm nominal face, 15–21 days water curing) are manufactured at our Nelamangala plant and supplied wholesale in tractor loads and flatbed trucks across Tumkur Road, Makali, Madavara, Dabaspet, and Yeshwanthpur.',
    },
  ],
  aac: [
    {
      q: 'How are AAC blocks prices in Bangalore calculated for 4", 6" & 8" lightweight partition walls?',
      a: 'Project pricing depends on cubic volume / block size (4" 600×200×100 mm, 6" 600×200×150 mm, or 8" 600×200×200 mm) and drop location. Submit your wall quantities for a live factory-direct quotation.',
    },
    {
      q: 'Are weightless AAC blocks suitable for internal partition walls and high-rise RCC frames?',
      a: 'Yes — precision wire-cut AAC blocks are lightweight blocks for partition walls and multi-storey infill bays, lowering dead load across apartments and commercial builds in Nelamangala, Peenya, Yeshwanthpur, and Bangalore.',
    },
  ],
  aggregates: [
    {
      q: 'How do blue metal suppliers and jelly stone suppliers quote 6mm, 12mm, 20mm, and 40mm loads in Bangalore?',
      a: 'Rates vary by fraction size (6mm baby jelly, 12mm, 20mm, 40mm, or quarry stone dust), tonnage, and haulage corridor from Magadi / Nelamangala to your site. Request a live bulk quotation for your exact tipper volume.',
    },
    {
      q: 'Do you supply stone dust and graded blue metal along Tumkur Road, Peenya, and Dabaspet?',
      a: 'Yes — direct crusher tipper loads of calibrated blue metal aggregates and stone dust serve Nelamangala, Dasanapura, Makali, Madavara, Dabaspet, Hesaraghatta, Yeshwanthpur, Magadi, and greater Bengaluru.',
    },
  ],
  sand: [
    {
      q: 'How do I check live M-Sand price in Bangalore, P-Sand plastering sand, or C-Sand rates near me?',
      a: 'Manufactured sand rates depend on grade (M-Sand concrete grade, P-Sand plastering sand, or C-Sand), moisture condition, and site drop corridor. Tap Request Latest Quotation / Bulk Order Price for same-day plant pricing.',
    },
    {
      q: 'Where do your M-Sand, P-Sand, and C-Sand tippers deliver near Nelamangala & Bangalore?',
      a: 'Daily dispatches cover Nelamangala, Dasanapura, Makali, Tumkur Road, Madavara, Dabaspet, Peenya, Hesaraghatta, Yeshwanthpur, Magadi, and across Bengaluru.',
    },
  ],
};

const CATEGORY_SEO = {
  all: {
    title: 'Cement Block Manufacturers, AAC Blocks, M-Sand & Blue Metal in Nelamangala, Bengaluru & Bangalore | Jelly Briicks',
    description:
      'Direct factory catalog from Nelamangala serving Bengaluru / Bangalore: solid concrete blocks, 4" & 6" cement block tractor loads, lightweight AAC blocks, blue metal jelly stone (6mm–40mm), M-Sand, P-Sand plastering sand, and C-Sand.',
    keywords: [
      'jelly',
      'jellybricks',
      'bricks',
      'jellybriicks',
      'cement block manufacturers Bangalore',
      'solid concrete blocks Nelamangala Bengaluru',
      'AAC block suppliers Bangalore',
      'M sand suppliers near me Nelamangala',
      'blue metal suppliers Bangalore',
      'jelly stone suppliers Nelamangala',
      'stone dust suppliers Tumkur Road Peenya',
    ],
  },
  blocks: {
    title: 'Cement Block Manufacturers in Nelamangala, Bengaluru & Bangalore | Solid Concrete Blocks Wholesale',
    description:
      'Factory-direct 4", 6" & 8" hydro-pressed solid concrete blocks (400×200 mm, 15–21 days water curing). Request latest 6 inch & 4 inch cement block price in Bangalore for tractor loads & wholesale dispatch across Dasanapura, Peenya, Tumkur Road & Nelamangala.',
    keywords: [
      'cement block manufacturers Bangalore',
      'solid concrete blocks Bangalore',
      '6 inch cement block price Bangalore',
      '4 inch cement block price',
      'cement blocks wholesale Bangalore',
      'cement blocks tractor load Nelamangala',
      'cement blocks direct from factory',
    ],
  },
  aac: {
    title: 'AAC Block Suppliers in Nelamangala, Bengaluru & Bangalore | Weightless & Lightweight Partition Blocks',
    description:
      'AAC block suppliers in Nelamangala & Bangalore offering wire-cut 4", 6" & 8" (600×200 mm) weightless blocks and lightweight blocks for partition walls. Request current AAC blocks price in Bangalore for site delivery.',
    keywords: [
      'AAC block suppliers Bangalore',
      'AAC blocks price Bangalore',
      'weightless blocks Bangalore',
      'lightweight blocks for partition walls',
      '4 inch 6 inch 8 inch AAC blocks Nelamangala',
    ],
  },
  aggregates: {
    title: 'Blue Metal, Jelly Stone & Stone Dust Suppliers in Nelamangala, Bengaluru & Bangalore | Jelly Briicks',
    description:
      'Magadi-quarried blue metal suppliers & jelly stone suppliers in Nelamangala, Bengaluru / Bangalore: 6mm baby jelly, 12mm, 20mm, 40mm coarse metal & stone dust dispatched to Tumkur Road, Peenya, Dabaspet, Dasanapura & Makali.',
    keywords: [
      'jelly',
      'jelly stone suppliers Nelamangala Bangalore',
      'blue metal suppliers Bangalore',
      'stone dust suppliers Nelamangala Peenya',
      '6mm 12mm 20mm 40mm aggregates Tumkur Road',
      'Magadi quarry crushed granite aggregates',
    ],
  },
  sand: {
    title: 'M-Sand Suppliers Near Me, P-Sand Plastering Sand & C-Sand in Nelamangala, Bengaluru & Bangalore',
    description:
      'Crushed rock M-Sand, P-Sand plastering sand, and C-Sand suppliers in Nelamangala, Bengaluru / Bangalore. Request today’s M-Sand price in Bangalore for tipper deliveries across Peenya, Tumkur Road, Madavara, Hesaraghatta & Yeshwanthpur.',
    keywords: [
      'M sand suppliers near me Nelamangala',
      'M sand price Bangalore',
      'P sand plastering sand Bangalore',
      'C sand suppliers Bangalore',
      'manufactured concrete sand Nelamangala Tumkur Road',
    ],
  },
};

function ProductCard({ p, active, idx }) {
  const gallery = p.gallery?.length ? p.gallery : [{ src: p.img, label: p.name }];
  const [imgIdx, setImgIdx] = useState(0);
  const currentImg = gallery[imgIdx] || gallery[0];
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
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={detailUrl} className="block w-full h-full">
          <img
            src={currentImg.src}
            alt={`${p.name} — ${currentImg.label}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
          />
        </Link>
        {gallery.length > 1 && (
          <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
            <span className="text-[9px] tracking-[0.18em] font-bold uppercase px-2.5 py-1 rounded bg-black/80 border border-white/15 text-white/85">
              {currentImg.label}
            </span>
            <div className="flex items-center gap-1.5 pointer-events-auto bg-black/80 backdrop-blur-md border border-white/25 p-1 rounded-md shadow-lg">
              {gallery.map((item, gIdx) => {
                const isSelected = gIdx === imgIdx;
                return (
                  <button
                    key={item.src}
                    type="button"
                    aria-label={`View ${p.name} angle: ${item.label}`}
                    onClick={() => setImgIdx(gIdx)}
                    className={`w-9 h-7 rounded overflow-hidden border transition-all cursor-pointer bg-black/80 ${
                      isSelected
                        ? 'border-jelly-rust ring-1 ring-jelly-rust'
                        : 'border-white/25 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.label}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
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
            VIEW SPECS <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          <Link
            to={quoteUrl}
            className="text-[10px] tracking-[0.16em] font-bold uppercase text-jelly-rust hover:text-white transition-colors"
          >
            REQUEST BULK PRICE ↗
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const { category: routeCategory } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryCategory = searchParams.get('category');
  const rawCategory = routeCategory || queryCategory || 'all';
  const active = PARAM_TO_FILTER[rawCategory.toLowerCase()] || 'all';
  const filtered = active === 'all' ? productsData : productsData.filter((p) => p.category === active);
  const briefing = categoryBriefings[active] || categoryBriefings.all;
  const seoMeta = CATEGORY_SEO[active] || CATEGORY_SEO.all;
  const seoPath = CATEGORY_PATHS[active] || '/products';
  const categoryFaqs = CATEGORY_FAQS[active] || CATEGORY_FAQS.all;
  const [customWallType, setCustomWallType] = useState(null);
  const wallBlockType = customWallType ?? (active === 'aac' ? 'aac' : 'scb');

  const handleSelectFilter = (f) => {
    setCustomWallType(null);
    navigate(CATEGORY_PATHS[f] || '/products');
  };

  const handleWallBlockTypeChange = (nextType) => {
    setCustomWallType(nextType);
    if (active === 'blocks' || active === 'aac') {
      navigate(nextType === 'aac' ? '/products/aac-blocks' : '/products/solid-blocks');
    }
  };

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24">
      <SeoHead
        title={seoMeta.title}
        description={seoMeta.description}
        keywords={seoMeta.keywords}
        path={seoPath}
        image={briefing.img}
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
              ...(active !== 'all'
                ? [{ '@type': 'ListItem', position: 3, name: briefing.title, item: `${SITE_URL}${seoPath}` }]
                : []),
            ],
          },
          {
            '@type': 'CollectionPage',
            name: seoMeta.title,
            description: seoMeta.description,
            url: `${SITE_URL}${seoPath}`,
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: filtered.length,
              itemListElement: filtered.map((item, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: item.name,
                url: `${SITE_URL}/products/${item.categorySlug}/${item.slug}`,
              })),
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: categoryFaqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          },
        ]}
      />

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
      <WallAssembly blockType={wallBlockType} onBlockTypeChange={handleWallBlockTypeChange} />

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
      <section className="px-8 md:px-20 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, idx) => (
            <ProductCard key={`${active}-${p.id}`} p={p} active={active} idx={idx} />
          ))}
        </div>
      </section>

      {/* Price-Intent FAQ & Hyperlocal Delivery Corridors */}
      <section className="px-8 md:px-20 py-16 border-t border-white/[0.06] bg-[#050505]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-[10px] tracking-[0.28em] text-jelly-rust font-bold uppercase">
              FACTORY-DIRECT QUOTATIONS · TRACTOR &amp; WHOLESALE DISPATCH
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-white">
              Pricing, Bulk Loads &amp; Supply FAQs<span className="text-jelly-rust">.</span>
            </h2>
            <div className="space-y-4">
              {categoryFaqs.map((faq) => (
                <div key={faq.q} className="glass rounded-2xl p-6 border border-white/[0.07]">
                  <h3 className="font-display text-xl text-white mb-2">{faq.q}</h3>
                  <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 glass rounded-2xl p-7 md:p-8 border border-white/[0.08]">
            <div className="text-[10px] tracking-[0.26em] text-jelly-rust font-bold uppercase mb-3">
              DIRECT FACTORY DISPATCH CORRIDORS
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-white mb-3">
              Nelamangala to Bengaluru / Bangalore<span className="text-jelly-rust">.</span>
            </h3>
            <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed mb-5">
              Supplying cement blocks wholesale, tractor loads of solid &amp; AAC blocks, blue metal jelly stone, M-Sand, P-Sand plastering sand, and C-Sand directly from our Nelamangala yard and Magadi quarries across:
            </p>
            <div className="flex flex-wrap gap-2 mb-7">
              {SERVICE_CORRIDORS.map((zone) => (
                <span
                  key={zone}
                  className="text-[10px] tracking-[0.14em] font-semibold uppercase px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/75"
                >
                  {zone}
                </span>
              ))}
            </div>
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl bg-jelly-rust text-white text-[10px] tracking-[0.18em] font-bold uppercase hover:bg-white hover:text-black transition-colors text-center"
            >
              Request Latest Quotation / Bulk Order Price →
            </Link>
          </div>
        </div>
      </section>

      {/* Tailored Products Tagline Banner */}
      <TaglineBanner
        tagline="Calibrated aggregates. Precision-pressed blocks. Consistent grading for every structural pour."
        brandMark="JELLY BRIICKS"
        brandSub="BUILT FOR EVERY LAYER."
      />
    </div>
  );
}
