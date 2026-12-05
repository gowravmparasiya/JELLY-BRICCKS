export const categoryBriefings = {
  all: {
    eyebrow: 'COMPLETE PORTFOLIO',
    title: 'Four Structural Material Lines',
    summary:
      'Every material supplied by Jelly Briicks by Marutii Rocks is manufactured or graded under controlled plant standards in Nelamangala, Bengaluru — suited for residential plots, multi-storey developments, and infrastructure works.',
    highlights: ['IS Specification Grade', 'Direct-From-Quarry Supply', 'Batch-Tested Consistency'],
  },
  bricks: {
    eyebrow: 'LINE 01 · SOLID CEMENT BRICKS',
    title: 'High-Density Load-Bearing Masonry',
    summary:
      'Pressed from graded granite aggregates and OPC cement, then cured for 72 hours inside 90%+ humidity mist chambers. Built for uniform joint thickness, low water absorption (<10%), and reliable compressive strength.',
    highlights: ['7.5 to 12 N/mm² Strength', '72h Mist-Curing', '<10% Water Absorption'],
  },
  blocks: {
    eyebrow: 'LINE 02 · SOLID CEMENT BLOCKS',
    title: 'Vibro-Compacted Concrete Masonry Blocks',
    summary:
      'High-density solid cement blocks pressed from graded granite aggregates and OPC cement, then mist-cured for 72 hours. Built in standard 400×200mm profiles for high load-bearing strength, low water absorption (<10%), and sound damping.',
    highlights: ['400×200×100 / 150 / 200mm', '7.5 to 12 N/mm² Strength', '72h Mist-Cured'],
  },
  aggregates: {
    eyebrow: 'LINE 03 · VSI GRANITE AGGREGATES',
    title: 'Uniform Cubical Crushed Stone',
    summary:
      'Processed through multi-stage cone crushers and Vertical Shaft Impactors (VSI) to produce cubical granite stones with low flakiness — improving concrete pumpability, density, and load transfer.',
    highlights: ['6mm · 12mm · 20mm · 40mm', 'Cubical VSI Shape', 'IS 383 Graded'],
  },
  sand: {
    eyebrow: 'LINE 04 · WASHED & CRUSHED SAND',
    title: 'Hydro-Cyclone Washed Fine Aggregates',
    summary:
      'Manufactured concrete sand (M-Sand), plastering sand (P-Sand), and C-Sand graded to Zone II and Zone IV — washed clean of clay, dust, and organic silt without disturbing riverbeds.',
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
      'Our 4-inch solid cement brick is sized for neat internal partitions, room dividers, and non-load-bearing masonry where uniform dimensions cut plaster thickness and speed up site work.',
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
      'Our core workhorse masonry unit for Karnataka residential and commercial builds. Delivering 10+ N/mm² compressive strength, the 6-inch solid brick balances heavy load capacity with practical carpet-area efficiency.',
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

  // Solid Cement Blocks
  {
    id: 11,
    slug: '4-inch',
    category: 'blocks',
    categorySlug: 'solid-cement-blocks',
    categoryLabel: 'Solid Cement Blocks',
    quoteMaterial: 'Solid Cement Blocks',
    name: '4" Solid Block',
    grade: 'Standard · Partition Block',
    img: '/assets/4-inch-aac-bg.png',
    specs: ['Size: 400×200×100mm', 'Strength: 7.5 N/mm²', 'Use: Internal partitions'],
    overview:
      'Dense 4-inch (100mm) vibro-compacted solid cement block built for internal room partitions, corridor walls, and apartment dividers where clean corners and strong anchor holding matter.',
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '400 × 200 × 100 mm' },
      { label: 'Dry Density', value: '~1,800 kg/m³' },
      { label: 'Compressive Strength', value: '7.5 N/mm²' },
      { label: 'Water Absorption', value: '< 10%' },
      { label: 'Curing Protocol', value: '72-Hour Mist Chamber' },
      { label: 'Dispatch Format', value: 'Stacked Tipper / Flatbed Loads' },
    ],
    idealApplications: [
      'Internal apartment, villa, and commercial office partitions',
      'Service shafts, utility rooms, and corridor boundary walls',
      'Low-height parapet and internal layout dividing walls',
    ],
    advantages: [
      'Dense granite-concrete body holds heavy wall cabinets, AC brackets, and fasteners',
      'Straight square edges cut mortar joint thickness and plaster consumption',
      'Mist-cured for 72 hours inside humidity chambers to prevent shrinkage cracking',
    ],
  },
  {
    id: 12,
    slug: '6-inch',
    category: 'blocks',
    categorySlug: 'solid-cement-blocks',
    categoryLabel: 'Solid Cement Blocks',
    quoteMaterial: 'Solid Cement Blocks',
    name: '6" Solid Block',
    grade: 'Heavy Duty · Wall Block',
    img: '/assets/6-inch-bg.png',
    specs: ['Size: 400×200×150mm', 'Strength: 10+ N/mm²', 'Use: Exterior & load-bearing walls'],
    overview:
      'Our primary 6-inch (150mm) solid cement block for residential and commercial walls. Pressed from crushed granite and OPC cement to reach 10+ N/mm² compressive strength with low water seepage.',
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '400 × 200 × 150 mm' },
      { label: 'Dry Density', value: '~1,800 kg/m³' },
      { label: 'Compressive Strength', value: '10+ N/mm²' },
      { label: 'Water Absorption', value: '< 10%' },
      { label: 'Curing Protocol', value: '72-Hour Mist Chamber' },
      { label: 'Dispatch Format', value: 'Direct Quarry / Plant Fleet' },
    ],
    idealApplications: [
      'Exterior perimeter walls and load-bearing residential structures',
      'RCC-framed apartment and commercial infill masonry walls',
      'Boundary walls and rain-exposed external facades',
    ],
    advantages: [
      'Uniform 400×200mm face covers masonry courses faster than traditional clay bricks',
      'Low water absorption (<10%) helps prevent damp patches and plaster peeling',
      'High compressive load capacity suitable for multi-storey walling',
    ],
  },
  {
    id: 13,
    slug: '8-inch',
    category: 'blocks',
    categorySlug: 'solid-cement-blocks',
    categoryLabel: 'Solid Cement Blocks',
    quoteMaterial: 'Solid Cement Blocks',
    name: '8" Solid Block',
    grade: 'Structural · Heavy Masonry',
    img: '/assets/8-inch-bg.png',
    specs: ['Size: 400×200×200mm', 'Strength: 12 N/mm²', 'Use: Compound, plinth & load walls'],
    overview:
      'Full 200mm-thick high-density solid cement block built for structural masonry, plinths, retaining sections, and boundary walls requiring 12 N/mm² load capacity and strong sound insulation.',
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '400 × 200 × 200 mm' },
      { label: 'Dry Density', value: '~1,800 kg/m³' },
      { label: 'Compressive Strength', value: '12 N/mm²' },
      { label: 'Water Absorption', value: '< 10%' },
      { label: 'Curing Protocol', value: '72-Hour Mist Chamber' },
      { label: 'Dispatch Format', value: 'Bulk Structural Dispatch' },
    ],
    idealApplications: [
      'Plinth courses, basement perimeter walls, and retaining masonry',
      'Heavy-duty load-bearing exterior walls and boundary compounds',
      'Industrial sheds, warehouses, and high-acoustic party walls',
    ],
    advantages: [
      '12 N/mm² structural strength handles heavy vertical and lateral wall loads',
      'Solid 200mm mass blocks noise transmission between adjacent rooms and units',
      'Low porosity resists moisture seepage along ground and plinth levels',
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
      'Cleanly screened 12mm granite aggregate made to mix evenly with 20mm stone in ready-mix and site-batched concrete — filling spaces around steel rebar without segregation.',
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
    categoryLabel: 'Washed & Crushed Sand',
    quoteMaterial: 'Washed & Crushed Sand',
    name: 'M-Sand (Concrete)',
    grade: 'Zone II — Concrete Grade',
    img: '/assets/sand-1.jpg',
    specs: ['Fineness Modulus: 2.6–3.0', 'Silt Content: <2%', 'Use: Structural concrete & RCC'],
    overview:
      'Hydro-cyclone washed Manufactured Sand graded strictly to IS 383 Zone II for structural RCC concrete. Free of river clay, shells, and organic silt — yielding higher compressive strength than unwashed river sand.',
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
      'Hydro-cyclone washing strips fine clay dust below 2%',
      'Replaces river-bed mining with reliable year-round supply',
    ],
  },
  {
    id: 6,
    slug: 'p-sand',
    category: 'sand',
    categorySlug: 'sand',
    categoryLabel: 'Washed & Crushed Sand',
    quoteMaterial: 'Washed & Crushed Sand',
    name: 'P-Sand (Plastering)',
    grade: 'Zone IV — Plaster Grade',
    img: '/assets/sand-2.jpg',
    specs: ['Fineness Modulus: 1.5–2.5', 'Silt Content: <3%', 'Use: Internal & external plastering'],
    overview:
      'Fine-fraction hydro-cyclone washed Plastering Sand screened to IS 383 Zone IV. Gives masons smooth troweling workability and clean wall finishes without coarse stone pop-outs or surface crazing.',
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
      'Balanced fine gradation reduces rebound loss during overhead plastering',
      'Low silt content prevents peeling and dampness patches beneath paint',
    ],
  },
  {
    id: 7,
    slug: 'c-sand',
    category: 'sand',
    categorySlug: 'sand',
    categoryLabel: 'Washed & Crushed Sand',
    quoteMaterial: 'Washed & Crushed Sand',
    name: 'C-Sand (Crushed Sand)',
    grade: 'Fine Finish · Multi-Use Sand',
    img: '/assets/c-sand.jpg',
    specs: ['Zero organic impurities', 'Hydro-cyclone washed', 'Use: High-grade mixes & masonry'],
    overview:
      'Clean crushed and washed fine aggregate made for dense concrete finishes, brick-laying mortar, and smooth wall plaster coats with zero clay or silt.',
    technicalSpecs: [
      { label: 'Processing', value: 'VSI Crushed & Hydro-Cyclone Washed' },
      { label: 'Organic Impurities', value: '0%' },
      { label: 'Particle Shape', value: 'Cubical Fine Matrix' },
      { label: 'Standard Compliance', value: 'IS 383 Compliant' },
      { label: 'Dispatch Format', value: 'Bulk Tipper / Metric Tonne' },
    ],
    idealApplications: [
      'High-grade exposed concrete and fair-faced structural pours',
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
  const normalizedCategory =
    categorySlug === 'aac-blocks' || categorySlug === 'aac' ? 'solid-cement-blocks' : categorySlug;
  return productsData.find(
    (p) => (p.categorySlug === normalizedCategory || p.category === normalizedCategory) && p.slug === slug
  );
}
