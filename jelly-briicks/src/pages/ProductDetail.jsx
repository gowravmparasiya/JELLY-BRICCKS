import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

const productDatabase = {
  'solid-cement-bricks': {
    name: 'Solid Cement Bricks',
    description:
      'High-density solid cement bricks engineered for load-bearing walls and plinths. Controlled 72-hour mist-curing delivers 10+ N/mm² compressive strength and under 10% water absorption.',
    imageMap: {
      '4-inch': '/assets/4-inch-bg.png',
      '6-inch': '/assets/6-inch-bg.png',
      '8-inch': '/assets/8-inch-bg.png',
    },
    specs: [
      { label: 'Compressive Strength', value: '10+ N/mm²' },
      { label: 'Water Absorption', value: '< 10%' },
      { label: 'Dry Density', value: '1,800 kg/m³' },
      { label: 'Application', value: 'Load-Bearing Walls & Foundations' },
    ],
  },
  'aac-blocks': {
    name: 'AAC Blocks',
    description:
      'Precision-cut Autoclaved Aerated Concrete blocks. Lightweight, thermally insulating, and fire-rated for multi-storey residential and commercial builds.',
    imageMap: {
      '4-inch': '/assets/4-inch-aac-bg.png',
      '6-inch': '/assets/6-inch-bg.png',
      '8-inch': '/assets/8-inch-bg.png',
    },
    specs: [
      { label: 'Density', value: '550–650 kg/m³' },
      { label: 'Thermal Conductivity', value: '0.16 W/mK' },
      { label: 'Fire Resistance', value: 'Up to 4 Hours' },
      { label: 'Application', value: 'High-Rise & Partition Walls' },
    ],
  },
  aggregates: {
    name: 'Crushed Aggregates',
    description:
      'VSI-crushed granite aggregates graded across 6mm, 12mm, 20mm, and 40mm fractions for structural RCC slabs, columns, footings, and road bases.',
    imageMap: {
      default: '/assets/agg-20mm.jpg',
      '6mm': '/assets/agg-6mm.jpg',
      '12mm': '/assets/agg-12mm.jpg',
      '20mm': '/assets/agg-20mm.jpg',
      '30mm': '/assets/agg-30mm.jpg',
      '40mm': '/assets/agg-40mm.jpg',
    },
    specs: [
      { label: 'Particle Shape', value: 'Cubical VSI' },
      { label: 'Grading', value: 'IS 383 Compliant' },
      { label: 'Application', value: 'RCC Concrete, Slabs & Road Base' },
    ],
  },
  sand: {
    name: 'Engineered Sand',
    description:
      'Hydro-cyclone washed M-Sand (Zone II), P-Sand (Zone IV), and C-Sand graded to consistent fineness modulus with zero organic impurities.',
    imageMap: {
      default: '/assets/sand-1.jpg',
      'm-sand': '/assets/sand-1.jpg',
      'p-sand': '/assets/sand-2.jpg',
      'c-sand': '/assets/c-sand.jpg',
    },
    specs: [
      { label: 'Silt Content', value: '< 2%' },
      { label: 'Gradation', value: 'Zone II / Zone IV' },
      { label: 'Application', value: 'Structural Concrete & Plastering' },
    ],
  },
};

export default function ProductDetail() {
  const { category = 'aggregates', id = 'default' } = useParams();

  const productInfo = productDatabase[category] || {
    name: category.replace(/-/g, ' ').toUpperCase(),
    description: 'IS-grade building material engineered for structural consistency and long-term durability.',
    imageMap: { default: '/assets/agg-20mm.jpg' },
    specs: [
      { label: 'Quality', value: 'IS Specification Grade' },
      { label: 'Supply', value: 'Direct from Quarry' },
    ],
  };

  const formattedId = id.replace(/-/g, ' ').toUpperCase();
  const imageSrc =
    productInfo.imageMap[id] ||
    productInfo.imageMap.default ||
    productInfo.imageMap[Object.keys(productInfo.imageMap)[0]];

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-24">
      <Helmet>
        <title>{`${formattedId} — ${productInfo.name} | Jelly Briicks`}</title>
        <meta name="description" content={productInfo.description} />
      </Helmet>

      {/* Breadcrumb Navigation */}
      <div className="px-8 md:px-12 py-8 border-b border-white/[0.06] flex flex-wrap items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase text-white/60">
        <Link to="/products" className="hover:text-jelly-rust transition-colors">
          MATERIAL CATALOG
        </Link>
        <span>/</span>
        <span className="text-white">{productInfo.name}</span>
        <span>/</span>
        <span className="text-jelly-rust">{formattedId}</span>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-140px)]">
        {/* Left: Product Image Showcase */}
        <div className="w-full lg:w-1/2 bg-white/[0.02] border-b lg:border-b-0 lg:border-r border-white/[0.06] p-10 lg:p-20 flex items-center justify-center relative overflow-hidden group">
          <motion.img
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            src={imageSrc}
            alt={`${formattedId} ${productInfo.name}`}
            className="w-full h-auto max-h-[65vh] object-contain drop-shadow-2xl z-10 group-hover:scale-105 transition-transform duration-700"
          />

          <div className="absolute top-10 left-10 text-[10px] font-bold tracking-[0.3em] text-white/30 rotate-90 origin-left">
            ITEM CODE: {category.substring(0, 3).toUpperCase()}-{id.split('-')[0].toUpperCase()}
          </div>
        </div>

        {/* Right: Product Details & Specs */}
        <div className="w-full lg:w-1/2 p-8 md:p-16 lg:p-20 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="text-jelly-rust text-xl font-display italic mb-4">
              {productInfo.name}
            </div>

            <h1 className="font-display text-5xl md:text-7xl text-white leading-none mb-10 uppercase tracking-tighter">
              {formattedId}
            </h1>

            <p className="text-lg text-white/70 leading-relaxed font-light mb-14 max-w-xl">
              {productInfo.description}
            </p>

            {/* Specs Grid */}
            <div className="border-t border-white/[0.08] pt-10 mb-14">
              <h3 className="text-xs tracking-[0.2em] font-bold text-white/60 uppercase mb-8">
                TECHNICAL SPECIFICATIONS
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                {productInfo.specs.map((spec, index) => (
                  <div key={index} className="border-b border-white/[0.06] pb-4">
                    <div className="text-[10px] tracking-[0.15em] font-bold text-white/50 uppercase mb-1">
                      {spec.label}
                    </div>
                    <div className="text-lg font-bold text-white">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-jelly-rust text-white text-center text-[11px] font-bold tracking-[0.2em] uppercase py-5 px-10 hover:bg-white hover:text-black transition-colors glow-rust"
              >
                REQUEST QUOTE FOR {formattedId}
              </Link>
              <Link
                to="/products"
                className="border border-white/15 text-white/80 text-center text-[11px] font-bold tracking-[0.2em] uppercase py-5 px-10 hover:border-jelly-rust hover:text-jelly-rust transition-colors"
              >
                BACK TO CATALOG
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
