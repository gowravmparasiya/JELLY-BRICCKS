import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const productsData = [
  {
    category: "SOLID CEMENT BRICKS",
    items: [
      { name: "4 INCH", path: "/products/solid-cement-bricks/4-inch", img: "/src/assets/4-inch-bg.png" },
      { name: "6 INCH", path: "/products/solid-cement-bricks/6-inch", img: "/src/assets/6-inch-bg.png" },
      { name: "8 INCH", path: "/products/solid-cement-bricks/8-inch", img: "/src/assets/8-inch-bg.png" }
    ]
  },
  {
    category: "AAC BLOCKS",
    items: [
      { name: "4 INCH", path: "/products/aac-blocks/4-inch", img: "/src/assets/4-inch-bg.png" },
      { name: "6 INCH", path: "/products/aac-blocks/6-inch", img: "/src/assets/6-inch-bg.png" },
      { name: "8 INCH", path: "/products/aac-blocks/8-inch", img: "/src/assets/8-inch-bg.png" }
    ]
  },
  {
    category: "AGGREGATES",
    items: [
      { name: "6 MM", path: "/products/aggregates/6mm", img: "/src/assets/agg-6mm.jpg" },
      { name: "12 MM", path: "/products/aggregates/12mm", img: "/src/assets/agg-12mm.jpg" },
      { name: "20 MM", path: "/products/aggregates/20mm", img: "/src/assets/agg-20mm.jpg" },
      { name: "30 MM", path: "/products/aggregates/30mm", img: "/src/assets/agg-30mm.jpg" },
      { name: "40 MM", path: "/products/aggregates/40mm", img: "/src/assets/agg-40mm.jpg" }
    ]
  },
  {
    category: "SAND",
    items: [
      { name: "P SAND", path: "/products/sand/p-sand", img: "/src/assets/sand-1.jpg" },
      { name: "M SAND", path: "/products/sand/m-sand", img: "/src/assets/sand-2.jpg" },
      { name: "C SAND", path: "/products/sand/c-sand", img: "/src/assets/sand-3.jpg" }
    ]
  }
];

export default function Products() {
  return (
    <div className="bg-warm-white text-charcoal min-h-screen font-body pt-20">
      <section className="px-12 md:px-24 py-24 w-full border-b border-stone/30">
        <div className="text-xs tracking-[0.2em] text-charcoal/40 font-bold uppercase mb-16">
          CATALOG &mdash; OUR MATERIAL UNIVERSE
        </div>
        
        <div className="flex flex-col lg:flex-row justify-between items-end gap-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-7xl md:text-8xl text-charcoal leading-[1.1] lg:w-1/2"
          >
            Engineered for <br />
            structural integrity<span className="text-jelly-rust">.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-charcoal/60 leading-relaxed font-light lg:w-1/3 pb-4"
          >
            A complete catalog of Solid Cement Bricks, AAC Blocks, Aggregates, and Sand. 
            Supplied with consistency to build what comes next.
          </motion.p>
        </div>
      </section>
      
      <div className="w-full px-12 md:px-24 py-24 space-y-32">
        {productsData.map((section, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-display italic text-charcoal border-b border-charcoal/20 pb-4 mb-8">
              {section.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.items.map((item, itemIdx) => (
                <Link to={item.path} key={itemIdx} className="group relative bg-stone/10 overflow-hidden h-[400px] flex flex-col justify-end p-8 border border-stone/30 block rounded-3xl">
                  
                  <img 
                    src={item.img} 
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80" 
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />
                  
                  <div className="relative z-10 text-warm-white transform transition-transform duration-500 group-hover:-translate-y-2">
                    <div className="text-[10px] tracking-[0.2em] font-bold text-jelly-rust uppercase mb-2">
                      {section.category}
                    </div>
                    <h3 className="font-display text-4xl text-white mb-4">{item.name}</h3>
                    <div className="flex items-center gap-2 text-xs tracking-[0.2em] font-bold uppercase text-white/60 group-hover:text-white transition-colors">
                      VIEW PRODUCT <span>↗</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
