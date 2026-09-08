import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const articles = [
  {
    id: 1,
    title: "The Shift to Manufactured Sand in Modern Construction",
    category: "INDUSTRY INSIGHTS",
    date: "OCT 12",
    image: "/src/assets/sand-1.jpg",
    excerpt: "As river sand extraction becomes heavily regulated, manufactured sand (M-Sand) emerges as the sustainable, high-strength alternative."
  },
  {
    id: 2,
    title: "Understanding Compressive Strength in Solid Cement Bricks",
    category: "TECHNICAL SERIES",
    date: "SEP 28",
    image: "/src/assets/6-inch-bg.png",
    excerpt: "A deep dive into load-bearing capacities and why our strict curing processes yield superior structural integrity."
  },
  {
    id: 3,
    title: "AAC Blocks: Thermal Insulation in High-Rise Architecture",
    category: "CASE STUDY",
    date: "SEP 15",
    image: "/src/assets/4-inch-aac-bg.png",
    excerpt: "How aerated concrete drastically reduces HVAC loads in modern commercial towers."
  },
  {
    id: 4,
    title: "A Legacy of Crushing: The Marutii Rocks Story",
    category: "COMPANY NEWS",
    date: "AUG 30",
    image: "/src/assets/vintage_crusher.jpg",
    excerpt: "From a single stone crusher in 1990 to an automated material universe."
  }
];

export default function Journal() {
  return (
    <div className="bg-warm-white text-charcoal min-h-screen font-body pt-24">
      
      <section className="px-12 md:px-24 py-24 w-full border-b border-stone/30">
        <div className="text-xs tracking-[0.2em] text-charcoal/40 font-bold uppercase mb-16">
          05 &mdash; THE JOURNAL
        </div>
        
        <div className="flex flex-col lg:flex-row justify-between items-end gap-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-7xl md:text-8xl text-charcoal leading-[1.1] lg:w-1/2"
          >
            Thoughts on <br />
            material science<span className="text-jelly-rust">.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-charcoal/60 leading-relaxed font-light lg:w-1/3 pb-4"
          >
            Insights, technical deep-dives, and industry news from the engineers and builders at Marutii Rocks.
          </motion.p>
        </div>
      </section>

      <section className="w-full px-12 md:px-24 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 gap-y-24">
          {articles.map((article, idx) => (
            <motion.div 
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              <Link to={`/journal/${article.id}`} className="group block">
                <div className="w-full aspect-[4/3] bg-stone/10 overflow-hidden mb-8 border border-stone/30 rounded-3xl relative">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="flex justify-between items-center mb-6 border-b border-charcoal/10 pb-4">
                  <span className="text-[10px] tracking-[0.2em] font-bold text-jelly-rust uppercase">
                    {article.category}
                  </span>
                  <span className="text-xs text-charcoal/40 font-bold tracking-widest uppercase">
                    {article.date}
                  </span>
                </div>
                <h2 className="font-display text-4xl text-charcoal mb-4 group-hover:text-jelly-rust transition-colors">
                  {article.title}
                </h2>
                <p className="text-charcoal/60 font-light leading-relaxed mb-6">
                  {article.excerpt}
                </p>
                <div className="text-xs tracking-[0.2em] font-bold uppercase text-charcoal group-hover:text-jelly-rust flex items-center gap-2">
                  READ ARTICLE <span>↗</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
