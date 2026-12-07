import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';

const applications = [
  {
    code: '01',
    title: 'Foundations & Plinths',
    materials: '20mm & 40mm Aggregates · M-Sand · 8" Solid Cement Blocks',
    desc: 'High-density structural mixes made for footings, retaining walls, and heavy ground-bearing slabs across residential and commercial plots.',
    img: '/assets/agg-20mm.jpg',
  },
  {
    code: '02',
    title: 'Structural & Boundary Walls',
    materials: '4", 6" & 8" Hydro-Pressed Solid Cement Blocks (~6 N/mm²)',
    desc: 'Hydro-pressed solid cement blocks naturally water-cured for 15–21 days, providing controlled nominal dimensions for neat joints across residential and compound walls.',
    img: '/assets/6-inch-solid-blocks.jpg',
  },
  {
    code: '03',
    title: 'Lightweight High-Rise & Framed Infill',
    materials: '4", 6" & 8" AAC Blocks · 6" Solid Cement Blocks',
    desc: 'Precision wire-cut AAC blocks for reduced structural dead-load and 6-inch solid cement blocks in actual residential construction across Bengaluru.',
    img: '/assets/house-solid-blocks.jpg',
  },
  {
    code: '04',
    title: 'Concrete Batching & Plastering',
    materials: 'M-Sand · P-Sand · C-Sand · 6mm & 12mm Aggregates',
    desc: 'Crushed stone aggregates and construction sands prepared to support concrete mix workability and wall plaster finishes per site grading specifications.',
    img: '/assets/sand-2.jpg',
  },
];

export default function Applications() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24 font-body">
      <SeoHead
        title="Structural Construction Applications in Nelamangala, Bengaluru | Jelly Briicks by Marutii Rocks"
        description="Explore structural walling, foundations, plastering, and partition applications using Jelly Briicks hydro-pressed solid cement blocks, AAC blocks, Magadi crushed granite aggregates, and M-Sand in Nelamangala, Bengaluru."
        keywords={[
          'solid cement block structural walling Nelamangala Bengaluru',
          'foundation aggregates 20mm 40mm Nelamangala Bengaluru',
          'AAC partition walling Nelamangala Bengaluru',
          'plastering P-Sand construction applications',
          'Marutii Rocks structural materials Nelamangala',
        ]}
        path="/applications"
        schema={{
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Applications', item: `${SITE_URL}/applications` },
          ],
        }}
      />

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-50 pointer-events-none" />
        <div className="relative max-w-3xl">
          <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-8">
            STRUCTURAL APPLICATIONS
          </div>
          <h1 className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6">
            <SplitText>From Ground</SplitText>
            <br />
            <span className="italic text-jelly-rust">
              <SplitText delay={0.15}>to Structure.</SplitText>
            </span>
          </h1>
          <p className="text-lg text-white/60 font-light leading-relaxed mb-8">
            Matching each material line to its structural job across foundations, walling envelopes, and concrete batching.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] font-bold uppercase text-white bg-jelly-rust px-6 py-3.5 rounded-xl hover:bg-white hover:text-black transition-colors"
          >
            VIEW ALL SITE PROJECTS <span>→</span>
          </Link>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="px-8 md:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {applications.map((app, idx) => (
            <motion.div
              key={app.code}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group glass glass-hover rounded-2xl overflow-hidden flex flex-col relative"
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <img
                  src={app.img}
                  alt={app.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-4 left-4 text-[10px] tracking-[0.25em] font-bold bg-black/70 border border-white/10 px-3 py-1 rounded text-jelly-rust">
                  {app.code}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] tracking-[0.2em] text-jelly-rust font-bold uppercase mb-3">
                    {app.materials}
                  </div>
                  <h2 className="font-display text-3xl text-white group-hover:text-jelly-rust transition-colors mb-4">{app.title}</h2>
                  <p className="text-sm text-white/60 font-light leading-relaxed mb-8">{app.desc}</p>
                </div>
                <div className="flex gap-6">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] font-bold uppercase text-white/70 hover:text-jelly-rust transition-colors border-b border-white/15 hover:border-jelly-rust pb-1"
                  >
                    VIEW MATERIALS <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                  <Link
                    to="/contact"
                    className="text-[10px] tracking-[0.2em] font-bold uppercase text-jelly-rust hover:text-white transition-colors border-b border-jelly-rust/40 hover:border-white pb-1"
                  >
                    REQUEST QUOTE ↗
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
