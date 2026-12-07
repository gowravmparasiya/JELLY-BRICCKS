import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Manufacturing3DScene = lazy(() => import('./Manufacturing3DScene'));
const Crusher3DScene = lazy(() => import('./Crusher3DScene'));

const CRUSHER_OUTPUTS = [
  {
    id: '6mm',
    label: '6mm Aggregate',
    usesVsi: false,
    routeLabel: 'DIRECT AGGREGATE ROUTE · 6 STAGES (VSI BYPASSED)',
    screenTarget: '6mm Baby Jelly Mesh Chute',
    screenDesc:
      'Vibratory screen decks segregate calibrated 6mm baby jelly directly and bypass the Tertiary VSI crusher straight to washing & stockpiling.',
    washDesc:
      'Belt conveyors move clean, screened 6mm granite baby jelly straight into graded stockpile bays.',
    finalImg: '/assets/agg-6mm.jpg',
    stockpileValue: '6mm Baby Jelly Bay',
  },
  {
    id: '12mm',
    label: '12mm Aggregate',
    usesVsi: false,
    routeLabel: 'DIRECT AGGREGATE ROUTE · 6 STAGES (VSI BYPASSED)',
    screenTarget: '12mm Coarse Concrete Chute',
    screenDesc:
      'Multi-deck vibratory screens capture 12mm stone directly from the secondary circuit and route it past the VSI stage to stockpiling.',
    washDesc:
      'Graded 12mm granite aggregate conveys directly from screen decks into segregated RCC stockpile bays.',
    finalImg: '/assets/agg-12mm.jpg',
    stockpileValue: '12mm RCC Stockpile Bay',
  },
  {
    id: '20mm',
    label: '20mm Aggregate',
    usesVsi: false,
    routeLabel: 'DIRECT AGGREGATE ROUTE · 6 STAGES (VSI BYPASSED)',
    screenTarget: '20mm Structural RCC Chute',
    screenDesc:
      'Calibrated screens isolate primary 20mm structural aggregate and route straight to stockpiles, skipping Tertiary VSI sand crushing.',
    washDesc:
      'Angular 20mm structural granite aggregate travels straight from vibratory screening to stockpile bays.',
    finalImg: '/assets/agg-20mm.jpg',
    stockpileValue: '20mm Structural Bay',
  },
  {
    id: '40mm',
    label: '40mm Aggregate',
    usesVsi: false,
    routeLabel: 'DIRECT AGGREGATE ROUTE · 6 STAGES (VSI BYPASSED)',
    screenTarget: '40mm Ballast & Sub-Base Deck',
    screenDesc:
      'Coarse screen decks separate heavy 40mm granite ballast directly after primary/secondary crushing, bypassing the Tertiary VSI zone.',
    washDesc:
      'Heavy 40mm aggregate feeds straight from coarse screening into sub-base and foundation stockpile bays.',
    finalImg: '/assets/agg-40mm.jpg',
    stockpileValue: '40mm Heavy Ballast Bay',
  },
  {
    id: 'm-sand',
    label: 'M-Sand',
    usesVsi: true,
    routeLabel: 'FULL VSI SAND CIRCUIT · ALL 7 STAGES ACTIVE',
    screenTarget: 'VSI Feed + Zone II Mesh',
    screenDesc:
      'Vibratory screens meter oversize grit directly into the active Vertical Shaft Impactor (VSI) rotor to shape cubical M-Sand.',
    vsiDesc:
      'Vertical Shaft Impactor (VSI) applies high-speed rock-on-rock impact to shape cubical Zone II Manufactured Sand (0–4.75 mm).',
    vsiOutput: 'Zone II Concreting M-Sand',
    washDesc:
      'Hydro-washing strips excess micro-fines and radial conveyors build drained Zone II M-Sand stockpile cones.',
    finalImg: '/assets/sand-2.jpg',
    stockpileValue: 'Zone II M-Sand Cone',
  },
  {
    id: 'p-sand',
    label: 'P-Sand',
    usesVsi: true,
    routeLabel: 'FULL VSI SAND CIRCUIT · ALL 7 STAGES ACTIVE',
    screenTarget: 'Fine Plastering Mesh (0–2.36 mm)',
    screenDesc:
      'Vibratory screens route granite chips into high-speed VSI shaping and filter fine 0–2.36 mm plastering fractions.',
    vsiDesc:
      'Vertical Shaft Impactor (VSI) refines washed chips into smooth, uniform 0–2.36 mm Plastering Sand (P-Sand).',
    vsiOutput: '0–2.36 mm Plastering P-Sand',
    washDesc:
      'Double hydro-washing reduces silt and conveyors stack smooth Plastering P-Sand into dedicated bays.',
    finalImg: '/assets/sand-1.jpg',
    stockpileValue: 'Fine Plastering P-Sand Bay',
  },
];

const BLOCK_OUTPUTS = [
  {
    id: 'scb-06',
    label: '6" Solid Cement Block (~6 N/mm²)',
    routeLabel: 'FULL 6-STAGE HYDRAULIC BLOCK LINE ACTIVE',
    dims: '400 × 200 × 150 mm (6")',
    pressImg: '/assets/6-inch-solid-blocks.jpg',
    cureImg: '/assets/house-solid-blocks.jpg',
  },
  {
    id: 'scb-04',
    label: '4" Solid Cement Block (~6 N/mm²)',
    routeLabel: 'FULL 6-STAGE HYDRAULIC BLOCK LINE ACTIVE',
    dims: '400 × 200 × 100 mm (4")',
    pressImg: '/assets/stack-4inch-solid-blocks.jpg',
    cureImg: '/assets/site-4inch-solid-blocks.jpg',
  },
  {
    id: 'scb-08',
    label: '8" Solid Cement Block (~6 N/mm²)',
    routeLabel: 'FULL 6-STAGE HYDRAULIC BLOCK LINE ACTIVE',
    dims: '400 × 200 × 200 mm (8")',
    pressImg: '/assets/8-inch-bg.png',
    cureImg: '/assets/8-inch-bg.png',
  },
];

const LINES = {
  crusher: {
    id: 'crusher',
    label: 'Crusher & Quarry Line',
    subtitle: 'Product-Aware Stone Crushing, Screening & VSI Sand Circuit',
    outputs: CRUSHER_OUTPUTS,
    stages: [
      {
        step: '01',
        name: 'Extraction & Hauling',
        machine: 'Magadi Quarry · Excavator + Dumper Fleet',
        status: 'ACTIVE BENCH HAUL',
        desc: 'Excavators and dumpers haul blasted rock from the Magadi quarry face to the crushing plant.',
        telemetry: [
          { label: 'Quarry Origin', value: 'Magadi Hard Granite Face' },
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
        requiresVsi: true,
        desc: 'Vertical shaft impactors (VSI) shape fine aggregates or produce manufactured sand (M-sand).',
        telemetry: [
          { label: 'Rotor Action', value: 'Rock-on-Rock Impact' },
          { label: 'Primary Output', value: 'Cubical M-Sand & P-Sand' },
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
        img: '/assets/crusher-conveyor-plant.jpg',
      },
    ],
  },
  blocks: {
    id: 'blocks',
    label: 'Block Manufacturing Line',
    subtitle: 'Interactive Batching → Hydraulic Press → Water Curing → Site Dispatch',
    outputs: BLOCK_OUTPUTS,
    stages: [
      {
        step: '01',
        sceneStage: 0,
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
        sceneStage: 2,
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
        sceneStage: 3,
        name: 'Hydraulic Press Compaction',
        machine: 'Hydraulic Punch Ram · Automated Press',
        status: 'HIGH-PRESSURE COMPACTION',
        desc: 'Mixed charge fills steel molds where hydraulic punch rams and synchronized vibration compact crisp solid blocks.',
        telemetry: [
          { label: 'Nominal Face', value: '400 × 200 mm (4" / 6" / 8")' },
          { label: 'Compaction', value: 'Hydraulic Punch + Vibration' },
          { label: 'Target Strength', value: '~6 N/mm² Approx. (Cured)' },
        ],
        img: '/assets/6-inch-solid-blocks.jpg',
      },
      {
        step: '04',
        sceneStage: 4,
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
        sceneStage: 5,
        name: 'Open Water Curing',
        machine: 'Open Curing Yard · Sprinkler Grid',
        status: '15–21 DAYS CURING',
        desc: 'Stacks undergo open water curing — generally 15 days and up to 21 days depending on conditions.',
        telemetry: [
          { label: 'Duration', value: '15–21 Days Open Water Curing' },
          { label: 'Method', value: 'Regular Yard Water Sprinkling' },
          { label: 'Strength Gain', value: 'Full Hydration Maturity' },
        ],
        img: '/assets/stack-4inch-solid-blocks.jpg',
      },
      {
        step: '06',
        sceneStage: 7,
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

function isStageBypassed(lineKey, stage, output) {
  return lineKey === 'crusher' && Boolean(stage.requiresVsi) && !output.usesVsi;
}

function getActiveIndices(lineKey, stages, output) {
  return stages.reduce((acc, stage, idx) => {
    if (!isStageBypassed(lineKey, stage, output)) acc.push(idx);
    return acc;
  }, []);
}

function resolveStageView(lineKey, stage, output) {
  if (lineKey === 'crusher') {
    if (stage.step === '04') {
      return {
        ...stage,
        telemetry: [
          stage.telemetry[0],
          stage.telemetry[1],
          { label: 'Target Output', value: output.label },
        ],
      };
    }
    if (stage.step === '05') {
      return {
        ...stage,
        desc: output.screenDesc,
        telemetry: [
          stage.telemetry[0],
          {
            label: output.usesVsi ? 'VSI Diversion' : 'VSI Bypass',
            value: output.usesVsi ? 'Routed to VSI Sand Rotor' : 'Skipped → Direct Wash Belt',
          },
          { label: 'Active Mesh', value: output.screenTarget },
        ],
      };
    }
    if (stage.step === '06') {
      return {
        ...stage,
        desc: output.vsiDesc || stage.desc,
        telemetry: [
          stage.telemetry[0],
          { label: 'Primary Output', value: output.vsiOutput || output.label },
          stage.telemetry[2],
        ],
      };
    }
    if (stage.step === '07') {
      return {
        ...stage,
        desc: output.washDesc,
        img: output.finalImg,
        telemetry: [
          { label: 'Target Grade', value: output.label },
          { label: 'Storage Bay', value: output.stockpileValue },
          stage.telemetry[2],
        ],
      };
    }
    return stage;
  }

  if (stage.step === '03') {
    return {
      ...stage,
      img: output.pressImg,
      telemetry: [
        { label: 'Nominal Face', value: output.dims },
        stage.telemetry[1],
        stage.telemetry[2],
      ],
    };
  }
  if (stage.step === '05') {
    return {
      ...stage,
      img: output.cureImg,
    };
  }
  return stage;
}

export default function PlantSimulator({ embedded = false }) {
  const [lineKey, setLineKey] = useState('crusher');
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedOutput, setSelectedOutput] = useState(0);
  const [viewModeByLine, setViewModeByLine] = useState({ crusher: 'photo', blocks: '3d' });
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMs, setSpeedMs] = useState(2600);
  const activeViewMode = viewModeByLine[lineKey] || 'photo';
  const is3DActive = activeViewMode === '3d';

  const activeLine = LINES[lineKey];
  const stages = activeLine.stages;
  const currentOutputObj = activeLine.outputs[selectedOutput] || activeLine.outputs[0];
  const activeIndices = useMemo(
    () => getActiveIndices(lineKey, stages, currentOutputObj),
    [lineKey, stages, currentOutputObj]
  );
  const currentRoutePos = activeIndices.indexOf(stepIdx);
  const safeRoutePos = currentRoutePos >= 0 ? currentRoutePos : 0;
  const effectiveStepIdx = activeIndices[safeRoutePos] ?? 0;
  const baseStage = stages[effectiveStepIdx] || stages[0];
  const activeStage = resolveStageView(lineKey, baseStage, currentOutputObj);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        const pos = activeIndices.indexOf(prev);
        const nextPos = pos >= 0 ? (pos + 1) % activeIndices.length : 0;
        return activeIndices[nextPos] ?? 0;
      });
    }, speedMs);
    return () => clearInterval(timer);
  }, [isPlaying, speedMs, activeIndices]);

  const handleSelectLine = (nextKey) => {
    setLineKey(nextKey);
    setStepIdx(0);
    setSelectedOutput(0);
  };

  const handleSelectOutput = (idx) => {
    setSelectedOutput(idx);
    const nextOutputObj = activeLine.outputs[idx] || activeLine.outputs[0];
    const nextIndices = getActiveIndices(lineKey, stages, nextOutputObj);
    if (!nextIndices.includes(stepIdx)) {
      const nextAfterCurrent = nextIndices.find((i) => i > stepIdx) ?? nextIndices[0] ?? 0;
      setStepIdx(nextAfterCurrent);
    }
  };

  const stepByRoute = (delta) => {
    setIsPlaying(false);
    const nextPos = (safeRoutePos + delta + activeIndices.length) % activeIndices.length;
    setStepIdx(activeIndices[nextPos] ?? 0);
  };

  const progressPct = ((safeRoutePos + 1) / activeIndices.length) * 100;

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
              Switch between the Quarry Crusher Line and Block Manufacturing Line, select your target product, and watch stations route dynamically — bypassing Tertiary VSI for graded aggregates and engaging VSI shaping for M-Sand and P-Sand.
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
                onClick={() => stepByRoute(-1)}
                className="px-3.5 py-2 rounded-lg border border-white/15 text-[10px] tracking-[0.16em] font-bold uppercase text-white/75 hover:border-jelly-rust hover:text-jelly-rust transition-colors cursor-pointer"
              >
                ← PREV
              </button>
              <button
                type="button"
                onClick={() => stepByRoute(1)}
                className="px-3.5 py-2 rounded-lg border border-white/15 text-[10px] tracking-[0.16em] font-bold uppercase text-white/75 hover:border-jelly-rust hover:text-jelly-rust transition-colors cursor-pointer"
              >
                NEXT →
              </button>
              <button
                type="button"
                onClick={() => setStepIdx(activeIndices[0] ?? 0)}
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
          <div className="px-5 sm:px-8 py-3.5 border-b border-white/[0.06] bg-white/[0.015] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[9px] tracking-[0.22em] font-bold uppercase text-white/45 mr-2">
                TARGET MATERIAL OUTPUT:
              </span>
              {activeLine.outputs.map((out, i) => (
                <button
                  key={out.id}
                  type="button"
                  onClick={() => handleSelectOutput(i)}
                  className={`px-3 py-1.5 rounded-full text-[10px] tracking-[0.12em] font-semibold transition-all cursor-pointer border ${
                    selectedOutput === i
                      ? 'bg-jelly-rust/20 border-jelly-rust text-white'
                      : 'bg-black/40 border-white/10 text-white/55 hover:text-white'
                  }`}
                >
                  {out.label}
                </button>
              ))}
            </div>

            <span className="text-[9px] tracking-[0.18em] font-bold uppercase text-jelly-rust bg-jelly-rust/10 border border-jelly-rust/25 px-3 py-1.5 rounded-full">
              {currentOutputObj.routeLabel}
            </span>
          </div>

          {/* Interactive Node Flow Schematic */}
          <div className="px-5 sm:px-8 pt-6 pb-4">
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] font-bold uppercase text-white/50 mb-3">
              <span>{activeLine.subtitle}</span>
              <span className="text-jelly-rust">
                ROUTE STEP 0{safeRoutePos + 1} / 0{activeIndices.length} (STN {activeStage.step})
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
            <div
              className={`grid grid-cols-2 sm:grid-cols-3 ${
                stages.length === 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-7'
              } gap-2.5 mb-6`}
            >
              {stages.map((st, idx) => {
                const bypassed = isStageBypassed(lineKey, st, currentOutputObj);
                const routePos = activeIndices.indexOf(idx);
                const isCurrent = !bypassed && idx === effectiveStepIdx;
                const isDone = !bypassed && routePos >= 0 && routePos < safeRoutePos;
                return (
                  <button
                    key={st.step}
                    type="button"
                    disabled={bypassed}
                    title={
                      bypassed
                        ? `Bypassed for ${currentOutputObj.label} — routes directly from Screening to Washing & Stockpiling`
                        : st.name
                    }
                    onClick={() => {
                      if (bypassed) return;
                      setIsPlaying(false);
                      setStepIdx(idx);
                    }}
                    className={`relative p-3.5 rounded-xl border text-left transition-all ${
                      bypassed
                        ? 'bg-black/20 border-dashed border-white/10 opacity-40 cursor-not-allowed'
                        : isCurrent
                        ? 'bg-jelly-rust/15 border-jelly-rust shadow-[0_0_24px_rgba(200,122,93,0.18)] cursor-pointer'
                        : isDone
                        ? 'bg-white/[0.04] border-white/20 text-white/85 cursor-pointer'
                        : 'bg-black/40 border-white/[0.08] text-white/50 hover:border-white/20 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-[9px] tracking-[0.2em] font-bold uppercase ${
                          bypassed
                            ? 'text-white/35 line-through'
                            : isCurrent
                            ? 'text-jelly-rust'
                            : isDone
                            ? 'text-white/75'
                            : 'text-white/40'
                        }`}
                      >
                        {bypassed ? 'BYPASSED' : `STN ${st.step}`}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          bypassed
                            ? 'bg-white/15'
                            : isCurrent
                            ? 'bg-jelly-rust animate-pulse'
                            : isDone
                            ? 'bg-emerald-400/80'
                            : 'bg-white/20'
                        }`}
                      />
                    </div>
                    <div
                      className={`text-xs font-semibold leading-snug ${
                        bypassed ? 'text-white/40 line-through' : 'text-white'
                      }`}
                    >
                      {st.name}
                    </div>
                    {bypassed && (
                      <div className="text-[9px] text-white/45 mt-1 leading-tight">
                        Screen → Wash Direct
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Stage Visual Feedback & Metrics Panel */}
          <div className="px-5 sm:px-8 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Visual Feed Frame */}
            <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-white/10 min-h-[320px] sm:min-h-[380px] bg-[#060606]">
              {is3DActive ? (
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,#050505_75%)]">
                  <Suspense
                    fallback={
                      <div className="w-full h-full flex items-center justify-center text-[10px] tracking-[0.25em] uppercase text-white/40">
                        Loading 3D Machinery Simulation...
                      </div>
                    }
                  >
                    {lineKey === 'blocks' ? (
                      <Manufacturing3DScene activeStage={activeStage.sceneStage ?? 0} enableZoom />
                    ) : (
                      <Crusher3DScene activeStage={effectiveStepIdx} enableZoom />
                    )}
                  </Suspense>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${lineKey}-${activeStage.step}-${currentOutputObj.id}`}
                    src={activeStage.img}
                    alt={activeStage.name}
                    initial={{ opacity: 0.3, scale: 1.03 }}
                    animate={{ opacity: 0.9, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.35 }}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                </AnimatePresence>
              )}

              <div
                className={`absolute inset-0 pointer-events-none ${
                  is3DActive
                    ? 'bg-gradient-to-t from-black/75 via-transparent to-black/25'
                    : 'bg-gradient-to-t from-black/90 via-black/30 to-transparent'
                }`}
              />

              <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded bg-black/80 border border-white/15 text-[9px] tracking-[0.22em] font-bold uppercase text-jelly-rust">
                    {activeStage.status}
                  </span>
                  {is3DActive && (
                    <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-black/75 border border-white/10 text-[9px] tracking-[0.16em] uppercase text-white/65">
                      DRAG 360° · ZOOM
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 pointer-events-auto">
                  <div className="flex items-center rounded-md bg-black/85 border border-white/15 p-0.5">
                    {[
                      { id: '3d', label: '3D 360°' },
                      { id: 'photo', label: 'PHOTO' },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() =>
                          setViewModeByLine((prev) => ({ ...prev, [lineKey]: mode.id }))
                        }
                        className={`px-2.5 py-1 rounded text-[9px] tracking-[0.16em] font-bold uppercase transition-colors cursor-pointer ${
                          activeViewMode === mode.id
                            ? 'bg-jelly-rust text-white'
                            : 'text-white/60 hover:text-white'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                  <span className="px-3 py-1 rounded bg-black/80 border border-white/15 text-[9px] tracking-[0.16em] font-bold uppercase text-white/80 pointer-events-none">
                    {isPlaying ? 'RUNNING' : 'PAUSED'} · {currentOutputObj.label}
                  </span>
                </div>
              </div>

              <div
                className={`absolute bottom-4 left-5 z-20 pointer-events-none ${
                  is3DActive ? 'right-48 sm:right-52' : 'right-5'
                }`}
              >
                <div className="text-[10px] tracking-[0.2em] uppercase text-white/60 font-bold mb-1">
                  {activeStage.machine}
                </div>
                <h3
                  className={`font-display text-white leading-tight ${
                    is3DActive ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  {activeStage.step}. {activeStage.name}
                </h3>
              </div>
            </div>

            {/* Telemetry & Action Card */}
            <div className="lg:col-span-6 glass rounded-xl p-6 sm:p-8 border border-white/[0.08] flex flex-col justify-between bg-white/[0.02]">
              <div>
                <div className="text-[10px] tracking-[0.25em] font-bold uppercase text-jelly-rust mb-3">
                  ACTIVE STATION BRIEFING · TARGET: {currentOutputObj.label}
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
