// Deterministic JELLY ESTIMATE Calculation Engine
// Supports Metric (m / cm) and Imperial (ft / in), 3 Hydro-Pressed Solid Cement Block variants (SCB-04, SCB-06, SCB-08)
// and 3 AAC Block variants (AAC-04, AAC-06, AAC-08), editable mortar joint allowance, wastage percentage, and tonnage.

export const CUBIC_FEET_TO_CUBIC_METERS = 0.028316846592;
const SQ_FT_TO_SQ_MM = 92903.04;
const SQ_M_TO_SQ_MM = 1_000_000;
const FT_TO_M = 0.3048;

export const BLOCK_VARIANTS = [
  {
    sku: 'SCB-04',
    id: '4-inch',
    type: 'solid',
    label: '4" Solid Cement Block',
    shortLabel: '4" Solid (SCB-04)',
    nominalIn: '16 × 8 × 4 in',
    nominalMm: '400 × 200 × 100 mm',
    defaultJointMm: 10,
    // 16 in × 8 in modular block face (406.4 × 203.2 mm)
    lengthMm: 406.4,
    heightMm: 203.2,
    thicknessMm: 101.6,
  },
  {
    sku: 'SCB-06',
    id: '6-inch',
    type: 'solid',
    label: '6" Solid Cement Block',
    shortLabel: '6" Solid (SCB-06)',
    nominalIn: '16 × 8 × 6 in',
    nominalMm: '400 × 200 × 150 mm',
    defaultJointMm: 10,
    lengthMm: 406.4,
    heightMm: 203.2,
    thicknessMm: 152.4,
  },
  {
    sku: 'SCB-08',
    id: '8-inch',
    type: 'solid',
    label: '8" Solid Cement Block',
    shortLabel: '8" Solid (SCB-08)',
    nominalIn: '16 × 8 × 8 in',
    nominalMm: '400 × 200 × 200 mm',
    defaultJointMm: 10,
    lengthMm: 406.4,
    heightMm: 203.2,
    thicknessMm: 203.2,
  },
  {
    sku: 'AAC-04',
    id: 'aac-4-inch',
    type: 'aac',
    label: '4" AAC Block',
    shortLabel: '4" AAC (AAC-04)',
    nominalIn: '24 × 8 × 4 in',
    nominalMm: '600 × 200 × 100 mm',
    defaultJointMm: 3,
    lengthMm: 600,
    heightMm: 200,
    thicknessMm: 100,
  },
  {
    sku: 'AAC-06',
    id: 'aac-6-inch',
    type: 'aac',
    label: '6" AAC Block',
    shortLabel: '6" AAC (AAC-06)',
    nominalIn: '24 × 8 × 6 in',
    nominalMm: '600 × 200 × 150 mm',
    defaultJointMm: 3,
    lengthMm: 600,
    heightMm: 200,
    thicknessMm: 150,
  },
  {
    sku: 'AAC-08',
    id: 'aac-8-inch',
    type: 'aac',
    label: '8" AAC Block',
    shortLabel: '8" AAC (AAC-08)',
    nominalIn: '24 × 8 × 8 in',
    nominalMm: '600 × 200 × 200 mm',
    defaultJointMm: 3,
    lengthMm: 600,
    heightMm: 200,
    thicknessMm: 200,
  },
];

export const AGGREGATE_MATERIALS = [
  { id: '6mm', label: '6mm Aggregate (Baby Jelly)', defaultDensity: 1.55 },
  { id: '12mm', label: '12mm Aggregate', defaultDensity: 1.58 },
  { id: '20mm', label: '20mm Aggregate', defaultDensity: 1.6 },
  { id: '40mm', label: '40mm Aggregate', defaultDensity: 1.55 },
  { id: 'stone-dust', label: 'Stone Dust', defaultDensity: 1.62 },
  { id: 'm-sand', label: 'M-Sand (Concrete Sand)', defaultDensity: 1.68 },
  { id: 'p-sand', label: 'P-Sand (Plastering Sand)', defaultDensity: 1.6 },
  { id: 'c-sand', label: 'C-Sand (Coarse / Crushed Sand)', defaultDensity: 1.65 },
];

export function toPositiveNum(val) {
  const n = Number(val);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function areaToSqMm(area, unit) {
  return unit === 'ft' ? area * SQ_FT_TO_SQ_MM : area * SQ_M_TO_SQ_MM;
}

export function sqMmToSqFt(sqMm) {
  return sqMm / SQ_FT_TO_SQ_MM;
}

export function sqMmToSqM(sqMm) {
  return sqMm / SQ_M_TO_SQ_MM;
}

export function calculateBlockCount({
  length,
  height,
  unit = 'ft',
  deductionArea = 0,
  variantId = '6-inch',
  jointMm = 10,
  wastagePct = 5,
}) {
  const variant = BLOCK_VARIANTS.find((b) => b.id === variantId) || BLOCK_VARIANTS[1];
  const len = toPositiveNum(length);
  const hgt = toPositiveNum(height);
  const ded = Math.max(0, Number(deductionArea) || 0);
  const jnt = Math.max(0, Number(jointMm) || 0);
  const wst = Math.max(0, Number(wastagePct) || 0);

  const grossInputArea = len * hgt;
  const clampedDeduction = Math.min(ded, grossInputArea);
  const netInputArea = Math.max(0, grossInputArea - clampedDeduction);

  const grossSqMm = areaToSqMm(grossInputArea, unit);
  const deductionSqMm = areaToSqMm(clampedDeduction, unit);
  const netSqMm = areaToSqMm(netInputArea, unit);

  const effectiveFaceAreaMm2 = (variant.lengthMm + jnt) * (variant.heightMm + jnt);
  const exactBlocksNoWastage = effectiveFaceAreaMm2 > 0 ? netSqMm / effectiveFaceAreaMm2 : 0;
  const estimatedBlocks = netSqMm > 0 ? Math.ceil(exactBlocksNoWastage * (1 + wst / 100)) : 0;

  return {
    variant,
    grossSqFt: sqMmToSqFt(grossSqMm),
    grossSqM: sqMmToSqM(grossSqMm),
    deductionSqFt: sqMmToSqFt(deductionSqMm),
    deductionSqM: sqMmToSqM(deductionSqMm),
    netSqFt: sqMmToSqFt(netSqMm),
    netSqM: sqMmToSqM(netSqMm),
    rawBlocks: Math.ceil(exactBlocksNoWastage),
    estimatedBlocks,
    wastagePct: wst,
    jointMm: jnt,
  };
}

export function calculateVolumeAndTonnage({
  length,
  width,
  depth,
  unit = 'ft',
  bulkDensity = 1.6,
}) {
  const len = toPositiveNum(length);
  const wid = toPositiveNum(width);
  const dep = toPositiveNum(depth);
  const dens = toPositiveNum(bulkDensity);

  const rawVolume = len * wid * dep;
  const cubicFeet = unit === 'ft' ? rawVolume : rawVolume / CUBIC_FEET_TO_CUBIC_METERS;
  const cubicMeters = unit === 'ft' ? rawVolume * CUBIC_FEET_TO_CUBIC_METERS : rawVolume;
  const metricTonnes = cubicMeters * dens;

  return {
    cubicFeet,
    cubicMeters,
    metricTonnes,
    bulkDensity: dens,
    unitLabel: unit === 'ft' ? 'ft' : 'm',
    conversionNote: `${len} × ${wid} × ${dep} ${unit === 'ft' ? 'ft' : 'm'}`,
  };
}

/**
 * Simple deterministic parser for pasted natural-language dimensions.
 * Never invents missing measurements; parses explicit "LxH" or doors/windows dimensions.
 */
export function parseNaturalDimensionsText(text = '') {
  const normalized = text.toLowerCase();
  const unit = /\b(m|meter|meters|metre|metres)\b/.test(normalized) ? 'm' : 'ft';

  // Match wall dimensions like "20 x 10", "20x10 ft"
  const wallMatch = normalized.match(/(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)/);
  const length = wallMatch ? Number(wallMatch[1]) : 0;
  const height = wallMatch ? Number(wallMatch[2]) : 0;

  let deductionsSq = 0;
  const doorMatch = normalized.match(/(\d+)\s*door[s]?\s*(?:(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*sq)/);
  if (doorMatch) {
    const count = Number(doorMatch[1]) || 1;
    if (doorMatch[2] && doorMatch[3]) deductionsSq += count * Number(doorMatch[2]) * Number(doorMatch[3]);
    else if (doorMatch[4]) deductionsSq += count * Number(doorMatch[4]);
    else deductionsSq += count * (unit === 'ft' ? 21 : 1.95);
  }

  const winMatch = normalized.match(/(\d+)\s*window[s]?\s*(?:(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*sq)/);
  if (winMatch) {
    const count = Number(winMatch[1]) || 1;
    if (winMatch[2] && winMatch[3]) deductionsSq += count * Number(winMatch[2]) * Number(winMatch[3]);
    else if (winMatch[4]) deductionsSq += count * Number(winMatch[4]);
    else deductionsSq += count * (unit === 'ft' ? 16 : 1.48);
  }

  const isAac = /\baac\b/.test(normalized);
  const sizeKey = /\b8\s*(?:inch|in|")\b/.test(normalized)
    ? '8-inch'
    : /\b4\s*(?:inch|in|")\b/.test(normalized)
    ? '4-inch'
    : '6-inch';
  const variantId = isAac ? `aac-${sizeKey}` : sizeKey;

  return {
    parsed: Boolean(length > 0 && height > 0),
    length,
    height,
    deductionsSq,
    unit,
    variantId,
    ftMultiplier: FT_TO_M,
  };
}
