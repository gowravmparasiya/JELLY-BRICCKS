import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    name: "Aura Skyscraper",
    location: "BENGALURU, KARNATAKA",
    material: "AAC BLOCKS & M-SAND",
    image: "https://images.unsplash.com/photo-1541888081622-4a0bfa2125e9?q=80&w=1200&auto=format&fit=crop", 
  },
  {
    id: 2,
    name: "Vertex Tech Park",
    location: "HYDERABAD, TELANGANA",
    material: "SOLID CEMENT BRICKS & 20MM AGGREGATE",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop", 
  },
  {
    id: 3,
    name: "Lumina Residences",
    location: "CHENNAI, TAMIL NADU",
    material: "P-SAND & 12MM AGGREGATE",
    image: "https://images.unsplash.com/photo-1429497419816-9ca5cfb4571a?q=80&w=1200&auto=format&fit=crop",
  }
];

export default function Projects() {
  return (
    <div className="bg-warm-white text-charcoal min-h-screen font-body pt-24">
      
      <section className="px-12 md:px-24 py-24 w-full border-b border-stone/30">
        <div className="text-xs tracking-[0.2em] text-charcoal/40 font-bold uppercase mb-16">
          PROJECTS &mdash; OUR MATERIALS IN THE WILD
        </div>
        
        <div className="flex flex-col lg:flex-row justify-between items-end gap-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-7xl md:text-8xl text-charcoal leading-[1.1] lg:w-1/2"
          >
            Structures <br />
            that stay<span className="text-jelly-rust">.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-charcoal/60 leading-relaxed font-light lg:w-1/3 pb-4"
          >
            Explore the commercial and residential landmarks built using the structural integrity of Marutii Rocks materials.
          </motion.p>
        </div>
      </section>

      <section className="w-full px-12 md:px-24 py-24">
        <div className="space-y-32">
          {projects.map((project, idx) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col lg:flex-row gap-12 items-center group"
            >
              <div className="w-full lg:w-2/3 h-[60vh] bg-stone/10 overflow-hidden rounded-3xl relative">
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="absolute inset-0 w-full h-full object-cover filter grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
              </div>
              
              <div className="w-full lg:w-1/3 lg:pl-12">
                <div className="text-[10px] tracking-[0.2em] font-bold text-jelly-rust uppercase mb-6">
                  {project.location}
                </div>
                <h2 className="font-display text-6xl text-charcoal mb-8">
                  {project.name}
                </h2>
                <div className="border-t border-charcoal/10 pt-8 mb-8">
                  <div className="text-xs text-charcoal/40 font-bold tracking-widest uppercase mb-2">
                    MATERIALS SUPPLIED
                  </div>
                  <div className="text-lg font-bold text-charcoal">
                    {project.material}
                  </div>
                </div>
                <div className="text-xs tracking-[0.2em] font-bold uppercase text-charcoal/40 group-hover:text-jelly-rust flex items-center gap-2 cursor-pointer transition-colors">
                  VIEW CASE STUDY <span>↗</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
}
