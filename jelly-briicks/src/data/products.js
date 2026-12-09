export const categoryBriefings = {
  all: {
    eyebrow: 'COMPLETE PORTFOLIO · 4 CORE DIVISIONS',
    title: 'Precision-Engineered Construction Materials',
    summary:
      'From hydro-pressed solid cement blocks and precision wire-cut AAC blocks to Magadi-quarried calibrated granite aggregates and graded construction sands — manufactured and dispatched from Nelamangala across Bengaluru.',
    highlights: ['Nelamangala & Bengaluru Supply', 'Hydraulic-Pressed Solid & AAC Blocks', 'Magadi Quarry & Nelamangala Plant'],
    img: '/assets/granite-quarry.jpg',
    imgPos: 'object-center',
    imgAlt: 'Active granite quarry extraction pit in Magadi supplying Marutii Rocks',
    imgBadge: 'Quarried in Magadi · Manufactured in Nelamangala',
  },
  blocks: {
    eyebrow: 'LINE 01 · SOLID CEMENT BLOCKS',
    title: 'Hydro-Pressed Solid Cement Blocks',
    summary:
      'Automatic hydraulic-pressed solid concrete blocks produced in 4", 6", and 8" nominal thicknesses (400 × 200 × 100 / 150 / 200 mm) with an approximate compressive strength of ~6 N/mm², cured naturally via water curing for 15–21 days.',
    highlights: ['Approx. ~6 N/mm² Strength', 'Water Curing (15–21 Days)', '400 × 200 mm Nominal Face'],
    img: '/assets/6-inch-solid-blocks.jpg',
    imgPos: 'object-center',
    imgAlt: 'Stacked hydro-pressed solid cement blocks',
    imgBadge: 'SCB-04 · SCB-06 · SCB-08',
  },
  aac: {
    eyebrow: 'LINE 02 · AAC BLOCKS',
    title: 'Autoclaved Aerated Concrete Blocks',
    summary:
      'Lightweight precision wire-cut white AAC blocks in 4", 6", and 8" modular thicknesses (600 × 200 × 100 / 150 / 200 mm) for fast installation, lower structural dead-load, and superior thermal insulation.',
    highlights: ['600 × 200 mm Modular Face', 'Thin-Bed Adhesive Ready (3 mm)', 'Thermal & Acoustic Efficiency'],
    img: '/assets/aac-6inch.png',
    imgPos: 'object-center',
    imgAlt: 'Wire-cut white Autoclaved Aerated Concrete 6-inch AAC blocks',
    imgBadge: 'AAC-04 · AAC-06 · AAC-08',
  },
  aggregates: {
    eyebrow: 'LINE 03 · AGGREGATES',
    title: 'Calibrated Granite Aggregates & Stone Dust',
    summary:
      'Crushed hard-rock aggregates from our Magadi quarry sorted across 6mm, 12mm, 20mm, 40mm, and graded stone dust fractions for structural concreting, road bases, precast work, and block manufacturing.',
    highlights: ['Angular Cubical Crushing', 'Screened Uniform Fractions', 'Nelamangala & Bengaluru Tipper Dispatch'],
    img: '/assets/crusher-conveyor-plant.jpg',
    imgPos: 'object-[center_42%]',
    imgAlt: 'Crushed granite aggregate conveyor plant and stockpiles at Marutii Rocks',
    imgBadge: '6mm · 12mm · 20mm · 40mm · Dust',
  },
  sand: {
    eyebrow: 'LINE 04 · CONSTRUCTION SANDS',
    title: 'Manufactured M-Sand, P-Sand & C-Sand',
    summary:
      'Crushed rock M-Sand, plastering P-Sand, and C-Sand produced for concrete mixes, blockwork mortar, and smooth wall plastering — graded to support clean site workability per mix design.',
    highlights: ['Washed & Graded Fractions', 'Zero River Sand Dredging', 'Ready Mix & Site Delivery'],
    img: '/assets/sand-2.jpg',
    imgPos: 'object-center',
    imgAlt: 'Stockpile of graded M-Sand construction sand product',
    imgBadge: 'M-Sand · P-Sand · C-Sand',
  },
};

export const productsData = [
  // ── 01 · Hydro-Pressed Solid Cement Blocks ─────────────────────────────────────────
  {
    id: 1,
    category: 'blocks',
    categorySlug: 'solid-cement-blocks',
    categoryLabel: 'Solid Cement Blocks',
    quoteMaterial: 'Solid Cement Blocks',
    name: '4" Solid Cement Block',
    slug: '4-inch',
    grade: 'SKU: SCB-04 · Partition Walling',
    specs: ['Nominal Size: 400 × 200 × 100 mm', 'Approx. Strength: ~6 N/mm²', 'Water Curing: 15–21 Days'],
    img: '/assets/stack-4inch-solid-blocks.jpg',
    gallery: [
      { src: '/assets/stack-4inch-solid-blocks.jpg', label: 'Stacked Yard Batch' },
      { src: '/assets/site-4inch-solid-blocks.jpg', label: 'Site Masonry Wall' },
    ],
    siteImg: '/assets/site-4inch-solid-blocks.jpg',
    siteCaption: 'Actual Site Showcase — 4-Inch Hydro-Pressed Solid Cement Blocks In Industrial Shed Construction',
    extraShowcases: [
      {
        src: '/assets/stack-4inch-solid-blocks.jpg',
        caption: 'Stacked 4-Inch Hydro-Pressed Solid Cement Blocks — Delivered On Site',
      },
    ],
    overview:
      'Hydro-pressed 4-inch solid concrete cement block (400 × 200 × 100 mm) direct from factory — engineered for clean interior partition walls and non-load-bearing utility dividers, water-cured for 15–21 days and dispatched by tractor load or wholesale delivery across Nelamangala & Bangalore.',
    idealApplications: [
      'Internal residential and apartment partitions',
      'Commercial cabin and corridor walls',
      'Utility shafts and duct enclosures',
      'Low-dead-load non-structural infills',
    ],
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '400 × 200 × 100 mm (16" × 8" × 4")' },
      { label: 'Manufacturing Method', value: 'Automatic Hydraulic Press (Hydro-Pressed)' },
      { label: 'Compressive Strength', value: '~6 N/mm² (Approx.)' },
      { label: 'Curing Protocol', value: 'Water Curing (15–21 Days)' },
      { label: 'Key Raw Mix', value: '6 mm Granite Aggregates, Stone Dust & Cement' },
      { label: 'Service Area', value: 'Nelamangala, Bengaluru & Surrounding Sites' },
    ],
  },
  {
    id: 2,
    category: 'blocks',
    categorySlug: 'solid-cement-blocks',
    categoryLabel: 'Solid Cement Blocks',
    quoteMaterial: 'Solid Cement Blocks',
    name: '6" Solid Cement Block',
    slug: '6-inch',
    grade: 'SKU: SCB-06 · Primary Structural Walling',
    specs: ['Nominal Size: 400 × 200 × 150 mm', 'Approx. Strength: ~6 N/mm²', 'Water Curing: 15–21 Days'],
    img: '/assets/6-inch-solid-blocks.jpg',
    gallery: [
      { src: '/assets/6-inch-solid-blocks.jpg', label: 'Stacked 6" Solid Batch' },
      { src: '/assets/dmy-tb-road-solid-6inch.jpg', label: 'Site Delivery Stack' },
      { src: '/assets/house-solid-blocks.jpg', label: 'Residential Walling' },
    ],
    siteImg: '/assets/house-solid-blocks.jpg',
    siteCaption: 'Actual Site Showcase — 6-Inch Hydro-Pressed Solid Cement Blocks In Residential Construction',
    overview:
      'Our highest-volume structural 6-inch solid concrete cement block (400 × 200 × 150 mm) direct from our Nelamangala factory, formed via high-pressure hydraulic compaction and extended water curing for wholesale & tractor load orders across Bengaluru / Bangalore.',
    idealApplications: [
      'Primary exterior and perimeter residential walls',
      'Load-bearing and framed-structure infill panels',
      'Compound walls and boundary enclosures',
      'Apartment cores and commercial facades',
    ],
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '400 × 200 × 150 mm (16" × 8" × 6")' },
      { label: 'Manufacturing Method', value: 'Automatic Hydraulic Press (Hydro-Pressed)' },
      { label: 'Compressive Strength', value: '~6 N/mm² (Approx.)' },
      { label: 'Curing Protocol', value: 'Water Curing (15–21 Days)' },
      { label: 'Recommended Joint', value: '8–10 mm Cement Mortar (M-Sand)' },
      { label: 'Service Area', value: 'Nelamangala, Bengaluru & Surrounding Sites' },
    ],
  },
  {
    id: 3,
    category: 'blocks',
    categorySlug: 'solid-cement-blocks',
    categoryLabel: 'Solid Cement Blocks',
    quoteMaterial: 'Solid Cement Blocks',
    name: '8" Solid Cement Block',
    slug: '8-inch',
    grade: 'SKU: SCB-08 · Heavy-Duty Structural',
    specs: ['Nominal Size: 400 × 200 × 200 mm', 'Approx. Strength: ~6 N/mm²', 'Water Curing: 15–21 Days'],
    img: '/assets/8-inch-solid-blocks.jpg',
    gallery: [
      { src: '/assets/8-inch-solid-blocks.jpg', label: '8" Solid Cement Block' },
      { src: '/assets/8-inch-bg.png', label: 'Curing Yard Stack' },
    ],
    overview:
      'Full 8-inch solid concrete walling unit compacted on automatic hydraulic presses from selected 6 mm aggregates, stone dust, and cement — built for thick exterior, compound, and substructure walls.',
    idealApplications: [
      'Heavy perimeter security and compound walls',
      'Plinth levels and retaining boundary structures',
      'Industrial warehouse and factory sheds',
      'Thick exterior acoustic and thermal walls',
    ],
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '400 × 200 × 200 mm (16" × 8" × 8")' },
      { label: 'Manufacturing Method', value: 'Automatic Hydraulic Press (Hydro-Pressed)' },
      { label: 'Compressive Strength', value: '~6 N/mm² (Approx.)' },
      { label: 'Curing Protocol', value: 'Water Curing (15–21 Days)' },
      { label: 'Face Profile', value: 'Straight Hydraulic-Moulded Edges' },
      { label: 'Service Area', value: 'Nelamangala, Bengaluru & Surrounding Sites' },
    ],
  },

  // ── 02 · AAC Blocks ────────────────────────────────────────────────────────────────
  {
    id: 4,
    category: 'aac',
    categorySlug: 'aac-blocks',
    categoryLabel: 'AAC Blocks',
    quoteMaterial: 'AAC Blocks',
    name: '4" AAC Block',
    slug: '4-inch',
    grade: 'SKU: AAC-04 · Lightweight Partition',
    specs: ['Nominal Size: 600 × 200 × 100 mm', 'Low Structural Dead-Load', 'Precision Wire-Cut Finish'],
    img: '/assets/site-4inch-aac-blocks.jpg',
    gallery: [
      { src: '/assets/site-4inch-aac-blocks.jpg', label: 'On-Site 4" Batch' },
      { src: '/assets/aac-4inch.jpg', label: '4" Cut Profile' },
    ],
    siteImg: '/assets/site-4inch-aac-blocks.jpg',
    siteCaption: 'Actual Site Delivery — Stacked 4-Inch AAC Blocks (Jelly Briicks Branded Batch)',
    overview:
      'Lightweight 100 mm (600 × 200 × 100 mm) white Autoclaved Aerated Concrete (AAC) weightless block ideal for partition walls — lowering structural dead-load across Nelamangala & Bangalore builds with fast thin-bed jointing.',
    idealApplications: [
      'High-rise apartment interior room partitions',
      'Commercial office and retail fit-out dividers',
      'Renovations requiring low floor-load impact',
      'Fast-track residential modular walling',
    ],
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '600 × 200 × 100 mm (24" × 8" × 4")' },
      { label: 'Material Composition', value: 'Autoclaved Aerated Cellular Concrete' },
      { label: 'Jointing System', value: '3–4 mm Thin-Bed Block Adhesive' },
      { label: 'Edge Accuracy', value: 'Precision Wire-Cut Square Edges' },
      { label: 'Plaster Efficiency', value: 'Minimal levelling coat required' },
      { label: 'Service Area', value: 'Nelamangala, Bengaluru & Surrounding Sites' },
    ],
  },
  {
    id: 5,
    category: 'aac',
    categorySlug: 'aac-blocks',
    categoryLabel: 'AAC Blocks',
    quoteMaterial: 'AAC Blocks',
    name: '6" AAC Block',
    slug: '6-inch',
    grade: 'SKU: AAC-06 · Multi-Storey Walling',
    specs: ['Nominal Size: 600 × 200 × 150 mm', 'Thermal & Sound Insulation', '600 × 200 mm Large Face'],
    img: '/assets/aac-6inch.png',
    gallery: [
      { src: '/assets/aac-6inch.png', label: '6" AAC Block Trio' },
      { src: '/assets/aac-6inch.jpg', label: 'Stacked 6" Course' },
      { src: '/assets/site-6inch-aac-blocks.jpg', label: 'On-Site 6" Batch' },
    ],
    siteImg: '/assets/site-6inch-aac-blocks.jpg',
    siteCaption: 'Actual Site Delivery — Stacked 6-Inch AAC Blocks (Jelly Briicks Branded Batch)',
    extraShowcases: [
      {
        src: '/assets/dispatch-6inch-aac-container.jpg',
        caption: 'Long-Distance Container Dispatch — 6-Inch AAC Block Shipment Loaded for Project Delivery',
      },
    ],
    overview:
      'Versatile 150 mm (600 × 200 × 150 mm) weightless AAC block combining lightweight partition & structural infill handling with strong thermal insulation across Nelamangala, Tumkur Road, Peenya & Bangalore sites.',
    idealApplications: [
      'Framed RCC exterior and internal walls',
      'Multi-storey villas and residential towers',
      'Schools, hospitals, and hotel buildings',
      'Energy-efficient building envelopes',
    ],
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '600 × 200 × 150 mm (24" × 8" × 6")' },
      { label: 'Material Composition', value: 'Autoclaved Aerated Cellular Concrete' },
      { label: 'Jointing System', value: '3–4 mm Thin-Bed Block Adhesive' },
      { label: 'Thermal Benefit', value: 'Cellular structure moderates heat gain' },
      { label: 'Workability', value: 'Easy chasing & cutting on site' },
      { label: 'Service Area', value: 'Nelamangala, Bengaluru & Surrounding Sites' },
    ],
  },
  {
    id: 6,
    category: 'aac',
    categorySlug: 'aac-blocks',
    categoryLabel: 'AAC Blocks',
    quoteMaterial: 'AAC Blocks',
    name: '8" AAC Block',
    slug: '8-inch',
    grade: 'SKU: AAC-08 · Thick Envelope Walling',
    specs: ['Nominal Size: 600 × 200 × 200 mm', 'Enhanced Acoustic Buffer', 'Lightweight 200 mm Profile'],
    img: '/assets/aac-8inch.jpg',
    gallery: [
      { src: '/assets/aac-8inch.jpg', label: 'Wire-Cut 8" AAC Stack' },
      { src: '/assets/aac-8inch-stack.jpg', label: '8" White AAC Course' },
      { src: '/assets/journal-aac-container-ka25.jpg', label: 'Bulk Dispatch Load' },
    ],
    overview:
      'Thick 200 mm white wire-cut AAC block tailored for exterior elevations, fire-rated corridors, and acoustic separation walls where a full 8-inch section is needed without excessive dead weight.',
    idealApplications: [
      'Exterior infill envelopes in RCC structures',
      'Acoustic & privacy party walls between units',
      'Commercial facades requiring thick depth',
      'Projects engineered for 200 mm lightweight walling',
    ],
    technicalSpecs: [
      { label: 'Nominal Dimensions', value: '600 × 200 × 200 mm (24" × 8" × 8")' },
      { label: 'Material Composition', value: 'Autoclaved Aerated Cellular Concrete' },
      { label: 'Jointing System', value: '3–4 mm Thin-Bed Block Adhesive' },
      { label: 'Acoustic Buffer', value: 'Cellular pore structure dampens noise' },
      { label: 'Dead-Load Advantage', value: 'Significantly lighter than solid concrete' },
      { label: 'Service Area', value: 'Nelamangala, Bengaluru & Surrounding Sites' },
    ],
  },

  // ── 03 · Construction Aggregates ───────────────────────────────────────────────────
  {
    id: 7,
    category: 'aggregates',
    categorySlug: 'aggregates',
    categoryLabel: 'Aggregates',
    quoteMaterial: 'Aggregates',
    name: '6mm Aggregate (Baby Jelly)',
    slug: '6mm',
    grade: 'Fine Granite Fraction · 6 mm',
    specs: ['Nominal Size: 6 mm', 'Core Block Manufacturing Mix', 'Clean Screened Stone'],
    img: '/assets/agg-6mm.jpg',
    overview:
      'Fine 6 mm crushed granite stone used as the primary skeletal aggregate inside Jelly Briicks hydro-pressed solid cement blocks as well as thin-section precast and paver work.',
    idealApplications: [
      'Hydro-pressed solid cement block manufacturing',
      'Paver tiles and precast garden kerbs',
      'Thin-section concrete toppings and screed',
      'Shotcrete and fine concrete repairs',
    ],
    technicalSpecs: [
      { label: 'Fraction Size', value: '6 mm (Baby Jelly)' },
      { label: 'Rock Origin', value: 'Magadi Hard Granite Quarry' },
      { label: 'Grading Quality', value: 'Screened & Calibrated Fraction' },
      { label: 'Primary Role', value: 'Solid Block Matrix & Precast Work' },
    ],
  },
  {
    id: 8,
    category: 'aggregates',
    categorySlug: 'aggregates',
    categoryLabel: 'Aggregates',
    quoteMaterial: 'Aggregates',
    name: '12mm Aggregate',
    slug: '12mm',
    grade: 'Medium Coarse Fraction · 12 mm',
    specs: ['Nominal Size: 12 mm', 'Blend for M20–M40 Concrete', 'Angular Crushed Profile'],
    img: '/assets/agg-12mm.jpg',
    overview:
      'Well-graded 12 mm crushed granite stone essential for dense concrete compaction around tight rebar cages in slabs, stairs, beams, and high-grade RMC mixes.',
    idealApplications: [
      'Blended with 20 mm for structural RCC slabs',
      'Congested reinforcement columns & shear walls',
      'Ready-Mix Concrete (RMC) batching',
      'Smooth-finish exposed concrete elements',
    ],
    technicalSpecs: [
      { label: 'Fraction Size', value: '12 mm Nominal' },
      { label: 'Rock Origin', value: 'Magadi Hard Granite Quarry' },
      { label: 'Particle Shape', value: 'Angular Cubical Crushed Stone' },
      { label: 'Primary Role', value: 'Concrete Grading & Rebar Packing' },
    ],
  },
  {
    id: 9,
    category: 'aggregates',
    categorySlug: 'aggregates',
    categoryLabel: 'Aggregates',
    quoteMaterial: 'Aggregates',
    name: '20mm Aggregate',
    slug: '20mm',
    grade: 'Primary Structural Fraction · 20 mm',
    specs: ['Nominal Size: 20 mm', 'Standard RCC Slab & Column Grade', 'Direct Quarry Supply'],
    img: '/assets/agg-20mm.jpg',
    overview:
      'The backbone coarse aggregate for Indian RCC construction — crisp, angular 20 mm crushed stone delivering reliable interlock for footings, columns, beams, and roof slabs.',
    idealApplications: [
      'RCC foundations, footings, columns & beams',
      'Residential and commercial roof slabs',
      'Rigid concrete pavements and driveways',
      'Site-batched and RMC structural concrete',
    ],
    technicalSpecs: [
      { label: 'Fraction Size', value: '20 mm Nominal' },
      { label: 'Rock Origin', value: 'Magadi Hard Granite Quarry' },
      { label: 'Crusher Type', value: 'Multi-Stage Cone & VSI Crushed' },
      { label: 'Primary Role', value: 'Primary Structural RCC Concrete' },
    ],
  },
  {
    id: 10,
    category: 'aggregates',
    categorySlug: 'aggregates',
    categoryLabel: 'Aggregates',
    quoteMaterial: 'Aggregates',
    name: '40mm Aggregate',
    slug: '40mm',
    grade: 'Heavy Foundation Fraction · 40 mm',
    specs: ['Nominal Size: 40 mm', 'PCC Sub-Base & Roadbed', 'Mass Concrete & Drainage'],
    img: '/assets/agg-40mm.jpg',
    overview:
      'Heavy-duty 40 mm crushed granite metal suited for mass concrete beds, Plain Cement Concrete (PCC) leveling courses, WBM road sub-bases, and subsoil drainage blankets.',
    idealApplications: [
      'Foundation PCC blinding and mass concreting',
      'Road sub-base and hard-standing industrial yards',
      'Stormwater trenches and French drain beds',
      'Sump bases and heavy machine pads',
    ],
    technicalSpecs: [
      { label: 'Fraction Size', value: '40 mm Nominal' },
      { label: 'Rock Origin', value: 'Magadi Hard Granite Quarry' },
      { label: 'Grading Quality', value: 'Screened Heavy Aggregate' },
      { label: 'Primary Role', value: 'PCC Sub-Base & Mass Infrastructure' },
    ],
  },
  {
    id: 11,
    category: 'aggregates',
    categorySlug: 'aggregates',
    categoryLabel: 'Aggregates',
    quoteMaterial: 'Aggregates',
    name: 'Stone Dust (Quarry Dust)',
    slug: 'stone-dust',
    grade: 'Screened Fines · Filling & Bedding',
    specs: ['Crushed Granite Fines', 'Block Mix & Paver Bedding', 'Bulk Tipper Dispatch'],
    img: '/assets/quarry-dust.jpg',
    overview:
      'Fine granite screening derivative used in solid block production, paver block interlocking beds, pipeline trench cushioning, and engineered sub-grade compaction.',
    idealApplications: [
      'Interlocking paver sand bed layer',
      'Utility pipe bedding and site leveling fill',
      'Component blend in solid block casting',
      'Pathways and compactable sub-grade courses',
    ],
    technicalSpecs: [
      { label: 'Fraction Type', value: 'Crushed Granite Quarry Dust' },
      { label: 'Rock Origin', value: 'Magadi Hard Granite Quarry' },
      { label: 'Primary Use', value: 'Bedding, Filling & Block Mix' },
      { label: 'Delivery Mode', value: 'Bulk Tipper Loads (Nelamangala & Bengaluru)' },
    ],
  },

  // ── 04 · Construction Sands ────────────────────────────────────────────────────────
  {
    id: 12,
    category: 'sand',
    categorySlug: 'sand',
    categoryLabel: 'Construction Sands',
    quoteMaterial: 'Washed & Crushed Sand',
    name: 'M-Sand (Concrete Sand)',
    slug: 'm-sand',
    grade: 'Manufactured Concrete Sand · 0–4.75 mm',
    specs: ['Zone-II Concrete Grading', 'Zero River Sand Dredging', 'Cubical VSI Grain Profile'],
    img: '/assets/sand-2.jpg',
    overview:
      'Manufactured fine aggregate produced by multi-stage VSI crushing of hard granite — graded cleanly for RCC concreting and heavy mortar mixes in compliance with project mix designs.',
    idealApplications: [
      'All RCC concrete mixes (slabs, beams, columns, footings)',
      'Blockwork laying mortar',
      'Precast concrete components and floor screeds',
      'Commercial Ready-Mix Concrete production',
    ],
    technicalSpecs: [
      { label: 'Sand Category', value: 'Manufactured Sand (M-Sand)' },
      { label: 'Grading Profile', value: '0 – 4.75 mm Concrete Fine Aggregate' },
      { label: 'Source', value: 'Crushed Hard Granite · Zero River Dredging' },
      { label: 'Primary Use', value: 'Structural RCC & Mortar' },
    ],
  },
  {
    id: 13,
    category: 'sand',
    categorySlug: 'sand',
    categoryLabel: 'Construction Sands',
    quoteMaterial: 'Washed & Crushed Sand',
    name: 'P-Sand (Plastering Sand)',
    slug: 'p-sand',
    grade: 'Fine Plastering Sand · 0–2.36 mm',
    specs: ['Fine Graded for Plaster', 'Smooth Trowel Workability', 'Reduced Wall Shrinkage'],
    img: '/assets/sand-1.jpg',
    overview:
      'Specially sieved fine plastering sand tailored to yield cohesive, buttery cement-sand mortar that bonds tightly onto solid cement blocks and AAC walls for smooth interior and exterior finishes.',
    idealApplications: [
      'Internal ceiling and wall cement plastering',
      'External weather-coat facade rendering',
      'Skim coats and architectural reveal finishing',
      'Tile adhesive and wet-area waterproofing screeds',
    ],
    technicalSpecs: [
      { label: 'Sand Category', value: 'Plastering Sand (P-Sand)' },
      { label: 'Grading Profile', value: 'Fine Screened (0 – 2.36 mm)' },
      { label: 'Workability', value: 'Cohesive trowel spread & minimal rebound' },
      { label: 'Primary Use', value: 'Interior & Exterior Wall Plastering' },
    ],
  },
  {
    id: 14,
    category: 'sand',
    categorySlug: 'sand',
    categoryLabel: 'Construction Sands',
    quoteMaterial: 'Washed & Crushed Sand',
    name: 'C-Sand (Concrete & Blockwork Sand)',
    slug: 'c-sand',
    grade: 'Concrete & Bedding Sand',
    specs: ['Type: Crushed / Concrete Sand', 'Use: Concrete & Blockwork Mortar', 'Follow Project Grading Specs'],
    img: '/assets/c-sand.jpg',
    overview:
      'Coarse-graded crushed rock construction sand prepared for structural batching, blockwork mortar joints, flooring screeds, and heavy site beddings.',
    idealApplications: [
      'Blockwork mortar courses and pointing',
      'Structural concrete batching per site design',
      'heavy floor screeds and plinth leveling',
      'External concrete paving bases',
    ],
    technicalSpecs: [
      { label: 'Sand Category', value: 'Crushed Construction Sand (C-Sand)' },
      { label: 'Primary Use', value: 'Concrete Mixes & Blockwork Mortar' },
      { label: 'Source', value: 'Nelamangala Crushing Line' },
      { label: 'Delivery Mode', value: 'Bulk Load Dispatch across Nelamangala & Bengaluru' },
    ],
  },
];

export function findProduct(categoryParam, slugParam) {
  const normalizedCat =
    categoryParam === 'solid-cement-bricks' || categoryParam === 'bricks'
      ? 'solid-cement-blocks'
      : categoryParam;

  return (
    productsData.find((p) => p.categorySlug === normalizedCat && p.slug === slugParam) ||
    productsData.find((p) => p.category === normalizedCat && p.slug === slugParam) ||
    productsData.find((p) => p.slug === slugParam) ||
    productsData[1]
  );
}
