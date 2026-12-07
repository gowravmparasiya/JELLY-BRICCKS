import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';
import Magnetic from '../components/Magnetic';
import ManufacturingJourney from '../components/ManufacturingJourney';
import CrusherJourney from '../components/CrusherJourney';
import PlantSimulator from '../components/PlantSimulator';
import TaglineBanner from '../components/TaglineBanner';

const STAGES = [
  { step: '01', name: 'Batching Plant', desc: 'Raw 6 mm aggregates, stone dust, and cement are loaded by JCB into multi-compartment weigh-bins for accurate batch measurement.' },
  { step: '02', name: 'Conveyor Transfer', desc: 'Measured raw materials travel smoothly up an inclined belt conveyor directly into the mixer charging chute.' },
  { step: '03', name: 'Planetary Concrete Mixer', desc: 'Aggregates, stone dust, cement, and controlled water blend uniformly inside our planetary mixer.' },
  { step: '04', name: 'Main Machine Hydraulic Press', desc: 'Hydraulic Punch Ram compacts dense, uniform 4", 6", and 8" solid cement blocks inside precision steel molds.' },
  { step: '05', name: 'Forklift Transport to Curing', desc: 'Freshly formed green block pallets are picked up by forklift and transported smoothly to the water curing zone.' },
  { step: '06', name: 'Water Curing Yard', desc: 'Blocks undergo open water curing — generally 15 days and extended up to 21 days depending on site conditions.' },
  { step: '07', name: 'Final Dispatch Stacking', desc: 'Cured blocks are shifted to the dispatch side by forklift and arranged into tight, neat dispatch-ready cube bundles.' },
  { step: '08', name: 'Truck Loading', desc: 'Forklifts load strapped cured cube bundles onto delivery vehicles at the dispatch bay ready for highway transit.' },
  { step: '09', name: 'Site Arrival & Unloading', desc: 'Delivery trucks reach the project plot and unload cured block bundles cleanly onto ground skids near the build zone.' },
  { step: '10', name: 'On-Site Stacking', desc: 'Blocks are stacked neatly beside and behind the building under construction for organized mason access and edge protection.' },
];

const CRUSHER_STEPS = [
  {
    step: '01',
    stage: 'Extraction and Hauling',
    machine: 'Magadi Quarry Face · Excavator & Dumpers',
    output: 'Blasted Quarry Rock',
    img: '/assets/quarry-mines-overview.jpg',
    pos: 'object-center',
    desc: 'Excavators and dumpers haul blasted rock from our Magadi quarry face directly to the crushing plant intake.',
  },
  {
    step: '02',
    stage: 'Feeding',
    machine: 'Hopper + Vibrating Grizzly Feeder',
    output: 'Metered Rock Infeed',
    img: '/assets/granite-quarry.jpg',
    pos: 'object-[center_68%]',
    desc: 'A hopper and vibrating feeder meter raw stones into the primary crusher at a steady rate.',
  },
  {
    step: '03',
    stage: 'Primary Crushing',
    machine: 'Heavy-Duty Jaw Crusher',
    output: 'Coarse Primary Aggregate',
    img: '/assets/primary-crusher-plant.jpg',
    pos: 'object-center',
    desc: 'A jaw or gyratory crusher compresses large boulders into smaller fragments.',
  },
  {
    step: '04',
    stage: 'Secondary Crushing',
    machine: 'Cone Crusher / Horizontal Impactor',
    output: '40mm · 20mm · 12mm · 6mm',
    img: '/assets/crusher-conveyor-plant.jpg',
    pos: 'object-[center_42%]',
    desc: 'Cone crushers or horizontal shaft impactors reduce stone size further and improve grain shape.',
  },
  {
    step: '05',
    stage: 'Screening and Recirculation',
    machine: 'Multi-Deck Vibratory Screen + Return Belt',
    output: 'Graded Fractions · Closed Loop',
    img: '/assets/crusher-screening-plant.jpg',
    pos: 'object-center',
    desc: 'Vibrating screens sort stones by mesh size and loop oversized pieces back to the crushers.',
  },
  {
    step: '06',
    stage: 'Tertiary Crushing (Optional)',
    machine: 'Vertical Shaft Impactor (VSI)',
    output: 'M-Sand & P-Sand',
    img: '/assets/sand-crusher.jpg',
    pos: 'object-center',
    desc: 'Vertical shaft impactors (VSI) shape fine aggregates or produce manufactured sand (M-Sand).',
  },
  {
    step: '07',
    stage: 'Washing and Stockpiling',
    machine: 'Hydro Wash + Radial Conveyors',
    output: 'Sorted Final Stockpiles',
    img: '/assets/crusher-conveyor-plant.jpg',
    pos: 'object-center',
    desc: 'Belt conveyors move graded aggregates and M-Sand into final segregated stockpile bays.',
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
    a: 'We are cement block manufacturers in Nelamangala & Bangalore producing automatic hydraulic-pressed solid concrete blocks (4", 6", and 8") and supplying lightweight AAC blocks (weightless partition blocks), Magadi-quarried blue metal / jelly stone aggregates (6mm, 12mm, 20mm, 40mm), quarry stone dust, M-Sand, P-Sand plastering sand, and C-Sand.',
  },
  {
    q: 'How are your solid cement blocks manufactured?',
    a: 'Each block is formed direct from factory using automatic hydraulic-press technology combining selected 6 mm aggregates, stone dust, cement, and water — handled mechanically by forklifts and block grabbers.',
  },
  {
    q: 'What block sizes are available?',
    a: 'Nominal 16 × 8 inch face (400 × 200 mm) in 4-inch (400 × 200 × 100 mm, SCB-04), 6-inch (400 × 200 × 150 mm, SCB-06), and 8-inch (400 × 200 × 200 mm, SCB-08) solid concrete thicknesses (~6 N/mm² approx.), plus lightweight AAC blocks in 600 × 200 × 100 / 150 / 200 mm profiles for partition walls. Actual tolerances vary within standard allowances.',
  },
  {
    q: 'How long are the blocks water-cured?',
    a: 'Blocks undergo open water curing — generally 15 days and up to 21 days depending on batch schedules and ambient site conditions.',
  },
  {
    q: 'How do I check 6 inch cement block price, 4 inch cement block price, AAC block price, or M-Sand price in Bangalore?',
    a: 'Rather than listing fixed public rates online, we issue project-specific factory-direct quotations based on your ordered tonnage, tractor load or bulk wholesale volume, and delivery corridor across Nelamangala, Dasanapura, Makali, Tumkur Road, Madavara, Dabaspet, Peenya, Hesaraghatta, Yeshwanthpur, Magadi, and Bengaluru / Bangalore.',
  },
  {
    q: 'Can I order cement blocks wholesale by tractor load or estimate quantities online?',
    a: 'Yes — JELLY ESTIMATE lets you calculate preliminary 4", 6" & 8" block counts and M-Sand/aggregate tonnage, and transfer them straight into a factory-direct wholesale or tractor load quotation request.',
  },
];

export default function Manufacturing() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24 font-body overflow-x-clip">
      <SeoHead
        title="Quarry Crushing, Cement Block Manufacturers & Open Water Curing in Nelamangala, Bengaluru & Bangalore | Jelly Briicks"
        description="Explore our continuous Magadi quarry-to-Nelamangala crusher circuit and 10-stage automated hydraulic-press block plant with 15–21 day open water curing. Supplying solid concrete blocks wholesale, tractor loads, AAC blocks, blue metal & M-Sand across Nelamangala, Tumkur Road, Peenya, Dasanapura & Bangalore."
        keywords={[
          'cement block manufacturers Bangalore',
          'cement blocks direct from factory Nelamangala',
          'Magadi granite quarry aggregates Bengaluru',
          'blue metal jelly stone crushing plant Nelamangala',
          'hydraulic solid concrete blocks open water curing',
          'cement blocks tractor load Peenya Tumkur Road',
          'M-Sand VSI crushing Nelamangala Bangalore',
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
            From raw granite extraction at our Magadi quarry and multi-stage stone crushing to hydraulic-press solid block compaction and 15–21 day open water curing in Nelamangala, Bengaluru.
          </p>
        </div>
      </section>

      {/* 01 · Continuous Connected 3D Crusher & Quarry Scroll Journey */}
      <CrusherJourney />

      {/* Uniform Line-by-Line Crusher & Quarry Process (Real Plant Photography) */}
      <section className="px-6 md:px-20 py-20 border-b border-white/[0.06] bg-[#050505]">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-[10px] tracking-[0.28em] text-jelly-rust font-bold uppercase mb-3">
            01B — STEP-BY-STEP QUARRY &amp; CRUSHER PLANT LINE
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-white mb-10">
            Seven-Stage Crushing &amp; Screening Flow<span className="text-jelly-rust">.</span>
          </h2>

          <div className="space-y-4">
            {CRUSHER_STEPS.map((item) => (
              <div
                key={item.step}
                className="glass rounded-2xl border border-white/[0.08] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
              >
                <div className="lg:col-span-3 aspect-[16/10] lg:aspect-auto lg:h-36 overflow-hidden bg-black/60 border-b lg:border-b-0 lg:border-r border-white/[0.06]">
                  <img
                    src={item.img}
                    alt={`${item.stage} — ${item.machine}`}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${item.pos} opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-700`}
                  />
                </div>
                <div className="lg:col-span-3 p-5 lg:px-7">
                  <span className="text-[10px] tracking-[0.25em] font-bold text-jelly-rust uppercase block mb-1">
                    STAGE {item.step}
                  </span>
                  <h3 className="font-display text-2xl text-white leading-snug">{item.stage}</h3>
                  <div className="text-[11px] text-white/45 font-light mt-1">{item.machine}</div>
                </div>
                <div className="lg:col-span-4 px-5 pb-5 lg:py-5 lg:px-6">
                  <p className="text-xs sm:text-sm text-white/65 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="lg:col-span-2 px-5 pb-5 lg:py-5 lg:px-6 lg:text-right">
                  <span className="inline-block text-[10px] tracking-[0.16em] font-bold uppercase px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/75">
                    {item.output}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 · Interactive Scroll-Driven 3D Block Production Lifecycle */}
      <ManufacturingJourney />

      {/* 10-Stage Plant-to-Site Block Workflow */}
      <section className="px-6 md:px-20 py-20 border-b border-white/[0.06]">
        <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-4">
          02 — TEN-STAGE BLOCK PLANT TO SITE WORKFLOW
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
                className="px-8 py-4 border border-white/20 text-white/80 text-[11px] font-bold tracking-[0.18em] uppercase hover:border-jelly-rust hover:text-jelly-rust transition-colors rounded-xl inline-block"
              >
                Request Latest Quotation / Bulk Order Price →
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* Tailored Manufacturing Tagline Banner */}
      <TaglineBanner
        tagline="From Magadi quarry rock to hydraulic presses and 15–21 day open water curing."
        brandMark="JELLY BRIICKS"
        brandSub="PRECISION IN EVERY STAGE."
      />
    </div>
  );
}
