import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const articlesDatabase = {
  1: {
    title: "The Shift to Manufactured Sand in Modern Construction",
    category: "INDUSTRY INSIGHTS",
    date: "OCT 12",
    image: "/src/assets/sand-1.jpg",
    excerpt: "As river sand extraction becomes heavily regulated, manufactured sand (M-Sand) emerges as the sustainable, high-strength alternative.",
    content: `
      <p>For decades, river sand has been the undisputed champion of construction aggregates. However, rampant ecological depletion and strict governmental regulations have forced the industry to look for sustainable alternatives. Enter Manufactured Sand (M-Sand) and Crushed Sand (C-Sand).</p>
      <br/>
      <p>M-Sand is produced by crushing hard granite stone into fine, cubical particles. Unlike river sand, which relies on natural weathering and often contains organic impurities and silt, M-Sand is engineered. The crushing and washing processes are meticulously controlled to ensure a consistent modulus of fineness, completely free from deleterious materials.</p>
      <br/>
      <h3 class="text-2xl font-display text-charcoal my-6">Why M-Sand Outperforms</h3>
      <p>The primary advantage of M-Sand lies in its cubical shape and grounded edges. These properties provide excellent interlocking in concrete mixtures, significantly enhancing the compressive strength of the final structure. Furthermore, the absence of silt means that the water-to-cement ratio can be optimized, leading to fewer shrinkage cracks and better durability over time.</p>
      <br/>
      <p>At Marutii Rocks, our washing plants utilize state-of-the-art hydro-cyclone technology to ensure that the micro-fines in our M-Sand and P-Sand (Plastering Sand) are perfectly balanced. This isn't just a replacement for river sand; it is a structural upgrade.</p>
    `
  },
  2: {
    title: "Understanding Compressive Strength in Solid Cement Bricks",
    category: "TECHNICAL SERIES",
    date: "SEP 28",
    image: "/src/assets/6-inch-bg.png",
    excerpt: "A deep dive into load-bearing capacities and why our strict curing processes yield superior structural integrity.",
    content: `
      <p>The integrity of a masonry wall is fundamentally tied to the compressive strength of its individual units. While traditional red clay bricks hover around 3.5 N/mm², premium solid cement bricks consistently deliver strengths upwards of 10 N/mm².</p>
      <br/>
      <h3 class="text-2xl font-display text-charcoal my-6">The Science of Curing</h3>
      <p>Compressive strength isn't just about the mix ratio of cement, aggregate, and water—it is heavily dependent on the curing process. Hydration is an exothermic reaction. If a brick is allowed to dry out too quickly, the hydration process halts prematurely, leaving unreacted cement and a weak internal matrix.</p>
      <br/>
      <p>Marutii Rocks employs a controlled mist-curing environment for all solid cement blocks. By maintaining 90%+ ambient humidity for the crucial first 72 hours, we ensure maximum cement hydration. The result is a highly dense, low-porosity block that resists water absorption (under 10%) and can effortlessly support load-bearing structural requirements.</p>
      <br/>
      <p>For architects and structural engineers, this means thinner walls can support higher vertical loads, increasing the usable carpet area of the building without compromising safety.</p>
    `
  },
  3: {
    title: "AAC Blocks: Thermal Insulation in High-Rise Architecture",
    category: "CASE STUDY",
    date: "SEP 15",
    image: "/src/assets/8-inch-bg.png",
    excerpt: "How aerated concrete drastically reduces HVAC loads in modern commercial towers.",
    content: `
      <p>Autoclaved Aerated Concrete (AAC) is rapidly becoming the material of choice for high-rise partition walls, and for good reason. Weighing only one-third as much as standard concrete masonry, AAC dramatically reduces the dead load on the structural framework, saving thousands of tons of steel and concrete in a typical skyscraper.</p>
      <br/>
      <h3 class="text-2xl font-display text-charcoal my-6">The Secret of the Bubbles</h3>
      <p>The defining characteristic of AAC is its porous structure. During manufacturing, aluminum powder reacts with calcium hydroxide to form microscopic hydrogen bubbles. When these bubbles are locked into place during the high-pressure autoclaving process, they form millions of tiny insulating air pockets.</p>
      <br/>
      <p>These air pockets give AAC a thermal conductivity (K-value) of just 0.16 W/mK. In tropical climates, this means heat struggles to penetrate the building envelope. Commercial towers utilizing AAC for perimeter walls have reported up to a 30% reduction in HVAC (air conditioning) operational costs.</p>
      <br/>
      <p>Beyond insulation, AAC offers unparalleled fire resistance—withstanding direct flames for up to 4 hours without structural failure. It is the definition of a smart, modern building material.</p>
    `
  },
  4: {
    title: "A Legacy of Crushing: The Marutii Rocks Story",
    category: "COMPANY NEWS",
    date: "AUG 30",
    image: "/src/assets/vintage_crusher.jpg",
    excerpt: "From a single stone crusher in 1990 to an automated material universe.",
    content: `
      <p>Every legacy has a foundation. Ours began in 1975 in Bhuj, Kutch, under the vision of Late Shri Dhanji Lal Parasiya. What started as a modest stone crushing operation has evolved across decades, locations, and generations into the highly automated material universe of Marutii Rocks today.</p>
      <br/>
      <h3 class="text-2xl font-display text-charcoal my-6">Decades of Adaptation</h3>
      <p>In 1986, the journey expanded to Vijayawada, venturing into sawmill operations. But the call of raw, structural material was strong. By 1990, the family established Shiv Shakthi Stone Crusher in Nelamangala, Bengaluru. This was a pivotal moment—laying the groundwork for a massive scaling of operations to meet the demands of a rapidly urbanizing India.</p>
      <br/>
      <p>Today, under the leadership of Manoj and Rohith Jayanthilal Parasiya, Marutii Rocks operates state-of-the-art aggregate crushing plants, fully automated brick molding units, and advanced sand washing facilities. We have transitioned from simply breaking stone to engineering structural integrity.</p>
      <br/>
      <p>The machinery has changed, the scale has exploded, but the fundamental respect for the material remains exactly as it was three generations ago.</p>
    `
  }
};

export default function Article() {
  const { id } = useParams();
  const article = articlesDatabase[id];

  if (!article) {
    return (
      <div className="pt-32 pb-24 px-6 text-center min-h-screen flex items-center justify-center font-display text-3xl">
        Article not found.
      </div>
    );
  }

  return (
    <div className="bg-warm-white text-charcoal min-h-screen font-body pt-20">
      
      {/* Hero Image */}
      <div className="w-full h-[50vh] md:h-[70vh] bg-stone/20 relative">
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-full object-cover filter brightness-75 mix-blend-multiply" 
        />
        <div className="absolute inset-0 flex flex-col justify-end p-12 md:p-24 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs tracking-[0.2em] font-bold text-jelly-rust uppercase bg-white px-3 py-1">
              {article.category}
            </span>
            <span className="text-xs tracking-[0.2em] font-bold text-white uppercase">
              {article.date}
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl text-white max-w-4xl leading-[1.1]">
            {article.title}
          </h1>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-[800px] mx-auto px-12 py-24">
        <Link to="/journal" className="text-xs tracking-[0.2em] font-bold text-charcoal/40 uppercase hover:text-jelly-rust transition-colors mb-16 inline-block">
          ← BACK TO JOURNAL
        </Link>
        
        <p className="text-2xl font-light text-charcoal/80 italic mb-16 leading-relaxed border-l-2 border-jelly-rust pl-6">
          {article.excerpt}
        </p>

        <div 
          className="prose prose-lg prose-stone max-w-none font-body text-charcoal/70 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </div>
    </div>
  );
}
