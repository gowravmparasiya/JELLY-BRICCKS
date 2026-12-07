import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import { findProduct, productsData } from '../data/products';

const CATEGORY_PATHS = {
  blocks: '/products/solid-blocks',
  aac: '/products/aac-blocks',
  aggregates: '/products/aggregates',
  sand: '/products/sands',
};

const CATEGORY_KEYWORDS = {
  blocks: [
    'cement block manufacturers Bangalore',
    'solid concrete blocks Bangalore',
    'cement blocks wholesale Bangalore',
    'cement blocks tractor load',
    'cement blocks direct from factory',
    'solid cement bricks Nelamangala',
  ],
  aac: [
    'AAC block suppliers Bangalore',
    'AAC blocks price Bangalore',
    'weightless blocks Bangalore',
    'lightweight blocks for partition walls',
    'AAC blocks Nelamangala Bengaluru',
  ],
  aggregates: [
    'blue metal suppliers Bangalore',
    'jelly stone suppliers Nelamangala',
    'stone dust suppliers Nelamangala Bangalore',
    'Magadi granite aggregate',
  ],
  sand: [
    'M sand suppliers near me',
    'M sand price Bangalore',
    'P sand plastering sand',
    'C sand suppliers Bangalore',
    'manufactured sand Nelamangala Bengaluru',
  ],
};

export default function ProductDetail() {
  const { category = 'solid-cement-blocks', id = '6-inch' } = useParams();
  const product = findProduct(category, id) || productsData[1];
  const relatedProducts = productsData.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const techSpecs = product.technicalSpecs || product.technicalMetrics || [];
  const idealApps = product.idealApplications || product.applications || [];
  const siteAdvs = product.advantages || product.specs || [];
  const codePrefix =
    product.category === 'blocks'
      ? 'SCB'
      : product.category === 'aac'
      ? 'AAC'
      : product.category === 'sand'
      ? 'SND'
      : 'AGG';

  const quoteHref = `/contact?material=${encodeURIComponent(product.quoteMaterial)}&item=${encodeURIComponent(product.name)}`;
  const productUrl = `/products/${product.categorySlug}/${product.slug}`;
  const categoryUrl = CATEGORY_PATHS[product.category] || '/products';
  const skuCode = `${codePrefix}-${String(product.id).padStart(2, '0')}`;
  const gallery = product.gallery?.length ? product.gallery : [{ src: product.img, label: product.name }];
  const [activeGallery, setActiveGallery] = useState({ productId: product.id, idx: 0 });
  const currentIdx =
    activeGallery.productId === product.id
      ? Math.min(activeGallery.idx, gallery.length - 1)
      : 0;
  const activeImage = gallery[currentIdx];
  const siteShowcases = [
    ...(product.siteImg ? [{ src: product.siteImg, caption: product.siteCaption }] : []),
    ...(product.extraShowcases || []),
  ];

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-24">
      <SeoHead
        title={`${product.name} — ${product.categoryLabel} in Nelamangala, Bengaluru & Bangalore | Jelly Briicks`}
        description={`${product.overview} Direct from our Nelamangala plant across Bengaluru / Bangalore (Dasanapura, Tumkur Road, Peenya, Makali, Madavara, Dabaspet, Yeshwanthpur & Magadi). Request latest quotation / bulk order price.`}
        keywords={[
          product.name,
          `${product.name} Nelamangala`,
          `${product.name} Bangalore`,
          `${product.name} price Bangalore`,
          product.categoryLabel,
          'Jelly Briicks',
          'Marutii Rocks',
          ...(CATEGORY_KEYWORDS[product.category] || []),
        ]}
        path={productUrl}
        image={product.img}
        type="product"
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
              { '@type': 'ListItem', position: 3, name: product.categoryLabel, item: `${SITE_URL}${categoryUrl}` },
              { '@type': 'ListItem', position: 4, name: product.name, item: `${SITE_URL}${productUrl}` },
            ],
          },
          {
            '@type': 'Product',
            name: product.name,
            description: product.overview,
            image: `${SITE_URL}${product.img}`,
            sku: skuCode,
            category: product.categoryLabel,
            url: `${SITE_URL}${productUrl}`,
            brand: {
              '@type': 'Brand',
              name: 'Jelly Briicks',
            },
            manufacturer: {
              '@id': `${SITE_URL}/#organization`,
            },
            additionalProperty: techSpecs.map((spec) => ({
              '@type': 'PropertyValue',
              name: spec.label,
              value: spec.value,
            })),
          },
        ]}
      />

      {/* Breadcrumb Navigation */}
      <div className="px-8 md:px-20 py-7 border-b border-white/[0.06] flex flex-wrap items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-white/55">
        <Link to="/products" className="hover:text-jelly-rust transition-colors">
          MATERIAL CATALOG
        </Link>
        <span>/</span>
        <Link
          to={categoryUrl}
          className="hover:text-jelly-rust transition-colors"
        >
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-jelly-rust">{product.name}</span>
      </div>

      {/* Main Split Briefing */}
      <div className="flex flex-col lg:flex-row border-b border-white/[0.06]">
        {/* Left: Product Image Showcase */}
        <div className="w-full lg:w-5/12 bg-white/[0.02] border-b lg:border-b-0 lg:border-r border-white/[0.06] p-10 md:p-16 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="w-full flex flex-wrap justify-between items-center gap-3 text-[10px] font-bold tracking-[0.22em] text-white/35 uppercase mb-8">
            <span>CODE: {codePrefix}-{product.slug.toUpperCase()}</span>
            <span className="text-jelly-rust">{product.grade}</span>
          </div>

          <motion.img
            key={activeImage.src}
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            src={activeImage.src}
            alt={`${product.name} — ${activeImage.label} supplied in Nelamangala, Bengaluru / Bangalore`}
            className="w-full max-w-md aspect-[4/3] object-cover rounded-2xl border border-white/10 drop-shadow-2xl group-hover:scale-[1.03] transition-transform duration-700"
          />

          {gallery.length > 1 && (
            <div className={`w-full max-w-md mt-5 grid ${gallery.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-3`}>
              {gallery.map((item, idx) => {
                const isSelected = idx === currentIdx;
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveGallery({ productId: product.id, idx })}
                    className={`rounded-xl overflow-hidden border text-left transition-all cursor-pointer bg-black/50 ${
                      isSelected
                        ? 'border-jelly-rust ring-1 ring-jelly-rust/60'
                        : 'border-white/10 hover:border-white/30 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={item.src}
                        alt={`${product.name} — ${item.label}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div
                      className={`px-2 py-1.5 text-[9px] tracking-[0.14em] uppercase font-bold truncate ${
                        isSelected ? 'text-jelly-rust' : 'text-white/55'
                      }`}
                    >
                      {item.label}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {siteShowcases.map((showcase) => (
            <div key={showcase.src} className="w-full max-w-md mt-6 rounded-xl overflow-hidden border border-white/10 bg-black/50">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={showcase.src}
                  alt={showcase.caption || `${product.name} site application`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              {showcase.caption && (
                <div className="px-4 py-2.5 text-[10px] tracking-[0.16em] uppercase font-bold text-jelly-rust">
                  {showcase.caption}
                </div>
              )}
            </div>
          ))}

          <div className="w-full mt-8 pt-6 border-t border-white/[0.06] flex flex-wrap justify-between gap-4 text-xs text-white/50 font-light">
            <span>Magadi Quarry &amp; Nelamangala Plant</span>
            <span>Nelamangala &amp; Bengaluru Supply</span>
          </div>
        </div>

        {/* Right: Product Briefing & Specs */}
        <div className="w-full lg:w-7/12 p-8 md:p-16 lg:p-20">
          <motion.div
            key={product.slug + product.category}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="text-jelly-rust text-xl font-display italic mb-3">
              {product.categoryLabel}
            </div>

            <h1 className="font-display text-5xl md:text-7xl text-white leading-none mb-8 tracking-tight">
              {product.name}
            </h1>

            <p className="text-base md:text-lg text-white/70 leading-relaxed font-light mb-12 max-w-2xl">
              {product.overview}
            </p>

            {/* Technical Specifications */}
            <div className="border-t border-white/[0.08] pt-10 mb-12">
              <h2 className="text-[11px] tracking-[0.25em] font-bold text-white/50 uppercase mb-6">
                TECHNICAL SPECIFICATIONS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
                {techSpecs.map((spec, index) => (
                  <div key={index} className="border-b border-white/[0.06] pb-3.5">
                    <div className="text-[10px] tracking-[0.18em] font-bold text-white/45 uppercase mb-1">
                      {spec.label}
                    </div>
                    <div className="text-base font-semibold text-white">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications & Key Advantages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/[0.08] pt-10 mb-12">
              <div>
                <h2 className="text-[11px] tracking-[0.25em] font-bold text-jelly-rust uppercase mb-5">
                  IDEAL APPLICATIONS
                </h2>
                <ul className="space-y-3">
                  {idealApps.map((app, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-white/70 font-light leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-jelly-rust mt-2 shrink-0" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-[11px] tracking-[0.25em] font-bold text-jelly-rust uppercase mb-5">
                  SITE ADVANTAGES
                </h2>
                <ul className="space-y-3">
                  {siteAdvs.map((adv, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-white/70 font-light leading-relaxed">
                      <span className="text-jelly-rust text-xs mt-0.5 shrink-0">✓</span>
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
              <Link
                to={quoteHref}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-jelly-rust text-white text-[11px] font-bold tracking-[0.16em] uppercase py-5 px-8 hover:bg-white hover:text-black transition-colors glow-rust rounded-xl"
              >
                <span>REQUEST LATEST QUOTATION / BULK ORDER PRICE</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                to={categoryUrl}
                className="inline-flex items-center justify-center whitespace-nowrap border border-white/15 text-white/80 text-[11px] font-bold tracking-[0.2em] uppercase py-5 px-8 hover:border-jelly-rust hover:text-jelly-rust transition-colors rounded-xl"
              >
                BACK TO CATALOG
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Compare Related Sizes / Grades */}
      {relatedProducts.length > 0 && (
        <section className="px-8 md:px-20 py-20">
          <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-3">
            EXPLORE MORE IN {product.categoryLabel.toUpperCase()}
          </div>
          <h2 className="font-display text-3xl md:text-4xl text-white mb-10">
            Compare Other Grades &amp; Sizes<span className="text-jelly-rust">.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                to={`/products/${rel.categorySlug}/${rel.slug}`}
                className="group glass glass-hover rounded-2xl overflow-hidden flex items-center gap-5 p-4"
              >
                <img
                  src={rel.img}
                  alt={rel.name}
                  loading="lazy"
                  decoding="async"
                  className="w-24 h-20 object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-opacity shrink-0"
                />
                <div>
                  <div className="text-[9px] tracking-[0.25em] text-jelly-rust font-bold uppercase mb-1">
                    {rel.grade}
                  </div>
                  <div className="font-display text-2xl text-white group-hover:text-jelly-rust transition-colors">
                    {rel.name}
                  </div>
                  <div className="text-[11px] text-white/50 font-light mt-1">{rel.specs[0]}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
