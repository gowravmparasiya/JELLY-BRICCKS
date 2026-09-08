import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Mock database for the product details
const productDatabase = {
  'solid-cement-bricks': {
    name: 'Solid Cement Bricks',
    description: 'Heavy-duty solid cement bricks built for robust foundations and load-bearing walls. Engineered for maximum compressive strength and low water absorption.',
    imageMap: {
      '4-inch': '/src/assets/4-inch-bg.png',
      '6-inch': '/src/assets/6-inch-bg.png',
      '8-inch': '/src/assets/8-inch-bg.png'
    },
    specs: [
      { label: 'Compressive Strength', value: '> 10 N/mm²' },
      { label: 'Water Absorption', value: '< 10%' },
      { label: 'Density', value: '1800 kg/m³' },
      { label: 'Application', value: 'Load Bearing Walls, Foundations' }
    ]
  },
  'aac-blocks': {
    name: 'AAC Blocks',
    description: 'Autoclaved Aerated Concrete blocks. Lightweight, highly insulating, and fire-resistant. Perfect for modern, fast-paced, and efficient construction.',
    imageMap: {
      '4-inch': '/src/assets/4-inch-bg.png',
      '6-inch': '/src/assets/6-inch-bg.png',
      '8-inch': '/src/assets/8-inch-bg.png'
    },
    specs: [
      { label: 'Compressive Strength', value: '3 - 4.5 N/mm²' },
      { label: 'Thermal Conductivity', value: '0.16 W/mK' },
      { label: 'Fire Resistance', value: 'Up to 4 Hours' },
      { label: 'Application', value: 'High-rise Buildings, Partition Walls' }
    ]
  },
  'aggregates': {
    name: 'Crushed Aggregates',
    description: 'Precision-crushed stone aggregates graded with discipline. The honest foundation of all structural concrete work.',
    imageMap: {
      'default': '/src/assets/agg-20mm.jpg',
      '6mm': '/src/assets/agg-6mm.jpg',
      '12mm': '/src/assets/agg-12mm.jpg',
      '20mm': '/src/assets/agg-20mm.jpg',
      '30mm': '/src/assets/agg-30mm.jpg',
      '40mm': '/src/assets/agg-40mm.jpg'
    },
    specs: [
      { label: 'Shape', value: 'Cubical / Angular' },
      { label: 'Flakiness Index', value: 'Standard compliant' },
      { label: 'Application', value: 'Ready Mix Concrete, Road Base' }
    ]
  },
  'sand': {
    name: 'Manufactured Sand',
    heroText: "SAND & FINE AGGREGATES",
    heroDesc: "Manufactured and river sand alternatives. P-Sand (Plastering), M-Sand (Manufacturing), and C-Sand (Concrete) graded to precise modulus of fineness for superior workability.",
    imageMap: {
      'default': '/src/assets/sand-1.jpg',
      'p-sand': '/src/assets/sand-1.jpg',
      'm-sand': '/src/assets/sand-2.jpg',
      'c-sand': '/src/assets/sand-3.jpg'
    },
    specs: [
      { label: 'Silt Content', value: '< 2%' },
      { label: 'Gradation', value: 'Zone II / Zone III' },
      { label: 'Application', value: 'Concrete Mix, Plastering, Masonry' }
    ]
  }
};

export default function ProductDetail() {
  const { category, id } = useParams();
  
  // Lookup product details or fallback to generic
  const productInfo = productDatabase[category] || {
    name: category.replace(/-/g, ' ').toUpperCase(),
    description: 'Premium building material engineered for structural integrity and consistency.',
    imageMap: { 'default': 'https://images.unsplash.com/photo-1544158482-1262dff8ce00?q=80&w=1000&auto=format&fit=crop' },
    specs: [
      { label: 'Quality', value: 'Premium Grade' },
      { label: 'Supply', value: 'Consistent' }
    ]
  };

  const formattedId = id.replace(/-/g, ' ').toUpperCase();
  const imageSrc = productInfo.imageMap[id] || productInfo.imageMap['default'] || productInfo.imageMap[Object.keys(productInfo.imageMap)[0]];

  return (
    <div className="bg-warm-white text-charcoal min-h-screen font-body pt-20">
      
      {/* Breadcrumb Navigation */}
      <div className="px-12 py-8 border-b border-stone/30 flex items-center space-x-4 text-xs font-bold tracking-[0.2em] uppercase text-charcoal/40">
        <Link to="/products" className="hover:text-jelly-rust transition-colors">MATERIAL UNIVERSE</Link>
        <span>/</span>
        <span className="text-charcoal">{productInfo.name}</span>
        <span>/</span>
        <span className="text-jelly-red">{formattedId}</span>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-140px)]">
        
        {/* Left: Product Image Showcase */}
        <div className="w-full lg:w-1/2 bg-stone/10 border-r border-stone/30 p-12 lg:p-24 flex items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,rgba(0,0,0,0.02)_10px,rgba(0,0,0,0.02)_11px)]"></div>
          
          <motion.img 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            src={imageSrc} 
            alt={`${formattedId} ${productInfo.name}`}
            className="w-full h-auto max-h-[70vh] object-contain drop-shadow-2xl z-10 group-hover:scale-105 transition-transform duration-700"
          />

          {/* Brutalist aesthetic labels */}
          <div className="absolute top-12 left-12 text-[10px] font-bold tracking-[0.3em] text-charcoal/20 rotate-90 origin-left">
            ITEM CODE: {category.substring(0,3).toUpperCase()}-{id.split('-')[0]}
          </div>
        </div>

        {/* Right: Product Details & Specs */}
        <div className="w-full lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="text-jelly-rust text-xl font-display italic mb-4">
              {productInfo.name}
            </div>
            
            <h1 className="font-display text-6xl md:text-8xl text-charcoal leading-none mb-12 uppercase tracking-tighter">
              {formattedId}
            </h1>

            <p className="text-lg text-charcoal/70 leading-relaxed font-light mb-16 max-w-xl">
              {productInfo.description}
            </p>

            {/* Specs Grid */}
            <div className="border-t border-charcoal/20 pt-12 mb-16">
              <h3 className="text-xs tracking-[0.2em] font-bold text-charcoal/40 uppercase mb-8">
                TECHNICAL SPECIFICATIONS
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                {productInfo.specs.map((spec, index) => (
                  <div key={index} className="border-b border-stone/30 pb-4">
                    <div className="text-[10px] tracking-[0.1em] font-bold text-charcoal/40 uppercase mb-1">
                      {spec.label}
                    </div>
                    <div className="text-lg font-bold text-charcoal">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                to="/contact" 
                className="bg-jelly-red text-warm-white text-center text-sm font-bold tracking-[0.2em] uppercase py-6 px-12 hover:bg-red-700 transition-colors"
              >
                ENQUIRE ABOUT {formattedId}
              </Link>
              <Link 
                to="/products" 
                className="border border-charcoal/20 text-charcoal text-center text-sm font-bold tracking-[0.2em] uppercase py-6 px-12 hover:bg-charcoal hover:text-warm-white transition-colors"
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
