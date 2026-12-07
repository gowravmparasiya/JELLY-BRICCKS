import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';
import Magnetic from '../components/Magnetic';
import ManufacturingJourney from '../components/ManufacturingJourney';
import PlantSimulator from '../components/PlantSimulator';

const STAGES = [
  { step: '01', name: 'Batching Plant', desc: 'Raw 6 mm aggregates, stone dust, and cement are loaded by JCB into multi-compartment weigh-bins for accurate batch measurement.' },
  { step: '02', name: 'Conveyor Transfer', desc: 'Measured raw materials travel smoothly up an inclined belt conveyor directly into the mixer charging chute.' },
  { step: '03', name: 'Planetary Concrete Mixer', desc: 'Aggregates, stone dust, cement, and controlled water blend uniformly inside our planetary mixer.' },
  { step: '04', name: 'Main Machine Hydraulic Press', desc: 'Hydraulic Punch Ram compacts dense, uniform 4", 6", and 8" solid cement blocks inside precision steel molds.' },
  { step: '05', name: 'Forklift Transport to Curing', desc: 'Freshly formed green block pallets are picked up by forklift and transported smoothly to the water curing zone.' },
  { step: '06', name: 'Water Curing Yard', desc: 'Blocks undergo normal open water curing — generally 15 days and extended up to 21 days depending on site conditions.' },
  { step: '07', name: 'Final Dispatch Stacking', desc: 'Cured blocks are shifted to the dispatch side by forklift and arranged into tight, neat dispatch-ready cube bundles.' },
  { step: '08', name: 'Truck Loading', desc: 'Forklifts load strapped cured cube bundles onto delivery vehicles at the dispatch bay ready for highway transit.' },
  { step: '09', name: 'Site Arrival & Unloading', desc: 'Delivery trucks reach the project plot and unload cured block bundles cleanly onto ground skids near the build zone.' },
  { step: '10', name: 'On-Site Stacking', desc: 'Blocks are stacked neatly beside and behind the building under construction for organized mason access and edge protection.' },
];

const CRUSHER_STAGES = [
  {
    step: '01',
    name: 'Extraction and Hauling',
    tag: 'QUARRY FACE HAULAGE',
    img: '/assets/quarry-mines-overview.jpg',
    imgPos: 'object-center',
    desc: 'Excavators and dumpers haul blasted rock from the quarry face to the crushing plant.',
  },
  {
    step: '02',
    name: 'Feeding',
    tag: 'HOPPER & VIBRATING FEEDER',
    img: '/assets/granite-quarry.jpg',
    imgPos: 'object-[center_68%]',
    desc: 'A hopper and vibrating feeder meter raw stones into the primary crusher at a steady rate.',
  },
  {
    step: '03',
    name: 'Primary Crushing',
    tag: 'JAW / GYRATORY REDUCTION',
    img: '/assets/shiv-shakthi-crusher.jpg',
    imgPos: 'object-center',
    desc: 'A jaw or gyratory crusher compresses large boulders into smaller fragments.',
  },
  {
    step: '04',
    name: 'Secondary Crushing',
    tag: 'CONE & IMPACTOR CIRCUIT',
    img: '/assets/crusher-conveyor-plant.jpg',
    imgPos: 'object-[center_40%]',
    desc: 'Cone crushers or horizontal shaft impactors reduce stone size further and improve grain shape.',
  },
  {
    step: '05',
    name: 'Screening and Recirculation',
    tag: 'MESH SORTING & RETURN LOOP',
    img: '/assets/crusher-screening-plant.jpg',
    imgPos: 'object-center',
    desc: 'Vibrating screens sort stones by mesh size and loop oversized pieces back to the crushers.',
  },
  {
    step: '06',
    name: 'Tertiary Crushing (Optional)',
    tag: 'VERTICAL SHAFT IMPACTOR (VSI)',
    img: '/assets/sand-crusher.jpg',
    imgPos: 'object-center',
    desc: 'Vertical shaft impactors (VSI) shape fine aggregates or produce manufactured sand (M-sand).',
  },
  {
    step: '07',
    name: 'Washing and Stockpiling',
    tag: 'GRADED AGGREGATES & M-SAND BAYS',
    img: '/assets/aggregates.png',
    imgPos: 'object-center',
    desc: 'Belt conveyors move graded aggregates and M-Sand into final stockpiles.',
  },
];

const CRUSHER_GALLERY = [
  {
    src: '/assets/quarry-mines-overview.jpg',
    pos: 'object-center',
    badge: '01 · QUARRY MINES',
    title: 'Active Hard-Rock Quarry Bench & Haul Roads',
    caption: 'Benched rock extraction feeding clean unweathered stone to primary crushing hoppers.',
  },
  {
    src: '/assets/granite-quarry.jpg',
    pos: 'object-[center_68%]',
    badge: '02 · CONTROLLED BLASTING & LOADING',
    title: 'Excavator & Tipper Haulage at Quarry Face',
    caption: 'Controlled fragmented stone loaded directly from quarry benches into tipper trucks.',
  },
  {
    src: '/assets/crusher-conveyor-plant.jpg',
    pos: 'object-[center_42%]',
    badge: '03 · PRIMARY & SECONDARY CRUSHING',
    title: 'Radial Conveyor Crusher & Stockpile Cones',
    caption: 'Choke-fed cone crushing and VSI circuits building crisp aggregate and M-Sand stockpiles.',
  },
  {
    src: '/assets/crusher-screening-plant.jpg',
    pos: 'object-center',
    badge: '04 · VIBRATORY SCREENING & GRADING',
    title: 'Multi-Deck Vibratory Screening & Grading Bays',
    caption: 'Calibrated 6mm, 12mm, 20mm, 40mm aggregates alongside Zone II M-Sand and plastering P-Sand.',
  },
];

const COMPARISON_ROWS = [
  { param: 'Formation', platform: 'Platform moulding', hydraulic: 'Hydraulic moulding' },
  { param: 'Compaction', platform: 'Equipment dependent', hydraulic: 'Hydraulic compaction' },
  { param: 'Texture', platform: 'Process dependent', hydraulic: 'Controlled formation' },
  { param: 'Dimensions', platform: 'Mould dependent', hydraulic: 'Controlled mould dimensions' },
  { param: 'Handling', platform: 'Facility dependent', hydraulic: 'Mechanical handling' },
  { param: 'Curing', platform: 'Manufacturer dependent', hydraulic: '15–21-day water curing practice' },
];

const QUALITY_VERIFICATION = [
  { prop: 'Dimensions & Tolerances', evidence: 'Nominal commercial sizes with representative batch measurements' },
  { prop: 'Compressive Strength & Absorption', evidence: 'Laboratory test reports verified per applicable mix & batch' },
  { prop: 'Dry Density & Unit Weight', evidence: 'Size-specific batch sample measurements available on request' },
  { prop: 'Verification Documentation', evidence: 'Verification documents and batch test reports are available only on request' },
];

const FAQS = [
  {
    q: 'What products do you manufacture and supply?',
    a: 'We manufacture automatic hydraulic-pressed solid cement blocks (4", 6", and 8") and supply AAC blocks alongside construction aggregates including 6mm, 12mm, 20mm, 40mm stones, stone dust, M-Sand, P-Sand, and C-Sand.',
  },
  {
    q: 'How are your solid cement blocks manufactured?',
    a: 'Each block is formed using automatic hydraulic-press technology combining selected 6 mm aggregates, stone dust, cement, and water — handled mechanically by forklifts and block grabbers.',
  },
  {
    q: 'What block sizes are available?',
    a: 'Nominal 16 × 8 inch face (400 × 200 mm) in 4-inch (SCB-04), 6-inch (SCB-06), and 8-inch (SCB-08) thicknesses (~6 N/mm² approx.), plus lightweight AAC blocks in 600 × 200 mm profiles. Actual tolerances vary within standard allowances.',
  },
  {
    q: 'How long are the blocks water-cured?',
    a: 'Blocks undergo normal open water curing — generally 15 days and up to 21 days depending on batch schedules and ambient site conditions.',
  },
  {
    q: 'Can I estimate required block or aggregate quantities online?',
    a: 'Yes — JELLY ESTIMATE lets you calculate preliminary block, mortar joint, and aggregate quantities by wall, room, full house, or volume, and transfer those counts straight into a quote request.',
  },
  {
    q: 'Do you list public prices or deliver across Bengaluru?',
    a: 'We issue project-specific quotations with no fixed public storefront pricing. Dispatch is coordinated from Nelamangala exclusively across Bengaluru and surrounding sites subject to availability, site access, and transport confirmation.',
  },
];

export default function Manufacturing() {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeCrusherStep, setActiveCrusherStep] = useState(0);

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24 pb-24 font-body overflow-x-clip">
      <SeoHead
        title="Hydraulic Cement Block Manufacturing & Water Curing | Jelly Briicks Bengaluru"
        description="Explore the 10-stage automated plant-to-site workflow from batching plant, conveyor, planetary mixer, and hydraulic press to 15–21 day water curing, truck loading, site arrival & unloading, and on-site stacking at Jelly Briicks by Marutii Rocks."
        keywords={[
          'hydraulic cement block manufacturing Bengaluru',
          'automatic hydraulic press solid blocks',
          'normal open water curing 15-21 days',
          'solid cement block manufacturing Nelamangala',
          'hydro-pressed solid concrete blocks',
          'crushed granite aggregate grading',
          'Jelly Briicks manufacturing quality',
        ]}
        path="/manufacturing"
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Manufacturing & Quality', item: `${SITE_URL}/manufacturing` },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: FAQS.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
              },
            })),
          },
        ]}
      />

      {/* Hero */}
      <section className="px-6 md:px-20 py-24 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-50 pointer-events-none" />
        <div className="relative max-w-4xl">
          <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-8">
            MANUFACTURING &amp; QUALITY · WE BUILT THE BASE.
          </div>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-white leading-[1.05] mb-8">
            <SplitText>The process behind</SplitText>
            <br />
            <span className="italic text-jelly-rust">
              <SplitText delay={0.12}>every block.</SplitText>
            </span>
          </h1>
          <p className="text-lg text-white/65 font-light max-w-2xl leading-relaxed">
            Our solid cement blocks combine selected 6 mm aggregates, stone dust, cement, and water through controlled automatic hydraulic-press compaction, mechanical handling, and 15–21 day extended water curing.
          </p>
        </div>
      </section>

      {/* Interactive Scroll-Driven 3D Production Lifecycle */}
      <ManufacturingJourney />

      {/* 10-Stage Plant-to-Site Workflow */}
      <section className="px-6 md:px-20 py-20 border-b border-white/[0.06]">
        <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-4">
          01 — TEN-STAGE PLANT TO SITE WORKFLOW
        </div>
        <h2 className="font-display text-4xl md:text-5xl text-white mb-12">
          Quality begins with the process<span className="text-jelly-rust">.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STAGES.map((s) => (
            <div
              key={s.step}
              className="glass rounded-2xl p-7 border border-white/[0.06] flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] tracking-[0.25em] font-bold text-jelly-rust uppercase block mb-4">
                  STAGE {s.step}
                </span>
                <h3 className="font-display text-2xl text-white mb-3">{s.name}</h3>
                <p className="text-xs text-white/60 font-light leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Crusher & Quarry Production Process */}
      <section className="px-6 md:px-20 py-20 border-b border-white/[0.06] bg-[#050505]">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase">
              02 — SEVEN-STAGE CRUSHER &amp; AGGREGATE PRODUCTION PROCESS
            </div>
            <Link
              to="/simulator"
              className="text-[10px] tracking-[0.2em] font-bold uppercase text-white/70 hover:text-jelly-rust transition-colors border-b border-white/15 hover:border-jelly-rust pb-0.5"
            >
              Launch Full Plant Simulator ↗
            </Link>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <h2 className="font-display text-3xl md:text-5xl text-white">
              From Quarry Face to Calibrated Stockpiles<span className="text-jelly-rust">.</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/55 font-light max-w-xl leading-relaxed">
              Every block and concrete mix relies on our 7-stage crushing circuit: Extraction and Hauling → Feeding → Primary Crushing → Secondary Crushing → Screening and Recirculation → Tertiary Crushing (VSI) → Washing and Stockpiling (6mm, 12mm, 20mm, 40mm &amp; M-Sand / P-Sand).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
            {/* Step-by-Step Interactive 7 Stages */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-2.5">
              {CRUSHER_STAGES.map((stage, idx) => {
                const isActive = activeCrusherStep === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveCrusherStep(idx)}
                    className={`text-left glass rounded-xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'border-jelly-rust/60 bg-white/[0.05]'
                        : 'border-white/[0.06] hover:border-white/20 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <span className="text-[10px] tracking-[0.22em] font-bold uppercase text-jelly-rust">
                        STAGE {stage.step} · {stage.tag}
                      </span>
                      <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-jelly-rust' : 'bg-white/20'}`} />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl text-white mb-1">{stage.name}</h3>
                    <p className="text-xs text-white/60 font-light leading-relaxed">{stage.desc}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Crusher Stage Showcase */}
            <div className="lg:col-span-6 glass rounded-2xl overflow-hidden border border-white/[0.08] flex flex-col">
              <div className="relative aspect-[4/3] lg:flex-1 overflow-hidden bg-black/50 min-h-[320px]">
                <img
                  src={CRUSHER_STAGES[activeCrusherStep].img}
                  alt={CRUSHER_STAGES[activeCrusherStep].name}
                  className={`w-full h-full object-cover ${CRUSHER_STAGES[activeCrusherStep].imgPos} transition-all duration-500`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="text-[10px] tracking-[0.24em] font-bold uppercase text-jelly-rust mb-1">
                    STAGE {CRUSHER_STAGES[activeCrusherStep].step} / 07 · {CRUSHER_STAGES[activeCrusherStep].tag}
                  </div>
                  <div className="font-display text-2xl sm:text-3xl text-white">
                    {CRUSHER_STAGES[activeCrusherStep].name}
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-6 bg-black/40 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-[10px] tracking-[0.18em] font-bold uppercase text-white/65">
                <span>GRADED OUTPUT: 6MM · 12MM · 20MM · 40MM</span>
                <span className="text-jelly-rust">WASHED M-SAND · P-SAND · C-SAND</span>
              </div>
            </div>
          </div>

          {/* Quarry & Stone Crusher Plant Gallery */}
          <div>
            <div className="text-[10px] tracking-[0.28em] text-white/45 font-bold uppercase mb-6">
              QUARRY &amp; STONE CRUSHER PLANT GALLERY
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CRUSHER_GALLERY.map((item) => (
                <div
                  key={item.src}
                  className="glass rounded-2xl overflow-hidden border border-white/[0.08] flex flex-col group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black/50">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${item.pos} opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700`}
                    />
                    <span className="absolute top-3 left-3 text-[9px] tracking-[0.18em] font-bold uppercase px-2.5 py-1 rounded bg-black/80 border border-white/15 text-jelly-rust">
                      {item.badge}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <h3 className="font-display text-xl text-white mb-2 group-hover:text-jelly-rust transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/55 font-light leading-relaxed">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Interactive Plant Process Simulator */}
      <PlantSimulator embedded />

      {/* Neutral Manufacturing Comparison */}
      <section className="px-6 md:px-20 py-20 border-b border-white/[0.06]">
        <div className="max-w-5xl">
          <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-4">
            03 — PROCESS COMPARISON
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-white mb-4">
            Platform Moulding vs. Hydraulic Process
          </h2>
          <p className="text-sm text-white/55 font-light max-w-2xl mb-10 leading-relaxed">
            Block performance always depends on material composition, curing duration, and verified batch properties. Below are general process characteristics between conventional platform moulding and our hydraulic-press setup.
          </p>

          <div className="glass rounded-2xl overflow-hidden border border-white/[0.08]">
            <div className="grid grid-cols-3 bg-white/[0.04] px-6 py-4 text-[10px] tracking-[0.22em] font-bold uppercase text-white/60 border-b border-white/[0.08]">
              <span>Parameter</span>
              <span>Platform Moulding</span>
              <span className="text-jelly-rust">Our Hydraulic Process</span>
            </div>
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.param}
                className="grid grid-cols-3 px-6 py-4 text-xs sm:text-sm border-b border-white/[0.05] last:border-b-0 items-center"
              >
                <span className="font-semibold text-white">{row.param}</span>
                <span className="text-white/55 font-light">{row.platform}</span>
                <span className="text-white/90 font-medium">{row.hydraulic}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Verification Documentation */}
      <section className="px-6 md:px-20 py-20 border-b border-white/[0.06]">
        <div className="max-w-5xl">
          <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-4">
            04 — VERIFICATION &amp; DOCUMENTATION
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-white mb-10">
            Transparent Technical Records
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {QUALITY_VERIFICATION.map((item) => (
              <div key={item.prop} className="glass rounded-2xl p-7 border border-white/[0.06]">
                <h3 className="font-display text-xl text-white mb-2">{item.prop}</h3>
                <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
                  {item.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="px-6 md:px-20 py-20">
        <div className="max-w-4xl">
          <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-4">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-white mb-10">
            Common Site &amp; Supply Questions
          </h2>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className={`font-display text-xl md:text-2xl ${isOpen ? 'text-white' : 'text-white/75'}`}>
                      {faq.q}
                    </span>
                    <span className="text-xl text-jelly-rust shrink-0">{isOpen ? '−' : '+'}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm text-white/60 font-light leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-wrap gap-4">
            <Magnetic>
              <Link
                to="/estimator"
                className="px-8 py-4 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-colors rounded-xl inline-block"
              >
                Open JELLY ESTIMATE →
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/contact"
                className="px-8 py-4 border border-white/20 text-white/80 text-[11px] font-bold tracking-[0.2em] uppercase hover:border-jelly-rust hover:text-jelly-rust transition-colors rounded-xl inline-block"
              >
                Request Batch Specs
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
