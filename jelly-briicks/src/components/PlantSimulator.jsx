import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const LINES = {
  crusher: {
    id: 'crusher',
    label: 'Crusher & Quarry Line',
    subtitle: '7-Stage Stone Crushing, Screening & VSI Sand Circuit',
    outputs: ['M-Sand (Zone II)', '6mm Baby Jelly', '12mm Aggregate', '20mm Aggregate', '40mm Ballast', 'P-Sand / C-Sand'],
    stages: [
      {
        step: '01',
        name: 'Extraction & Hauling',
        machine: 'Excavator + Quarry Dumper Fleet',
        status: 'ACTIVE BENCH HAUL',
        desc: 'Excavators and dumpers haul blasted rock from the quarry face to the crushing plant.',
        telemetry: [
          { label: 'Feed Type', value: 'Blasted Quarry Boulders' },
          { label: 'Overburden Filter', value: 'Clay & Soil Stripped' },
          { label: 'Transfer Mode', value: 'Dumper Tipper Haulage' },
        ],
        img: '/assets/quarry-mines-overview.jpg',
      },
      {
        step: '02',
        name: 'Feeding',
        machine: 'Rock Hopper + Vibrating Grizzly Feeder',
        status: 'METERED INFEED',
        desc: 'A hopper and vibrating feeder meter raw stones into the primary crusher at a steady rate.',
        telemetry: [
          { label: 'Hopper Flow', value: 'Controlled Uniform Rate' },
          { label: 'Grizzly Deck', value: 'Scalps Loose Quarry Fines' },
          { label: 'Choke Protection', value: 'Steady Belt Loading' },
        ],
        img: '/assets/granite-quarry.jpg',
      },
      {
        step: '03',
        name: 'Primary Crushing',
        machine: 'Heavy-Duty Primary Jaw Crusher',
        status: 'COMPRESSION FRACTURE',
        desc: 'A jaw or gyratory crusher compresses large boulders into smaller fragments.',
        telemetry: [
          { label: 'Action', value: 'High-Torque Jaw Compression' },
          { label: 'Output Flow', value: 'Coarse Surge Stock' },
          { label: 'Discharge', value: 'Inclined Transfer Conveyor' },
        ],
        img: '/assets/primary-crusher-plant.jpg',
      },
      {
        step: '04',
        name: 'Secondary Crushing',
        machine: 'Choke-Fed Cone Crusher / Impactor',
        status: 'CUBICAL REDUCTION',
        desc: 'Cone crushers or horizontal shaft impactors reduce stone size further and improve grain shape.',
        telemetry: [
          { label: 'Chamber Load', value: 'Stone-on-Stone Choke Fed' },
          { label: 'Grain Shape', value: 'Reduced Flaky Slivers' },
          { label: 'Target Fractions', value: '40mm / 20mm / 12mm / 6mm' },
        ],
        img: '/assets/crusher-conveyor-plant.jpg',
      },
      {
        step: '05',
        name: 'Screening & Recirculation',
        machine: 'Multi-Deck Vibratory Screen + Return Belt',
        status: 'CLOSED-LOOP GRADING',
        desc: 'Vibrating screens sort stones by mesh size and loop oversized pieces back to the crushers.',
        telemetry: [
          { label: 'Screening Method', value: 'Multi-Deck Mesh Separation' },
          { label: 'Recirculation', value: 'Oversize Returned Automatically' },
          { label: 'Bays Fed', value: 'Segregated Aggregate Chutes' },
        ],
        img: '/assets/crusher-screening-plant.jpg',
      },
      {
        step: '06',
        name: 'Tertiary Crushing (Optional)',
        machine: 'Vertical Shaft Impactor (VSI)',
        status: 'HIGH-SPEED VSI SHAPING',
        desc: 'Vertical shaft impactors (VSI) shape fine aggregates or produce manufactured sand (M-sand).',
        telemetry: [
          { label: 'Rotor Action', value: 'Rock-on-Rock Impact' },
          { label: 'Primary Output', value: 'Cubical M-Sand & 6mm' },
          { label: 'Workability', value: 'Smooth Concrete Finishing' },
        ],
        img: '/assets/sand-crusher.jpg',
      },
      {
        step: '07',
        name: 'Washing & Stockpiling',
        machine: 'Hydro-Washing Unit + Radial Conveyors',
        status: 'STOCKPILE READY',
        desc: 'Belt conveyors move graded aggregates and M-Sand into final stockpiles.',
        telemetry: [
          { label: 'Fines Control', value: 'Clean Silt Reduction' },
          { label: 'Storage', value: 'Paved Segregated Bays' },
          { label: 'Dispatch', value: 'Weighbridge Tipper Loading' },
        ],
        img: '/assets/aggregates.png',
      },
    ],
  },
  blocks: {
    id: 'blocks',
    label: 'Block Manufacturing Line',
    subtitle: 'Interactive Batching → Hydraulic Press → Water Curing → Site Dispatch',
    outputs: ['6" Solid Cement Block (~6 N/mm²)', '4" Solid Cement Block (~6 N/mm²)', '8" Solid Cement Block (~6 N/mm²)'],
    stages: [
      {
        step: '01',
        name: 'Batching & Conveyor',
        machine: 'JCB Weigh-Bins + Inclined Belt',
        status: 'MIX PROPORTIONING',
        desc: 'Graded 6mm aggregates, stone dust, and fine sand are weighed cleanly and carried up the inclined conveyor.',
        telemetry: [
          { label: 'Raw Mix', value: '6mm Aggregate · Stone Dust · Cement' },
          { label: 'Weighing', value: 'Controlled Batch Proportions' },
          { label: 'Feed Path', value: 'Hopper → Belt Conveyor' },
        ],
        img: '/assets/agg-6mm.jpg',
      },
      {
        step: '02',
        name: 'Planetary Mixing',
        machine: 'High-Torque Planetary Mixer',
        status: 'UNIFORM HYDRATION',
        desc: 'Aggregates, stone dust, cement, and measured water blend evenly into consistent semi-dry concrete charge.',
        telemetry: [
          { label: 'Mixing Action', value: 'Multi-Blade Planetary Sweep' },
          { label: 'Moisture', value: 'Controlled Water Dosing' },
          { label: 'Consistency', value: 'Zero Dry Cement Pockets' },
        ],
        img: '/assets/6-inch-solid-blocks.jpg',
      },
      {
        step: '03',
        name: 'Hydraulic Press Compaction',
        machine: 'Hydraulic Punch Ram · Automated Press',
        status: 'HIGH-PRESSURE COMPACTION',
        desc: 'Mixed charge fills steel molds where hydraulic punch rams and synchronized vibration compact crisp solid blocks.',
        telemetry: [
          { label: 'Nominal Face', value: '400 × 200 mm (4" / 6" / 8")' },
          { label: 'Compaction', value: 'Hydraulic Punch + Vibration' },
          { label: 'Target Strength', value: '~6 N/mm² Approx. (Cured)' },
        ],
        img: '/assets/6-inch-solid-main.png',
      },
      {
        step: '04',
        name: 'Forklift Transport',
        machine: 'Forklift + Steel Pallets',
        status: 'MECHANICAL HANDLING',
        desc: 'Freshly ejected green block pallets move smoothly by forklift to curing lanes without manual corner chipping.',
        telemetry: [
          { label: 'Handling', value: 'Mechanical Forklift Carriage' },
          { label: 'Edge Safety', value: 'Zero Manual Green Lifting' },
          { label: 'Destination', value: 'Open Curing Yard Bays' },
        ],
        img: '/assets/journal-forklift-loading.jpg',
      },
      {
        step: '05',
        name: 'Natural Water Curing',
        machine: 'Open Curing Yard · Sprinkler Grid',
        status: '15–21 DAYS CURING',
        desc: 'Stacks undergo normal open water curing — generally 15 days and up to 21 days depending on conditions.',
        telemetry: [
          { label: 'Duration', value: '15–21 Days Open Water Curing' },
          { label: 'Method', value: 'Regular Yard Water Sprinkling' },
          { label: 'Strength Gain', value: 'Full Hydration Maturity' },
        ],
        img: '/assets/stack-4inch-solid-blocks.jpg',
      },
      {
        step: '06',
        name: 'Dispatch & Site Delivery',
        machine: 'Interlocking Cube Bundles + Tractor / Truck',
        status: 'SITE STACKING READY',
        desc: 'Cured blocks are stacked in tight cube bundles, loaded onto delivery trucks, and unloaded neatly at your construction site.',
        telemetry: [
          { label: 'Coverage', value: 'Nelamangala & Bengaluru Sites' },
          { label: 'Site Unload', value: 'Stacked Beside / Behind Build' },
          { label: 'Quality Mark', value: 'JELLY BRIICKS Yard Checked' },
        ],
        img: '/assets/journal-delivery-truck.jpg',
      },
    ],
  },
};

export default function PlantSimulator({ embedded = false }) {
  const [lineKey, setLineKey] = useState('crusher');
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedOutput, setSelectedOutput] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMs, setSpeedMs] = useState(2600);

  const activeLine = LINES[lineKey];
  const stages = activeLine.stages;
  const activeStage = stages[stepIdx] || stages[0];
  const currentOutput = activeLine.outputs[selectedOutput] || activeLine.outputs[0];

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % stages.length);
    }, speedMs);
    return () => clearInterval(timer);
  }, [isPlaying, speedMs, stages.length]);

  const handleSelectLine = (nextKey) => {
    setLineKey(nextKey);
    setStepIdx(0);
    setSelectedOutput(0);
  };

  const progressPct = ((stepIdx + 1) / stages.length) * 100;

  return (
    <section
      id="plant-simulator"
      className={`${
        embedded ? 'px-6 md:px-20 py-20 border-b border-white/[0.06]' : 'px-6 md:px-20 py-14'
      } bg-[#060606] text-white`}
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Header & Line Switcher */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-3">
              INTERACTIVE PLANT PROCESS SIMULATOR
            </div>
            <h2 className="font-display text-3xl md:text-5xl text-white">
              Operate Both Production Lines Live<span className="text-jelly-rust">.</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/60 font-light mt-2 max-w-2xl leading-relaxed">
              Switch between the 7-stage Quarry Crusher Line and Block Manufacturing Line, choose your target output grade, and step or play through each machine station interactively.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {Object.values(LINES).map((line) => {
              const active = lineKey === line.id;
              return (
                <button
                  key={line.id}
                  type="button"
                  onClick={() => handleSelectLine(line.id)}
                  className={`px-5 py-3 rounded-xl text-[10px] tracking-[0.2em] font-bold uppercase border transition-all cursor-pointer ${
                    active
                      ? 'bg-jelly-rust text-white border-jelly-rust shadow-lg'
                      : 'bg-white/[0.03] text-white/65 border-white/10 hover:border-jelly-rust/50 hover:text-white'
                  }`}
                >
                  {line.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Simulator Shell */}
        <div className="glass rounded-2xl border border-white/10 overflow-hidden bg-[#0a0a0a]">
          {/* Top Control Bar */}
          <div className="px-5 sm:px-8 py-4 border-b border-white/[0.08] bg-black/50 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="px-4 py-2 rounded-lg bg-jelly-rust text-white text-[10px] tracking-[0.18em] font-bold uppercase hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                {isPlaying ? 'PAUSE SIMULATION' : 'PLAY SIMULATION'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((prev) => (prev - 1 + stages.length) % stages.length);
                }}
                className="px-3.5 py-2 rounded-lg border border-white/15 text-[10px] tracking-[0.16em] font-bold uppercase text-white/75 hover:border-jelly-rust hover:text-jelly-rust transition-colors cursor-pointer"
              >
                ← PREV
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((prev) => (prev + 1) % stages.length);
                }}
                className="px-3.5 py-2 rounded-lg border border-white/15 text-[10px] tracking-[0.16em] font-bold uppercase text-white/75 hover:border-jelly-rust hover:text-jelly-rust transition-colors cursor-pointer"
              >
                NEXT →
              </button>
              <button
                type="button"
                onClick={() => setStepIdx(0)}
                className="px-3.5 py-2 rounded-lg border border-white/10 text-[10px] tracking-[0.16em] font-bold uppercase text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                RESET
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[9px] tracking-[0.2em] uppercase text-white/45 font-bold">CYCLE PACE:</span>
              {[
                { label: '1x', val: 2600 },
                { label: '2x', val: 1400 },
              ].map((sp) => (
                <button
                  key={sp.label}
                  type="button"
                  onClick={() => setSpeedMs(sp.val)}
                  className={`px-3 py-1.5 rounded text-[10px] font-bold tracking-widest border cursor-pointer transition-colors ${
                    speedMs === sp.val
                      ? 'border-jelly-rust text-jelly-rust bg-jelly-rust/10'
                      : 'border-white/10 text-white/50 hover:text-white'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Target Output Selector Strip */}
          <div className="px-5 sm:px-8 py-3.5 border-b border-white/[0.06] bg-white/[0.015] flex flex-wrap items-center gap-2.5">
            <span className="text-[9px] tracking-[0.22em] font-bold uppercase text-white/45 mr-2">
              TARGET MATERIAL OUTPUT:
            </span>
            {activeLine.outputs.map((out, i) => (
              <button
                key={out}
                type="button"
                onClick={() => setSelectedOutput(i)}
                className={`px-3 py-1.5 rounded-full text-[10px] tracking-[0.12em] font-semibold transition-all cursor-pointer border ${
                  selectedOutput === i
                    ? 'bg-jelly-rust/20 border-jelly-rust text-white'
                    : 'bg-black/40 border-white/10 text-white/55 hover:text-white'
                }`}
              >
                {out}
              </button>
            ))}
          </div>

          {/* Interactive Node Flow Schematic */}
          <div className="px-5 sm:px-8 pt-6 pb-4">
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] font-bold uppercase text-white/50 mb-3">
              <span>{activeLine.subtitle}</span>
              <span className="text-jelly-rust">
                STATION {activeStage.step} / 0{stages.length}
              </span>
            </div>

            {/* Linear Progress Bar */}
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-5">
              <motion.div
                className="h-full bg-jelly-rust"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>

            {/* Clickable Pipeline Nodes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-6">
              {stages.map((st, idx) => {
                const isCurrent = idx === stepIdx;
                const isDone = idx < stepIdx;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIdx(idx);
                    }}
                    className={`relative p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-jelly-rust/15 border-jelly-rust shadow-[0_0_24px_rgba(200,122,93,0.18)]'
                        : isDone
                        ? 'bg-white/[0.04] border-white/20 text-white/85'
                        : 'bg-black/40 border-white/[0.08] text-white/50 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-[9px] tracking-[0.2em] font-bold uppercase ${
                          isCurrent ? 'text-jelly-rust' : isDone ? 'text-white/75' : 'text-white/40'
                        }`}
                      >
                        STN {st.step}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isCurrent
                            ? 'bg-jelly-rust animate-pulse'
                            : isDone
                            ? 'bg-emerald-400/80'
                            : 'bg-white/20'
                        }`}
                      />
                    </div>
                    <div className="text-xs font-semibold leading-snug text-white">{st.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Stage Visual Feedback & Metrics Panel */}
          <div className="px-5 sm:px-8 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Visual Feed Frame */}
            <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-white/10 min-h-[260px] sm:min-h-[320px] bg-black">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${lineKey}-${activeStage.step}`}
                  src={activeStage.img}
                  alt={activeStage.name}
                  initial={{ opacity: 0.3, scale: 1.03 }}
                  animate={{ opacity: 0.9, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full object-cover absolute inset-0"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded bg-black/80 border border-white/15 text-[9px] tracking-[0.22em] font-bold uppercase text-jelly-rust">
                  {activeStage.status}
                </span>
                <span className="px-3 py-1 rounded bg-black/80 border border-white/15 text-[9px] tracking-[0.16em] font-bold uppercase text-white/80">
                  {isPlaying ? 'RUNNING' : 'PAUSED'} · {currentOutput}
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <div className="text-[10px] tracking-[0.2em] uppercase text-white/60 font-bold mb-1">
                  {activeStage.machine}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-white">
                  {activeStage.step}. {activeStage.name}
                </h3>
              </div>
            </div>

            {/* Telemetry & Action Card */}
            <div className="lg:col-span-6 glass rounded-xl p-6 sm:p-8 border border-white/[0.08] flex flex-col justify-between bg-white/[0.02]">
              <div>
                <div className="text-[10px] tracking-[0.25em] font-bold uppercase text-jelly-rust mb-3">
                  ACTIVE STATION BRIEFING · TARGET: {currentOutput}
                </div>
                <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed mb-6">
                  {activeStage.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {activeStage.telemetry.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg bg-black/50 border border-white/[0.07] p-3.5"
                    >
                      <div className="text-[9px] tracking-[0.18em] uppercase text-white/45 font-bold mb-1">
                        {m.label}
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-white">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[10px] tracking-[0.18em] uppercase text-white/50">
                  Dispatch from Nelamangala · Bengaluru Sites
                </span>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/estimator"
                    className="px-4 py-2 rounded-lg border border-white/20 text-[10px] tracking-[0.18em] font-bold uppercase text-white/80 hover:border-jelly-rust hover:text-jelly-rust transition-colors"
                  >
                    Estimate Qty
                  </Link>
                  <Link
                    to="/contact"
                    className="px-4 py-2 rounded-lg bg-jelly-rust text-white text-[10px] tracking-[0.18em] font-bold uppercase hover:bg-white hover:text-black transition-colors"
                  >
                    Request Quote →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
