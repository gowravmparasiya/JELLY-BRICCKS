import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';
import Magnetic from '../components/Magnetic';
import WallAssembly from '../components/WallAssembly';
import TaglineBanner from '../components/TaglineBanner';
import { trackEvent } from '../utils/analytics';
import { productsData } from '../data/products';
import {
  BLOCK_VARIANTS,
  AGGREGATE_MATERIALS,
  calculateBlockCount,
  calculateVolumeAndTonnage,
  parseNaturalDimensionsText,
  toPositiveNum,
} from '../utils/estimatorEngine';

const MODES = [
  { id: 'single-wall', label: 'Single Wall' },
  { id: 'single-room', label: 'Single Room' },
  { id: 'full-house', label: 'Full House' },
  { id: 'site-dims', label: 'Site / Compound' },
  { id: 'ai-assist', label: 'Plan / Text Extract' },
  { id: 'aggregates', label: 'Aggregates & Sand' },
];

export default function Estimator() {
  const [mode, setMode] = useState('single-wall');
  const [unit, setUnit] = useState('ft');
  const [variantId, setVariantId] = useState('6-inch');
  const [jointMm, setJointMm] = useState(10);
  const [wastagePct, setWastagePct] = useState(5);

  // Single Wall / Site Compound inputs (default matches worked brief example: 20 x 10 ft, 21+16 sq ft openings)
  const [wallLength, setWallLength] = useState('20');
  const [wallHeight, setWallHeight] = useState('10');
  const [doorArea, setDoorArea] = useState('21');
  const [windowArea, setWindowArea] = useState('16');

  // Single Room inputs (L, W, H + openings)
  const [roomLength, setRoomLength] = useState('12');
  const [roomWidth, setRoomWidth] = useState('10');
  const [roomHeight, setRoomHeight] = useState('10');
  const [roomDeductions, setRoomDeductions] = useState('37');

  // Full House unique wall segments (prevents double-counting shared walls)
  const [houseSegments, setHouseSegments] = useState([
    { id: 1, label: 'Exterior Front & Rear Walls', kind: 'Exterior', length: '60', height: '10', variantId: '6-inch', deduction: '65' },
    { id: 2, label: 'Exterior Side Perimeter Walls', kind: 'Exterior', length: '48', height: '10', variantId: '6-inch', deduction: '32' },
    { id: 3, label: 'Internal Partition Walls (Shared Once)', kind: 'Partition', length: '42', height: '10', variantId: '4-inch', deduction: '42' },
  ]);

  // Plan / Natural Text Extract state
  const [planText, setPlanText] = useState('20 x 10 ft wall, 1 door 21 sq ft, 1 window 16 sq ft, 6 inch');
  const [planFileUrl, setPlanFileUrl] = useState(null);
  const [planFileName, setPlanFileName] = useState('');
  const [planVerified, setPlanVerified] = useState(false);

  // Aggregates & Sand volume state
  const [aggMaterialId, setAggMaterialId] = useState('20mm');
  const [aggUnit, setAggUnit] = useState('ft');
  const [aggLength, setAggLength] = useState('20');
  const [aggWidth, setAggWidth] = useState('10');
  const [aggDepth, setAggDepth] = useState('0.5');
  const [bulkDensity, setBulkDensity] = useState('1.6');

  useEffect(() => {
    trackEvent('estimator_start', { estimator_mode: mode });
  }, [mode]);

  useEffect(() => {
    return () => {
      if (planFileUrl) URL.revokeObjectURL(planFileUrl);
    };
  }, [planFileUrl]);

  const handlePlanUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (planFileUrl) URL.revokeObjectURL(planFileUrl);
    setPlanFileName(file.name);
    if (file.type.startsWith('image/')) {
      setPlanFileUrl(URL.createObjectURL(file));
    } else {
      setPlanFileUrl(null);
    }
    setPlanVerified(false);
    trackEvent('ai_estimator_start', { file_type: file.type || 'document' });
  };

  const applyParsedText = () => {
    const parsed = parseNaturalDimensionsText(planText);
    if (parsed.parsed) {
      setUnit(parsed.unit);
      setWallLength(String(parsed.length));
      setWallHeight(String(parsed.height));
      setDoorArea(String(parsed.deductionsSq));
      setWindowArea('0');
      setVariantId(parsed.variantId);
      setPlanVerified(true);
      trackEvent('estimator_complete', { estimator_mode: 'ai-assist', block_size: parsed.variantId });
    }
  };

  // Compute active result deterministically
  const blockResult = useMemo(() => {
    if (mode === 'single-wall' || mode === 'site-dims' || mode === 'ai-assist') {
      const totalDeduction = toPositiveNum(doorArea) + toPositiveNum(windowArea);
      return calculateBlockCount({
        length: wallLength,
        height: wallHeight,
        unit,
        deductionArea: totalDeduction,
        variantId,
        jointMm,
        wastagePct,
      });
    }

    if (mode === 'single-room') {
      const perimeter = (toPositiveNum(roomLength) + toPositiveNum(roomWidth)) * 2;
      return calculateBlockCount({
        length: perimeter,
        height: roomHeight,
        unit,
        deductionArea: toPositiveNum(roomDeductions),
        variantId,
        jointMm,
        wastagePct,
      });
    }

    if (mode === 'full-house') {
      const totals = houseSegments.reduce(
        (acc, seg) => {
          const res = calculateBlockCount({
            length: seg.length,
            height: seg.height,
            unit,
            deductionArea: toPositiveNum(seg.deduction),
            variantId: seg.variantId,
            jointMm,
            wastagePct,
          });
          acc.grossSqFt += res.grossSqFt;
          acc.grossSqM += res.grossSqM;
          acc.deductionSqFt += res.deductionSqFt;
          acc.deductionSqM += res.deductionSqM;
          acc.netSqFt += res.netSqFt;
          acc.netSqM += res.netSqM;
          acc.rawBlocks += res.rawBlocks;
          acc.estimatedBlocks += res.estimatedBlocks;
          acc.byVariant[seg.variantId] = (acc.byVariant[seg.variantId] || 0) + res.estimatedBlocks;
          return acc;
        },
        {
          grossSqFt: 0,
          grossSqM: 0,
          deductionSqFt: 0,
          deductionSqM: 0,
          netSqFt: 0,
          netSqM: 0,
          rawBlocks: 0,
          estimatedBlocks: 0,
          byVariant: {},
        }
      );
      return {
        ...totals,
        variant: BLOCK_VARIANTS.find((b) => b.id === variantId) || BLOCK_VARIANTS[1],
        jointMm: Math.max(0, Number(jointMm) || 0),
        wastagePct: Math.max(0, Number(wastagePct) || 0),
      };
    }

    return null;
  }, [
    mode,
    wallLength,
    wallHeight,
    doorArea,
    windowArea,
    roomLength,
    roomWidth,
    roomHeight,
    roomDeductions,
    houseSegments,
    unit,
    variantId,
    jointMm,
    wastagePct,
  ]);

  const aggResult = useMemo(() => {
    if (mode !== 'aggregates') return null;
    return calculateVolumeAndTonnage({
      length: aggLength,
      width: aggWidth,
      depth: aggDepth,
      unit: aggUnit,
      bulkDensity,
    });
  }, [mode, aggLength, aggWidth, aggDepth, aggUnit, bulkDensity]);

  const selectedAggObj = AGGREGATE_MATERIALS.find((a) => a.id === aggMaterialId) || AGGREGATE_MATERIALS[2];
  const selectedAggProduct = productsData.find((p) => p.slug === aggMaterialId);

  const handleAggMaterialChange = (id) => {
    setAggMaterialId(id);
    const found = AGGREGATE_MATERIALS.find((a) => a.id === id);
    if (found) setBulkDensity(String(found.defaultDensity));
  };

  const addHouseSegment = () => {
    setHouseSegments((prev) => [
      ...prev,
      {
        id: Date.now(),
        label: `Wall Segment ${prev.length + 1}`,
        kind: 'Partition',
        length: '20',
        height: '10',
        variantId: '4-inch',
        deduction: '0',
      },
    ]);
  };

  const updateSegment = (id, field, val) => {
    setHouseSegments((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: val } : s)));
  };

  const removeSegment = (id) => {
    setHouseSegments((prev) => (prev.length > 1 ? prev.filter((s) => s.id !== id) : prev));
  };

  const handleDownloadReport = () => {
    const lines = [
      '======================================================',
      'JELLY ESTIMATE — PRELIMINARY MATERIAL ESTIMATE REPORT',
      'JELLY BRIICKS BY MARUTII ROCKS · WE BUILT THE BASE.',
      `Generated: ${new Date().toLocaleString()}`,
      '======================================================',
      '',
    ];

    if (mode === 'aggregates' && aggResult) {
      lines.push(
        `Mode: Aggregates & Sand Volume / Tonnage`,
        `Selected Material: ${selectedAggObj.label}`,
        `Dimensions: ${aggResult.conversionNote}`,
        `Calculated Cubic Meters: ${aggResult.cubicMeters.toFixed(3)} m³`,
        `Calculated Cubic Feet: ${aggResult.cubicFeet.toFixed(2)} ft³`,
        `Assumed Bulk Density (user-editable): ${aggResult.bulkDensity} t/m³`,
        `Estimated Weight: ${aggResult.metricTonnes.toFixed(2)} Metric Tonnes`
      );
    } else if (blockResult) {
      lines.push(
        `Mode: ${MODES.find((m) => m.id === mode)?.label}`,
        `Gross Wall Area: ${blockResult.grossSqFt.toFixed(1)} sq ft (${blockResult.grossSqM.toFixed(2)} m²)`,
        `Total Deductions: ${blockResult.deductionSqFt.toFixed(1)} sq ft (${blockResult.deductionSqM.toFixed(2)} m²)`,
        `Net Wall Area: ${blockResult.netSqFt.toFixed(1)} sq ft (${blockResult.netSqM.toFixed(2)} m²)`,
        `Joint Allowance: ${blockResult.jointMm} mm | Wastage Allowance: ${blockResult.wastagePct}%`,
        `Blocks Before Wastage: ${blockResult.rawBlocks} units`,
        `Total Estimated Blocks: ${blockResult.estimatedBlocks} units`
      );
      if (mode === 'full-house' && blockResult.byVariant) {
        lines.push('', 'Breakdown by Thickness:');
        Object.entries(blockResult.byVariant).forEach(([vId, qty]) => {
          const v = BLOCK_VARIANTS.find((b) => b.id === vId);
          lines.push(`  - ${v?.shortLabel || vId}: ${qty} blocks`);
        });
      }
    }

    lines.push(
      '',
      'ESTIMATOR DISCLAIMER:',
      'Material estimates generated through JELLY ESTIMATE are intended for preliminary planning purposes only.',
      'Actual material requirements may vary depending on construction drawings, block dimensions, joint thickness,',
      'workmanship, structural elements, site conditions, and wastage. Estimates do not provide structural design approval,',
      'engineering certification, or a binding material quotation.',
      'Enquiries: office.jellybriicks@gmail.com | +91 95130 01155 | Nelamangala, Bengaluru'
    );

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jelly-estimate-${mode}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    trackEvent('estimate_download', { estimator_mode: mode });
  };

  const isAacVariant = variantId.startsWith('aac-');
  const sizeInches = variantId.includes('4-inch') ? '4"' : variantId.includes('8-inch') ? '8"' : '6"';

  const transferUrl =
    mode === 'aggregates' && aggResult
      ? `/contact?material=${encodeURIComponent(
          aggMaterialId.includes('sand') || aggMaterialId === 'stone-dust' ? 'Washed & Crushed Sand' : 'Aggregates'
        )}&item=${encodeURIComponent(selectedAggObj.label)}&qty=${encodeURIComponent(
          `${aggResult.metricTonnes.toFixed(2)} Tonnes (${aggResult.cubicMeters.toFixed(2)} m³)`
        )}`
      : blockResult
      ? `/contact?material=${encodeURIComponent(isAacVariant ? 'AAC Blocks' : 'Solid Cement Blocks')}&size=${encodeURIComponent(
          sizeInches
        )}&qty=${encodeURIComponent(`${blockResult.estimatedBlocks} Blocks (JELLY ESTIMATE)`)}`
      : '/contact';

  const inputClass =
    'w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white text-sm font-light focus:outline-none focus:border-jelly-rust transition-colors';

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24 pb-24 font-body overflow-x-clip">
      <SeoHead
        title="JELLY ESTIMATE — Solid & AAC Block & Aggregate Calculator | Nelamangala, Bengaluru"
        description="Calculate hydro-pressed 4, 6 & 8 inch solid cement blocks, AAC blocks, dry mortar requirements, and M-Sand/aggregate tonnage for sites across Nelamangala, Bengaluru using wall dimensions, openings deduction, and editable bulk densities."
        keywords={[
          'solid cement block calculator Nelamangala',
          'AAC block calculator Nelamangala Bengaluru',
          'wall block quantity estimator India',
          '4 inch 6 inch 8 inch block calculator',
          'construction aggregate tonnage calculator',
          'M-Sand volume to weight calculator',
          'JELLY ESTIMATE Jelly Briicks',
        ]}
        path="/estimator"
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'JELLY ESTIMATE Calculator', item: `${SITE_URL}/estimator` },
            ],
          },
          {
            '@type': 'WebApplication',
            name: 'JELLY ESTIMATE — Block & Aggregate Material Calculator',
            url: `${SITE_URL}/estimator`,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'All',
            description:
              'Interactive construction calculator for estimating Solid Cement Block counts (4", 6", 8"), AAC Block counts, mortar allowances, and crushed granite aggregate or M-Sand tonnage.',
            provider: { '@id': `${SITE_URL}/#localbusiness` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
            },
          },
        ]}
      />

      {/* Hero */}
      <section className="px-6 md:px-20 py-20 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-50 pointer-events-none" />
        <div className="relative max-w-4xl">
          <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-6">
            JELLY ESTIMATE · MATERIAL CALCULATOR
          </div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl text-white leading-[1.05] mb-6">
            <SplitText>Know what you need</SplitText>
            <br />
            <span className="italic text-jelly-rust">
              <SplitText delay={0.12}>before you build.</SplitText>
            </span>
          </h1>
          <p className="text-base md:text-lg text-white/65 font-light max-w-2xl leading-relaxed">
            Preliminary planning calculator for 4&quot;, 6&quot;, and 8&quot; hydro-pressed solid cement blocks, AAC blocks, aggregate volumes, and construction sands — with editable joints, deductions, and zero unverified guesswork.
          </p>
        </div>
      </section>

      {/* Mode Tabs */}
      <section className="px-6 md:px-20 py-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-5 md:gap-8 overflow-x-auto no-scrollbar whitespace-nowrap py-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`relative shrink-0 text-xs tracking-[0.18em] font-bold uppercase pb-2.5 transition-colors cursor-pointer ${
                mode === m.id ? 'text-jelly-rust' : 'text-white/55 hover:text-white'
              }`}
            >
              {m.label}
              {mode === m.id && (
                <motion.div
                  layoutId="estimator-mode-tab"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-jelly-rust"
                />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Workspace */}
      <section className="px-6 md:px-20 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Calculator Inputs */}
          <div className="lg:col-span-7 glass rounded-2xl p-6 sm:p-10 border border-white/[0.08]">
            {mode !== 'aggregates' ? (
              <>
                {/* Unit + Block Variant Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 pb-8 border-b border-white/[0.06]">
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/50 mb-3">
                      Measurement Units
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'ft', label: 'Imperial (ft)' },
                        { id: 'm', label: 'Metric (m)' },
                      ].map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => setUnit(u.id)}
                          className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                            unit === u.id
                              ? 'border-jelly-rust bg-jelly-rust/15 text-white'
                              : 'border-white/10 text-white/60 hover:text-white'
                          }`}
                        >
                          {u.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {mode !== 'full-house' && (
                    <div>
                      <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/50 mb-3">
                        Block Type &amp; Thickness
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {BLOCK_VARIANTS.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                              setVariantId(b.id);
                              setJointMm(String(b.defaultJointMm));
                              trackEvent('select_block_size', { block_size: b.sku });
                            }}
                            className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${
                              variantId === b.id
                                ? 'border-jelly-rust bg-jelly-rust/15 text-white'
                                : 'border-white/10 text-white/60 hover:text-white'
                            }`}
                          >
                            {b.shortLabel}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Mode-Specific Controls */}
                {(mode === 'single-wall' || mode === 'site-dims' || mode === 'ai-assist') && (
                  <div className="space-y-6 mb-8">
                    {mode === 'site-dims' && (
                      <div className="p-4 rounded-xl bg-jelly-rust/10 border border-jelly-rust/30 text-xs text-white/80 leading-relaxed">
                        <strong className="text-jelly-rust uppercase tracking-wider block mb-1">
                          Perimeter / Compound Wall Only
                        </strong>
                        Site dimensions alone cannot establish internal room layout. Enter compound wall run length below, or switch to the <strong>Full House</strong> tab to add interior wall segments cleanly.
                      </div>
                    )}

                    {mode === 'ai-assist' && (
                      <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-4">
                        <div className="text-[10px] tracking-[0.22em] font-bold uppercase text-jelly-rust">
                          Dimension Text Parser &amp; Floor Plan Preview
                        </div>
                        <p className="text-xs text-white/60 font-light leading-relaxed">
                          Upload a floor plan image for visual reference or paste explicit dimensions (for example: &ldquo;20 x 10 ft wall, 1 door 21 sq ft, 1 window 16 sq ft, 6 inch&rdquo;). Automated OCR requires server API setup — please confirm all extracted dimensions below before relying on totals.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <input
                            type="text"
                            value={planText}
                            onChange={(e) => {
                              setPlanText(e.target.value);
                              setPlanVerified(false);
                            }}
                            className={inputClass}
                            placeholder="e.g. 20 x 10 ft wall, 1 door 21 sq ft, 1 window 16 sq ft, 6 inch"
                          />
                          <button
                            type="button"
                            onClick={applyParsedText}
                            className="shrink-0 px-5 py-3 rounded-xl bg-jelly-rust text-white text-[11px] font-bold tracking-[0.18em] uppercase hover:bg-white hover:text-black transition-colors cursor-pointer"
                          >
                            Extract to Form
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                          <label className="text-xs text-white/70 border border-white/15 hover:border-jelly-rust px-4 py-2 rounded-lg cursor-pointer transition-colors">
                            Attach Reference Plan (Image / PDF)
                            <input type="file" accept="image/*,.pdf" onChange={handlePlanUpload} className="hidden" />
                          </label>
                          {planFileName && (
                            <span className="text-xs text-white/55">Attached: {planFileName}</span>
                          )}
                          {planVerified && (
                            <span className="text-xs text-jelly-rust font-semibold">
                              ✓ Extracted values populated below for verification
                            </span>
                          )}
                        </div>

                        {planFileUrl && (
                          <img
                            src={planFileUrl}
                            alt="Uploaded floor plan preview"
                            className="w-full max-h-60 object-contain rounded-xl border border-white/10 bg-black/50 mt-2"
                          />
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                          {mode === 'site-dims' ? `Compound Wall Length (${unit})` : `Wall Length (${unit})`}
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.1"
                          value={wallLength}
                          onChange={(e) => setWallLength(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                          Wall Height ({unit})
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.1"
                          value={wallHeight}
                          onChange={(e) => setWallHeight(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                          Door / Gate Deduction ({unit === 'ft' ? 'sq ft' : 'm²'})
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={doorArea}
                          onChange={(e) => setDoorArea(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                          Window / Opening Deduction ({unit === 'ft' ? 'sq ft' : 'm²'})
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={windowArea}
                          onChange={(e) => setWindowArea(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {mode === 'single-room' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                    <div>
                      <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                        Room Length ({unit})
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={roomLength}
                        onChange={(e) => setRoomLength(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                        Room Width ({unit})
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={roomWidth}
                        onChange={(e) => setRoomWidth(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                        Ceiling / Wall Height ({unit})
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={roomHeight}
                        onChange={(e) => setRoomHeight(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                        Total Door + Window Area ({unit === 'ft' ? 'sq ft' : 'm²'})
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        value={roomDeductions}
                        onChange={(e) => setRoomDeductions(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {mode === 'full-house' && (
                  <div className="space-y-4 mb-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs text-white/60 font-light">
                        Enter unique wall segments only — list shared internal partition walls once to avoid double counting.
                      </span>
                      <button
                        type="button"
                        onClick={addHouseSegment}
                        className="text-[10px] tracking-[0.18em] font-bold uppercase px-4 py-2 rounded-lg border border-jelly-rust/50 text-jelly-rust hover:bg-jelly-rust hover:text-white transition-colors cursor-pointer"
                      >
                        + Add Wall Segment
                      </button>
                    </div>

                    {houseSegments.map((seg) => (
                      <div
                        key={seg.id}
                        className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-3"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <input
                            type="text"
                            value={seg.label}
                            onChange={(e) => updateSegment(seg.id, 'label', e.target.value)}
                            className="bg-transparent border-b border-white/10 focus:border-jelly-rust text-sm font-medium text-white py-1 focus:outline-none w-full"
                          />
                          {houseSegments.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeSegment(seg.id)}
                              className="text-xs text-white/40 hover:text-jelly-rust px-2 cursor-pointer"
                              aria-label="Remove wall segment"
                            >
                              ×
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-white/40 mb-1">
                              Length ({unit})
                            </span>
                            <input
                              type="number"
                              min="0"
                              value={seg.length}
                              onChange={(e) => updateSegment(seg.id, 'length', e.target.value)}
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-white/40 mb-1">
                              Height ({unit})
                            </span>
                            <input
                              type="number"
                              min="0"
                              value={seg.height}
                              onChange={(e) => updateSegment(seg.id, 'height', e.target.value)}
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-white/40 mb-1">
                              Openings ({unit === 'ft' ? 'ft²' : 'm²'})
                            </span>
                            <input
                              type="number"
                              min="0"
                              value={seg.deduction}
                              onChange={(e) => updateSegment(seg.id, 'deduction', e.target.value)}
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-white/40 mb-1">
                              Thickness
                            </span>
                            <select
                              value={seg.variantId}
                              onChange={(e) => updateSegment(seg.id, 'variantId', e.target.value)}
                              className={`${inputClass} bg-[#0c0c0c]`}
                            >
                              {BLOCK_VARIANTS.map((b) => (
                                <option key={b.id} value={b.id}>
                                  {b.shortLabel}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Adjustable Joint & Wastage Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-white/[0.06]">
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                      Mortar Joint Allowance (mm)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="25"
                      step="1"
                      value={jointMm}
                      onChange={(e) => setJointMm(Number(e.target.value))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                      Wastage Allowance (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="25"
                      step="1"
                      value={wastagePct}
                      onChange={(e) => setWastagePct(Number(e.target.value))}
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            ) : (
              /* Aggregates & Sand Calculator */
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-white/[0.06]">
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                      Material Selection
                    </label>
                    <select
                      value={aggMaterialId}
                      onChange={(e) => handleAggMaterialChange(e.target.value)}
                      className={`${inputClass} bg-[#0c0c0c]`}
                    >
                      {AGGREGATE_MATERIALS.map((mat) => (
                        <option key={mat.id} value={mat.id}>
                          {mat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                      Volume Units
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'ft', label: 'Feet (ft³)' },
                        { id: 'm', label: 'Meters (m³)' },
                      ].map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => setAggUnit(u.id)}
                          className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                            aggUnit === u.id
                              ? 'border-jelly-rust bg-jelly-rust/15 text-white'
                              : 'border-white/10 text-white/60 hover:text-white'
                          }`}
                        >
                          {u.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                      Length ({aggUnit})
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={aggLength}
                      onChange={(e) => setAggLength(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                      Width ({aggUnit})
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={aggWidth}
                      onChange={(e) => setAggWidth(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                      Depth / Thickness ({aggUnit})
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.05"
                      value={aggDepth}
                      onChange={(e) => setAggDepth(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] font-bold uppercase text-white/55 mb-2">
                      Batch Bulk Density (t/m³ — Editable)
                    </label>
                    <input
                      type="number"
                      min="0.5"
                      max="3"
                      step="0.01"
                      value={bulkDensity}
                      onChange={(e) => setBulkDensity(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-white/60 leading-relaxed">
                  No universal bulk density applies across moisture levels or quarry grading. Adjust batch bulk density above using verified site or lab test measurements.
                </div>

                {selectedAggProduct && (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                    <img
                      src={selectedAggProduct.img}
                      alt={selectedAggProduct.name}
                      loading="lazy"
                      decoding="async"
                      className="w-24 h-20 object-cover rounded-lg border border-white/10 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[9px] tracking-[0.22em] font-bold uppercase text-jelly-rust mb-1">
                        {selectedAggProduct.grade}
                      </div>
                      <div className="font-display text-xl text-white mb-1.5">
                        {selectedAggProduct.name}
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/60">
                        {selectedAggProduct.specs.map((spec) => (
                          <span key={spec} className="inline-flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-jelly-rust shrink-0" />
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      to={`/products/${selectedAggProduct.categorySlug}/${selectedAggProduct.slug}`}
                      className="text-[10px] tracking-[0.2em] font-bold uppercase text-jelly-rust hover:text-white transition-colors shrink-0"
                    >
                      SPECS →
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Output Breakdown & Disclaimer */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="glass rounded-2xl p-6 sm:p-8 border border-white/[0.1] bg-white/[0.02]">
              <div className="text-[10px] tracking-[0.28em] font-bold uppercase text-jelly-rust mb-3">
                PRELIMINARY QUANTITY OUTPUT
              </div>

              {mode === 'aggregates' && aggResult ? (
                <>
                  <div className="font-display text-5xl sm:text-6xl text-white mb-2">
                    {aggResult.metricTonnes.toFixed(2)}{' '}
                    <span className="text-2xl text-jelly-rust font-light">Tonnes</span>
                  </div>
                  <p className="text-xs text-white/55 font-light mb-8">
                    {selectedAggObj.label} · {aggResult.cubicMeters.toFixed(3)} m³ ({aggResult.cubicFeet.toFixed(2)} ft³)
                  </p>

                  <div className="space-y-3.5 text-sm border-t border-white/[0.08] pt-6 mb-8">
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55">Volume (Cubic Meters)</span>
                      <span className="text-white font-semibold">{aggResult.cubicMeters.toFixed(3)} m³</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55">Volume (Cubic Feet)</span>
                      <span className="text-white font-semibold">{aggResult.cubicFeet.toFixed(2)} ft³</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55">Bulk Density Input</span>
                      <span className="text-white font-semibold">{aggResult.bulkDensity} t/m³</span>
                    </div>
                  </div>
                </>
              ) : blockResult ? (
                <>
                  <div className="font-display text-5xl sm:text-6xl text-white mb-2">
                    {blockResult.estimatedBlocks.toLocaleString()}{' '}
                    <span className="text-2xl text-jelly-rust font-light">Blocks</span>
                  </div>
                  <p className="text-xs text-white/55 font-light mb-8">
                    Includes {blockResult.jointMm} mm joint allowance and {blockResult.wastagePct}% wastage
                  </p>

                  <div className="space-y-3 text-sm border-t border-white/[0.08] pt-6 mb-6">
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55">Gross Wall Area</span>
                      <span className="text-white font-medium">
                        {blockResult.grossSqFt.toFixed(1)} ft² ({blockResult.grossSqM.toFixed(2)} m²)
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55">Openings Deducted</span>
                      <span className="text-white font-medium">
                        −{blockResult.deductionSqFt.toFixed(1)} ft²
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55">Net Wall Area</span>
                      <span className="text-white font-semibold">
                        {blockResult.netSqFt.toFixed(1)} ft² ({blockResult.netSqM.toFixed(2)} m²)
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/55">Exact Units (Before Wastage)</span>
                      <span className="text-white font-medium">{blockResult.rawBlocks.toLocaleString()}</span>
                    </div>

                    {mode === 'full-house' && blockResult.byVariant && (
                      <div className="pt-3 border-t border-white/[0.06] space-y-2">
                        <div className="text-[10px] tracking-[0.2em] uppercase text-jelly-rust font-bold">
                          Breakdown by Block Thickness
                        </div>
                        {Object.entries(blockResult.byVariant).map(([vId, qty]) => {
                          const vObj = BLOCK_VARIANTS.find((b) => b.id === vId);
                          return (
                            <div key={vId} className="flex justify-between text-xs text-white/80">
                              <span>{vObj?.label}</span>
                              <span className="font-semibold text-white">{qty.toLocaleString()} blocks</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              ) : null}

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <Magnetic className="w-full">
                  <Link
                    to={transferUrl}
                    className="w-full py-4 px-6 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust rounded-xl flex items-center justify-center gap-2"
                  >
                    Transfer Estimate to Quote Enquiry <span>→</span>
                  </Link>
                </Magnetic>
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  className="w-full py-3.5 px-6 border border-white/15 text-white/75 text-[11px] font-bold tracking-[0.2em] uppercase hover:border-jelly-rust hover:text-jelly-rust transition-colors rounded-xl cursor-pointer"
                >
                  Download Preliminary Report (.TXT)
                </button>
              </div>
            </div>

            {/* Mandatory Estimator Disclaimer */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-[11px] text-white/50 font-light leading-relaxed">
              <div className="text-[9px] tracking-[0.22em] font-bold uppercase text-white/60 mb-1.5">
                ESTIMATOR DISCLAIMER
              </div>
              Material estimates generated through JELLY ESTIMATE are intended for preliminary planning purposes only. Actual requirements may vary depending on construction drawings, block dimensions, joint thickness, workmanship, structural elements, site conditions, and wastage. Estimates should be verified by your structural engineer or site contractor prior to procurement. No public pricing is listed; quotations are confirmed per site delivery schedule.
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Wall Assembly synced to selected SCB / AAC block type */}
      <div className="mt-16 border-t border-white/[0.06]">
        <WallAssembly
          blockType={
            mode === 'full-house'
              ? houseSegments[0]?.variantId?.startsWith('aac-')
                ? 'aac'
                : 'scb'
              : variantId.startsWith('aac-')
              ? 'aac'
              : 'scb'
          }
          onBlockTypeChange={(nextType) => {
            const targetId = nextType === 'aac' ? 'aac-6-inch' : '6-inch';
            setVariantId(targetId);
            setJointMm(nextType === 'aac' ? 3 : 10);
          }}
        />
      </div>

      {/* Tailored Estimator Tagline Banner */}
      <TaglineBanner
        tagline="Accurate quantities. Zero guesswork before you build."
        brandMark="JELLY BRIICKS"
        brandSub="WE BUILT THE BASE."
      />
    </div>
  );
}
