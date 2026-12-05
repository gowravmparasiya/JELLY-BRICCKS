export const categoryBriefings = {
  all: {
    eyebrow: 'COMPLETE PORTFOLIO',
    title: 'Four Structural Material Lines',
    summary:
      'Every material supplied by Jelly Briicks by Marutii Rocks is manufactured or processed under controlled grading and curing standards in Nelamangala, Bengaluru — engineered for residential plots, multi-storey developments, and infrastructure works.',
    highlights: ['IS Specification Grade', 'Direct-From-Quarry Supply', 'Batch-Tested Consistency'],
  },
  bricks: {
    eyebrow: 'LINE 01 · SOLID CEMENT BRICKS',
    title: 'High-Density Load-Bearing Masonry',
    summary:
      'Pressed from graded granite aggregates and OPC cement, then cured for 72 hours inside 90%+ humidity mist chambers. Built for uniform joint thickness, low water absorption (<10%), and reliable compressive strength.',
    highlights: ['7.5 to 12 N/mm² Strength', '72h Mist-Curing', '<10% Water Absorption'],
  },
  aac: {
    eyebrow: 'LINE 02 · AAC BLOCKS',
    title: 'Lightweight Autoclaved Thermal Blocks',
    summary:
      'High-pressure steam autoclaved blocks weighing roughly one-third of conventional concrete masonry. Reduces structural dead load on multi-storey frames while cutting cooling demand and accelerating wall erection.',
    highlights: ['550–650 kg/m³ Density', '0.16 W/mK Thermal Rating', 'Up to 4-Hr Fire Resistance'],
  },
  aggregates: {
    eyebrow: 'LINE 03 · VSI GRANITE AGGREGATES',
    title: 'Precision-Crushed Cubical Stone',
    summary:
      'Processed through multi-stage cone crushers and Vertical Shaft Impactors (VSI) to produce cubical granite particles with low flakiness — maximizing concrete pumpability, density, and structural interlock.',
    highlights: ['6mm · 12mm · 20mm · 40mm', 'Cubical VSI Geometry', 'IS 383 Graded'],
  },
  sand: {
    eyebrow: 'LINE 04 · ENGINEERED SAND',
    title: 'Hydro-Cyclone Washed Fine Aggregates',
    summary:
      'Zero-riverbed-depletion manufactured sands separated into Zone II concrete grade (M-Sand), Zone IV plastering grade (P-Sand), and precision C-Sand — washed to remove clay, dust, and organic impurities.',
    highlights: ['<2% Silt Content (M-Sand)', 'Zone II & Zone IV Graded', 'Hydro-Cyclone Washed'],
  },
};

export const productsData = [
  // Bricks
  {
    id: 8,
    slug: '4-inch',
    category: 'bricks',
    categorySlug: 'solid-cement-bricks',
    categoryLabel: 'Solid Cement Bricks',
    quoteMaterial: 'Solid Cement Bricks',
    name: '4" Solid Brick',
    grade: 'Standard · Partition Grade',
    img: '/assets/4-inch-bg.png',
    specs: ['Size: 400×200×100mm', 'Strength: 7.5 N/mm²', 'Use: Internal partition walls'],
    overview:
      'Our 4-inch solid cement brick is calibrated for crisp internal partitions, room dividers, and non-load-bearing masonry where dimensional precision saves plastering thickness and speeds up site execution.',
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '400 × 200 × 100 mm' },
      { label: 'Compressive Strength', value: '7.5 N/mm²' },
      { label: 'Water Absorption', value: '< 10%' },
      { label: 'Curing Protocol', value: '72-Hour Mist Chamber' },
      { label: 'Dry Density', value: '~1,800 kg/m³' },
      { label: 'Dispatch Format', value: 'Stacked Tipper / Flatbed Loads' },
    ],
    idealApplications: [
      'Internal residential and commercial partition walls',
      'Toilet shafts, utility enclosures, and duct walls',
      'Low-height boundary and parapet walls',
      'Dry-stack or thin-joint cement mortar masonry',
    ],
    advantages: [
      'Sharp uniform edges reduce plaster thickness and mortar consumption',
      'Mist-cured for 72 hours to prevent hairline drying cracks',
      'Strong screw and wall-anchor holding capacity for cabinetry and fixtures',
    ],
  },
  {
    id: 9,
    slug: '6-inch',
    category: 'bricks',
    categorySlug: 'solid-cement-bricks',
    categoryLabel: 'Solid Cement Bricks',
    quoteMaterial: 'Solid Cement Bricks',
    name: '6" Solid Brick',
    grade: 'Heavy Duty · Load-Bearing',
    img: '/assets/6-inch-solid-blocks.jpg',
    specs: ['Size: 400×200×150mm', 'Strength: 10+ N/mm²', 'Use: Load-bearing walls'],
    overview:
      'Engineered as our core workhorse masonry unit for Karnataka residential and commercial builds. Delivering 10+ N/mm² compressive strength, the 6-inch solid brick balances robust structural load capacity with clean carpet-area efficiency.',
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '400 × 200 × 150 mm' },
      { label: 'Compressive Strength', value: '10+ N/mm²' },
      { label: 'Water Absorption', value: '< 10%' },
      { label: 'Curing Protocol', value: '72-Hour Mist Chamber' },
      { label: 'Dry Density', value: '~1,800 kg/m³' },
      { label: 'Dispatch Format', value: 'Direct Quarry / Plant Fleet' },
    ],
    idealApplications: [
      'Exterior perimeter and load-bearing structural walls',
      'G+1 and G+2 load-bearing residential structures',
      'Compound walls, security walls, and retaining masonry',
      'High-exposure exterior walls requiring damp resistance',
    ],
    advantages: [
      'Nearly triple the compressive strength of typical red clay bricks',
      'Low water absorption (<10%) protects exterior plaster against efflorescence',
      'Consistent 150mm thickness speeds up plumb masonry courses',
    ],
  },
  {
    id: 10,
    slug: '8-inch',
    category: 'bricks',
    categorySlug: 'solid-cement-bricks',
    categoryLabel: 'Solid Cement Bricks',
    quoteMaterial: 'Solid Cement Bricks',
    name: '8" Solid Brick',
    grade: 'Structural · Foundation Grade',
    img: '/assets/8-inch-bg.png',
    specs: ['Size: 400×200×200mm', 'Strength: 12 N/mm²', 'Use: Foundation / Plinth'],
    overview:
      'Maximum-mass solid concrete masonry unit built for heavy structural zones — plinths, basements, retaining walls, and industrial bays requiring 12 N/mm² compressive resilience and superior acoustic isolation.',
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '400 × 200 × 200 mm' },
      { label: 'Compressive Strength', value: '12 N/mm²' },
      { label: 'Water Absorption', value: '< 10%' },
      { label: 'Curing Protocol', value: '72-Hour Mist Chamber' },
      { label: 'Dry Density', value: '~1,800 kg/m³' },
      { label: 'Dispatch Format', value: 'Bulk Structural Dispatch' },
    ],
    idealApplications: [
      'Plinth beams, sub-grade masonry, and basement perimeter walls',
      'Heavy-duty load-bearing walls and retaining structures',
      'Industrial warehouse bays and machinery enclosures',
      'High-acoustic-isolation walls between adjacent units',
    ],
    advantages: [
      '12 N/mm² structural strength handles heavy vertical and lateral loads',
      'Dense matrix resists groundwater seepage in plinth zones',
      'Replaces double-brick thickness with a single uniform course',
    ],
  },

  // AAC Blocks
  {
    id: 11,
    slug: '4-inch',
    category: 'aac',
    categorySlug: 'aac-blocks',
    categoryLabel: 'AAC Blocks',
    quoteMaterial: 'AAC Blocks',
    name: '4" AAC Block',
    grade: 'Lightweight · Internal Partition',
    img: '/assets/4-inch-aac-bg.png',
    specs: ['Size: 600×200×100mm', 'Density: 550–650 kg/m³', 'Use: Internal partitions'],
    overview:
      'Precision wire-cut Autoclaved Aerated Concrete block tailored for fast internal room partitioning in apartments, offices, and villas. Easy to chase for electrical and plumbing conduits with minimal breakage.',
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '600 × 200 × 100 mm' },
      { label: 'Oven-Dry Density', value: '550–650 kg/m³' },
      { label: 'Compressive Strength', value: '3 – 4.5 N/mm²' },
      { label: 'Thermal Conductivity (k)', value: '0.16 W/mK' },
      { label: 'Fire Resistance', value: 'Up to 4 Hours' },
      { label: 'Bonding', value: 'Compatible with Thin-Bed Block Adhesive' },
    ],
    idealApplications: [
      'High-rise apartment and commercial interior partitions',
      'Renovation and extension floors requiring minimal added dead weight',
      'Office cabins, hospitality rooms, and acoustic interior walls',
    ],
    advantages: [
      '1/3rd the weight of clay/concrete masonry reduces structural steel demand',
      '600mm block length covers wall area roughly 3× faster than standard bricks',
      'Precision flat faces work seamlessly with 3mm thin-bed adhesive mortar',
    ],
  },
  {
    id: 12,
    slug: '6-inch',
    category: 'aac',
    categorySlug: 'aac-blocks',
    categoryLabel: 'AAC Blocks',
    quoteMaterial: 'AAC Blocks',
    name: '6" AAC Block',
    grade: 'Thermal · Standard Wall',
    img: '/assets/6-inch-bg.png',
    specs: ['Size: 600×200×150mm', 'Insulation: 0.16 W/mK', 'Use: Exterior infill walls'],
    overview:
      'Our most specified AAC dimension for modern multi-storey external walls and framed residential builds. Combines cellular thermal insulation with rapid block-laying productivity.',
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '600 × 200 × 150 mm' },
      { label: 'Oven-Dry Density', value: '550–650 kg/m³' },
      { label: 'Compressive Strength', value: '3 – 4.5 N/mm²' },
      { label: 'Thermal Conductivity (k)', value: '0.16 W/mK' },
      { label: 'Fire Resistance', value: 'Up to 4 Hours' },
      { label: 'Lifecycle Benefit', value: 'Up to 30% HVAC Cooling Savings' },
    ],
    idealApplications: [
      'Exterior infill walls on RCC-framed residential and commercial buildings',
      'Sun-facing facades requiring passive heat reduction',
      'Multi-storey housing developments and IT campuses',
    ],
    advantages: [
      'Trapped air pockets keep interiors cooler and cut HVAC operational energy',
      'Non-combustible mineral matrix provides up to 4-hour fire protection',
      'Easy saw-cutting on site reduces material offcut wastage',
    ],
  },
  {
    id: 13,
    slug: '8-inch',
    category: 'aac',
    categorySlug: 'aac-blocks',
    categoryLabel: 'AAC Blocks',
    quoteMaterial: 'AAC Blocks',
    name: '8" AAC Block',
    grade: 'Max Insulation · Acoustic Wall',
    img: '/assets/8-inch-bg.png',
    specs: ['Size: 600×200×200mm', 'Fire: 4-hour rated', 'Use: High-thermal exterior walls'],
    overview:
      'Full 200mm-thick Autoclaved Aerated Concrete block engineered for maximum thermal buffering, acoustic privacy, and heavy fire-compartment walls in commercial towers, hospitals, and luxury homes.',
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '600 × 200 × 200 mm' },
      { label: 'Oven-Dry Density', value: '550–650 kg/m³' },
      { label: 'Compressive Strength', value: '3 – 4.5 N/mm²' },
      { label: 'Thermal Conductivity (k)', value: '0.16 W/mK' },
      { label: 'Fire Resistance', value: 'Up to 4 Hours' },
      { label: 'HVAC Efficiency', value: 'Up to 30% Cooling Load Reduction' },
    ],
    idealApplications: [
      'Fire-rated shafts, staircase cores, and corridor boundary walls',
      'West/south-facing thermal envelope walls in hot climates',
      'Hospitals, schools, hotels, and studio acoustic partitions',
    ],
    advantages: [
      'Maximum thermal and sound attenuation in a single-layer masonry wall',
      'Lightweight 200mm unit drastically reduces crane and labor strain',
      'Dimensional accuracy cuts gypsum/cement plastering thickness',
    ],
  },

  // Aggregates
  {
    id: 1,
    slug: '6mm',
    category: 'aggregates',
    categorySlug: 'aggregates',
    categoryLabel: 'Crushed Aggregates',
    quoteMaterial: 'Granite Aggregates',
    name: '6mm Aggregate',
    grade: 'Fine Grade · Baby Jelly',
    img: '/assets/agg-6mm.jpg',
    specs: ['Size: 4–8mm', 'Shape: Cubical VSI', 'Use: Precast, pavers & fine RCC'],
    overview:
      'Fine-fraction crushed granite ("baby jelly") processed through VSI crushers and vibrating multi-deck screens. Ideal where standard 20mm stone is too coarse for tight reinforcement spacing, screed beds, or precast finishes.',
    technicalSpecs: [
      { label: 'Particle Size Range', value: '4 – 8 mm' },
      { label: 'Particle Shape', value: 'Cubical VSI Crushed' },
      { label: 'Parent Rock', value: 'Hard Granite' },
      { label: 'Standard Compliance', value: 'IS 383 Graded' },
      { label: 'Dispatch Format', value: 'Bulk Tipper / Metric Tonne' },
    ],
    idealApplications: [
      'Precast concrete blocks, interlocking pavers, and kerb stones',
      'Flooring screeds, waterproofed roof slopes, and thin RCC fins',
      'Pipe bedding and densely reinforced architectural concrete',
    ],
    advantages: [
      'Cubical granite geometry packs densely with low void ratios',
      'Cleanly screened to avoid oversized flaky chips',
      'Consistent grading improves surface finish on precast molds',
    ],
  },
  {
    id: 2,
    slug: '12mm',
    category: 'aggregates',
    categorySlug: 'aggregates',
    categoryLabel: 'Crushed Aggregates',
    quoteMaterial: 'Granite Aggregates',
    name: '12mm Aggregate',
    grade: 'Standard Grade · RCC Mix',
    img: '/assets/agg-12mm.jpg',
    specs: ['Size: 10–14mm', 'Shape: Cubical VSI', 'Use: RCC slabs, beams & columns'],
    overview:
      'Precision-screened 12mm granite aggregate engineered to blend seamlessly with 20mm stone in ready-mix and site-batched concrete — filling intermediate voids around congested steel rebar without segregation.',
    technicalSpecs: [
      { label: 'Particle Size Range', value: '10 – 14 mm' },
      { label: 'Particle Shape', value: 'Cubical VSI Crushed' },
      { label: 'Parent Rock', value: 'Hard Granite' },
      { label: 'Standard Compliance', value: 'IS 383 Graded' },
      { label: 'Dispatch Format', value: 'Bulk Tipper / Metric Tonne' },
    ],
    idealApplications: [
      'Pumped Ready-Mix Concrete (RMC) for slabs, beams, and shear walls',
      'Densely reinforced structural columns and staircases',
      'Bituminous asphalt wearing courses and precast elements',
    ],
    advantages: [
      'Improves concrete pumpability and reduces honeycombing near rebar',
      'Low flakiness index lowers water and cement paste demand',
      'Blends cleanly with 20mm aggregate for optimal IS 383 grading curves',
    ],
  },
  {
    id: 3,
    slug: '20mm',
    category: 'aggregates',
    categorySlug: 'aggregates',
    categoryLabel: 'Crushed Aggregates',
    quoteMaterial: 'Granite Aggregates',
    name: '20mm Aggregate',
    grade: 'Structural Grade · Primary RCC',
    img: '/assets/agg-20mm.jpg',
    specs: ['Size: 18–22mm', 'Shape: Cubical VSI', 'Use: Foundations & M30+ concrete'],
    overview:
      'The primary structural coarse aggregate for M20 through M40+ reinforced concrete. VSI shaping eliminates needle-like flaky pieces so every batch achieves high compressive strength and reliable workability.',
    technicalSpecs: [
      { label: 'Particle Size Range', value: '18 – 22 mm' },
      { label: 'Particle Shape', value: 'Cubical VSI Crushed' },
      { label: 'Parent Rock', value: 'Hard Granite' },
      { label: 'Standard Compliance', value: 'IS 383 Graded' },
      { label: 'Dispatch Format', value: 'Bulk Tipper / Metric Tonne' },
    ],
    idealApplications: [
      'Structural footings, pile caps, columns, beams, and roof slabs',
      'High-strength M25–M40+ Ready-Mix Concrete (RMC) plants',
      'Bridges, industrial floor slabs, and heavy commercial frames',
    ],
    advantages: [
      'Superior aggregate-cement bond from rough, unweathered granite faces',
      'Consistent 18–22mm sizing maintains predictable concrete slump',
      'Direct-from-quarry dispatch ensures steady supply for large pours',
    ],
  },
  {
    id: 4,
    slug: '40mm',
    category: 'aggregates',
    categorySlug: 'aggregates',
    categoryLabel: 'Crushed Aggregates',
    quoteMaterial: 'Granite Aggregates',
    name: '40mm Aggregate',
    grade: 'Heavy Grade · Mass Concrete & Roads',
    img: '/assets/agg-40mm.jpg',
    specs: ['Size: 35–45mm', 'Shape: Cubical', 'Use: PCC, mass concrete & roads'],
    overview:
      'Coarse structural granite crushed for Plain Cement Concrete (PCC) beds, mass foundations, Wet Mix Macadam (WMM), and heavy civil drainage/sub-base layers.',
    technicalSpecs: [
      { label: 'Particle Size Range', value: '35 – 45 mm' },
      { label: 'Particle Shape', value: 'Cubical Crushed Granite' },
      { label: 'Parent Rock', value: 'Hard Granite' },
      { label: 'Standard Compliance', value: 'IS 383 / MORTH Compliant' },
      { label: 'Dispatch Format', value: 'Bulk Tipper / Metric Tonne' },
    ],
    idealApplications: [
      'Plain Cement Concrete (PCC) blinding beds beneath footings',
      'Mass concrete foundations, retaining gravity walls, and plinth fills',
      'Road sub-base layers, French drains, and railway/site haul roads',
    ],
    advantages: [
      'High bearing stiffness minimizes settlement under heavy loads',
      'Reduces cement consumption in mass unreinforced concrete pours',
      'Hard granite resists crushing under roller compaction',
    ],
  },

  // Sand
  {
    id: 5,
    slug: 'm-sand',
    category: 'sand',
    categorySlug: 'sand',
    categoryLabel: 'Engineered Sand',
    quoteMaterial: 'Engineered Sand',
    name: 'M-Sand (Concrete)',
    grade: 'Zone II — Concrete Grade',
    img: '/assets/sand-1.jpg',
    specs: ['Fineness Modulus: 2.6–3.0', 'Silt Content: <2%', 'Use: Structural concrete & RCC'],
    overview:
      'Hydro-cyclone washed Manufactured Sand graded strictly to IS 383 Zone II for structural RCC concrete. Completely free of river clay, shells, and organic silt — yielding higher compressive strength than unwashed river sand.',
    technicalSpecs: [
      { label: 'Gradation Zone', value: 'IS 383 Zone II' },
      { label: 'Fineness Modulus', value: '2.6 – 3.0' },
      { label: 'Silt & Ultra-Fine Content', value: '< 2% (Hydro-Cyclone Washed)' },
      { label: 'Organic Impurities', value: 'Zero (Virgin Granite)' },
      { label: 'Dispatch Format', value: 'Bulk Tipper / Metric Tonne' },
    ],
    idealApplications: [
      'All structural RCC concrete (footings, columns, beams, slabs)',
      'Ready-Mix Concrete (RMC) batching and precast production',
      'High-strength concrete masonry and load-bearing brickwork',
    ],
    advantages: [
      'Consistent particle curve reduces water demand and shrinkage cracks',
      'Hydro-cyclone washing strips deleterious micro-dust below 2%',
      '100% river-conservation alternative with year-round availability',
    ],
  },
  {
    id: 6,
    slug: 'p-sand',
    category: 'sand',
    categorySlug: 'sand',
    categoryLabel: 'Engineered Sand',
    quoteMaterial: 'Engineered Sand',
    name: 'P-Sand (Plastering)',
    grade: 'Zone IV — Plaster Grade',
    img: '/assets/sand-2.jpg',
    specs: ['Fineness Modulus: 1.5–2.5', 'Silt Content: <3%', 'Use: Internal & external plastering'],
    overview:
      'Fine-fraction hydro-cyclone washed Plastering Sand screened specifically to IS 383 Zone IV. Gives masons butter-smooth troweling workability and crisp wall finishes without coarse stone pop-outs or shrinkage crazing.',
    technicalSpecs: [
      { label: 'Gradation Zone', value: 'IS 383 Zone IV' },
      { label: 'Fineness Modulus', value: '1.5 – 2.5' },
      { label: 'Silt Content', value: '< 3% (Hydro-Cyclone Washed)' },
      { label: 'Surface Finish', value: 'Smooth Trowel-Ready Gradation' },
      { label: 'Dispatch Format', value: 'Bulk Tipper / Metric Tonne' },
    ],
    idealApplications: [
      'Internal wall and ceiling cement plastering',
      'Exterior weatherproof facade plastering and sponge finishes',
      'Tile bedding mortar and masonry pointing',
    ],
    advantages: [
      'Eliminates on-site river sand sieving labor and material wastage',
      'Balanced fine gradation minimizes rebound loss during overhead plastering',
      'Low silt content prevents peeling and dampness patches beneath paint',
    ],
  },
  {
    id: 7,
    slug: 'c-sand',
    category: 'sand',
    categorySlug: 'sand',
    categoryLabel: 'Engineered Sand',
    quoteMaterial: 'Engineered Sand',
    name: 'C-Sand (Crushed Sand)',
    grade: 'Premium Finish · Multi-Use Fine',
    img: '/assets/c-sand.jpg',
    specs: ['Zero organic impurities', 'Hydro-cyclone washed', 'Use: High-grade mixes & masonry'],
    overview:
      'Precision-crushed and washed fine aggregate engineered for dense concrete finishes, brick-laying mortar, and smooth architectural plaster substrates with zero deleterious clay or silt.',
    technicalSpecs: [
      { label: 'Processing', value: 'VSI Crushed & Hydro-Cyclone Washed' },
      { label: 'Organic Impurities', value: '0%' },
      { label: 'Particle Shape', value: 'Cubical Fine Matrix' },
      { label: 'Standard Compliance', value: 'IS 383 Compliant' },
      { label: 'Dispatch Format', value: 'Bulk Tipper / Metric Tonne' },
    ],
    idealApplications: [
      'High-grade architectural concrete and exposed fair-faced pours',
      'High-bond masonry mortar for solid cement bricks',
      'Base coat plastering and screed leveling layers',
    ],
    advantages: [
      'Clean washed grains improve mortar adhesion and early set strength',
      'Zero seasonal variation unlike natural river-bed deposits',
      'Lowers putty and primer consumption on finished walls',
    ],
  },
];

export function findProduct(categorySlug, slug) {
  return productsData.find(
    (p) => (p.categorySlug === categorySlug || p.category === categorySlug) && p.slug === slug
  );
}
