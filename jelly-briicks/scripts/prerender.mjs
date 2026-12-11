import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { categoryBriefings, productsData } from '../src/data/products.js';
import { projectsData } from '../src/data/projects.js';
import { articlesIndex as articlesData } from '../src/data/articlesIndex.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const SITE_URL = 'https://www.jellybriicks.com';

const escHtml = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Manufacturing', href: '/manufacturing' },
  { label: 'Projects', href: '/projects' },
  { label: 'Estimator', href: '/estimator' },
  { label: 'Journal', href: '/journal' },
  { label: 'Request Quote', href: '/contact' },
];

const CORE_ROUTES = [
  {
    path: '/',
    title: 'JellyBriicks (Jelly Briicks) | Cement Block Manufacturers, Solid & AAC Blocks & M-Sand in Nelamangala, Bengaluru',
    description:
      'WE BUILT THE BASE. jellybriicks (Jelly Briicks by Marutii Rocks · jellybriicks.com): cement block manufacturers & aggregate suppliers in Nelamangala serving Bengaluru / Bangalore. Direct from factory solid concrete blocks, tractor loads, AAC blocks, blue metal jelly stone, M-Sand, P-Sand & C-Sand.',
    keywords:
      'jelly, jellybricks, bricks, jellybriicks, jellybriicks com, jelly briicks, jellybricks nelamangala, jellybriicks bangalore, cement block manufacturers Bangalore, solid concrete blocks Bangalore, AAC block suppliers Bangalore, M sand suppliers near me, blue metal suppliers Bangalore',
    image: `${SITE_URL}/assets/granite-quarry.jpg`,
    h1: 'We Built The Base. Blocks & Aggregates.',
    lead:
      'jellybriicks (Jelly Briicks by Marutii Rocks) — Factory-direct hydro-pressed solid cement blocks (4", 6", 8"), precision wire-cut AAC blocks, blue metal aggregates (6mm–40mm), M-Sand, P-Sand, and C-Sand in Nelamangala, Bengaluru.',
    highlights: [
      'Hydro-Pressed Solid Cement Blocks (~6 N/mm², 15–21 days water curing)',
      'Autoclaved Aerated Concrete (AAC) Blocks (4", 6" & 8" modular sizes)',
      'Calibrated Granite Aggregates (6mm, 12mm, 20mm, 40mm & Stone Dust)',
      'Triple-Washed M-Sand, P-Sand & C-Sand Direct Tipper Dispatch',
    ],
    breadcrumb: 'Home',
    schemaType: 'WebPage',
    preserveRootSchema: true,
  },
  {
    path: '/products',
    title: 'Products — Solid Cement Blocks, AAC Blocks, Aggregates & M-Sand | JellyBriicks Nelamangala',
    description:
      'Explore factory-direct products from jellybriicks (Marutii Rocks): 4", 6" & 8" hydro-pressed solid concrete blocks, lightweight AAC blocks, blue metal aggregates (6mm–40mm), M-Sand, P-Sand & C-Sand in Nelamangala, Bengaluru.',
    keywords:
      'jelly, jellybricks, bricks, jellybriicks products, solid concrete blocks Bangalore, AAC block suppliers Bangalore, M sand suppliers Nelamangala, blue metal suppliers Bangalore',
    image: `${SITE_URL}/assets/granite-quarry.jpg`,
    h1: 'Precision-Engineered Construction Materials',
    lead: categoryBriefings.all.summary,
    highlights: productsData.map((p) => `${p.name} (${p.categoryLabel}) — /products/${p.categorySlug}/${p.slug}`),
    links: productsData.map((p) => ({
      label: `${p.name} — ${p.shortTag || p.categoryLabel}`,
      href: `/products/${p.categorySlug}/${p.slug}`,
    })),
    breadcrumb: 'Products',
    schemaType: 'CollectionPage',
  },
  {
    path: '/products/solid-blocks',
    title: 'Hydro-Pressed Solid Cement Blocks (4", 6" & 8") | JellyBriicks Nelamangala, Bengaluru',
    description:
      'Factory-direct 4-inch, 6-inch, and 8-inch hydro-pressed solid cement blocks (~6 N/mm² approx., 15–21 days water curing) delivered by tractor load across Nelamangala & Bengaluru.',
    keywords:
      'bricks, jellybricks, solid concrete blocks Bangalore, 6 inch cement block price Bangalore, 4 inch cement block price, cement blocks tractor load, jellybriicks solid blocks',
    image: `${SITE_URL}/assets/6-inch-solid-blocks.jpg`,
    h1: categoryBriefings.blocks.title,
    lead: categoryBriefings.blocks.summary,
    highlights: categoryBriefings.blocks.highlights,
    links: productsData
      .filter((p) => p.category === 'blocks')
      .map((p) => ({ label: p.name, href: `/products/${p.categorySlug}/${p.slug}` })),
    breadcrumb: 'Solid Cement Blocks',
    schemaType: 'CollectionPage',
  },
  {
    path: '/products/aac-blocks',
    title: 'AAC Blocks (4", 6" & 8" Lightweight Wire-Cut) | JellyBriicks Nelamangala, Bengaluru',
    description:
      'Lightweight modular wire-cut white AAC blocks (600×200×100 / 150 / 200 mm) for fast-track partition walls & low structural dead load across Bengaluru.',
    keywords:
      'AAC block suppliers Bangalore, AAC blocks price Bangalore, 6 inch AAC blocks Nelamangala, lightweight blocks for partition walls, jellybriicks AAC',
    image: `${SITE_URL}/assets/aac-6inch.png`,
    h1: categoryBriefings.aac.title,
    lead: categoryBriefings.aac.summary,
    highlights: categoryBriefings.aac.highlights,
    links: productsData
      .filter((p) => p.category === 'aac')
      .map((p) => ({ label: p.name, href: `/products/${p.categorySlug}/${p.slug}` })),
    breadcrumb: 'AAC Blocks',
    schemaType: 'CollectionPage',
  },
  {
    path: '/products/aggregates',
    title: 'Crushed Granite Aggregates (6mm, 12mm, 20mm, 40mm & Stone Dust) | JellyBriicks',
    description:
      'Calibrated hard-rock granite blue metal jelly stone (6mm, 12mm, 20mm, 40mm & stone dust) from Magadi quarries & Nelamangala multi-stage crushers.',
    keywords:
      'jelly, jelly stone suppliers Nelamangala, blue metal suppliers Bangalore, 20mm aggregate Bengaluru, stone dust suppliers, jellybriicks aggregates',
    image: `${SITE_URL}/assets/crusher-conveyor-plant.jpg`,
    h1: categoryBriefings.aggregates.title,
    lead: categoryBriefings.aggregates.summary,
    highlights: categoryBriefings.aggregates.highlights,
    links: productsData
      .filter((p) => p.category === 'aggregates')
      .map((p) => ({ label: p.name, href: `/products/${p.categorySlug}/${p.slug}` })),
    breadcrumb: 'Aggregates',
    schemaType: 'CollectionPage',
  },
  {
    path: '/products/sands',
    title: 'M-Sand, Plastering P-Sand & C-Sand Suppliers | JellyBriicks Nelamangala, Bengaluru',
    description:
      'VSI crushed M-Sand for concrete, smooth P-Sand for plastering, and C-Sand supplied in bulk tipper loads across Nelamangala, Peenya, Tumkur Road & Bengaluru.',
    keywords:
      'M sand suppliers near me, M sand price Bangalore, P sand plastering sand, C sand suppliers Bangalore, jellybriicks M-Sand',
    image: `${SITE_URL}/assets/sand-2.jpg`,
    h1: categoryBriefings.sand.title,
    lead: categoryBriefings.sand.summary,
    highlights: categoryBriefings.sand.highlights,
    links: productsData
      .filter((p) => p.category === 'sand')
      .map((p) => ({ label: p.name, href: `/products/${p.categorySlug}/${p.slug}` })),
    breadcrumb: 'Sands',
    schemaType: 'CollectionPage',
  },
  {
    path: '/manufacturing',
    title: 'Manufacturing & Crusher Plant — Hydraulic Presses & Water Curing | JellyBriicks',
    description:
      'Continuous quarry-to-Nelamangala crusher circuit and 10-stage automatic hydraulic-press cement block plant with 15–21 days natural water curing.',
    keywords:
      'jellybriicks manufacturing, cement block plant Nelamangala, hydraulic press cement blocks water curing, crusher plant Bengaluru',
    image: `${SITE_URL}/assets/primary-crusher-plant.jpg`,
    h1: 'Continuous Quarry Crushing & Hydraulic Block Manufacturing',
    lead:
      'Explore jellybriicks automated crushing circuit and hydraulic concrete block production facility in Nelamangala — engineered with VSI cubical shaping and 15–21 day water curing.',
    highlights: [
      '01 · Continuous Multi-Stage Primary, Secondary & Tertiary VSI Crushing',
      '02 · Precision Batching & Semi-Dry Zero-Slump Vibro-Hydraulic Pressing',
      '03 · Mechanical Forklift Stacking & 15–21 Days Open Water Curing',
    ],
    breadcrumb: 'Manufacturing',
    schemaType: 'WebPage',
  },
  {
    path: '/simulator',
    title: 'Interactive 3D Quarry & Block Plant Simulator | JellyBriicks',
    description:
      'Operate both jellybriicks production lines live: simulate calibrated aggregate crushing (6mm–40mm), VSI M-Sand shaping, and hydraulic block curing.',
    keywords: '3D crusher plant simulator, block manufacturing simulator, jellybriicks simulator',
    image: `${SITE_URL}/assets/primary-crusher-plant.jpg`,
    h1: 'Interactive Production Line Simulator',
    lead: 'Inspect every stage of our quarry crushing line and hydro-pressed solid cement block manufacturing workflow in interactive 3D.',
    highlights: ['Product-Aware VSI Bypass & Crushing Circuit', '10-Stage Hydraulic Block Production Flow'],
    breadcrumb: 'Simulator',
    schemaType: 'WebPage',
  },
  {
    path: '/projects',
    title: 'Projects & Site Deliveries — Vishal Mart, Match Day Pool & Commercial Sites | JellyBriicks',
    description:
      'Completed commercial & residential deliveries from jellybriicks (Marutii Rocks), including Vishal Mart Commercial Retail Complex (6" AAC blocks, Nelamangala), Match Day New Court Pool, and DMY Construction sites.',
    keywords:
      'Vishal Mart Nelamangala 6 inch AAC blocks, Match Day New Court Nelamangala, DMY Construction Nelamangala, jellybriicks projects',
    image: `${SITE_URL}/assets/matchday-pool-1.jpg`,
    h1: 'Built on site, across Nelamangala & Bengaluru.',
    lead:
      'Direct plant-to-site solid block & AAC block deliveries across Vishal Mart Nelamangala, Match Day Sports Arena Semi-Olympic Pool, DMY Constructions, industrial sheds, and residential builds.',
    highlights: projectsData.map((p) => `${p.title} (${p.location}) — ${p.materials.join(', ')}`),
    breadcrumb: 'Projects',
    schemaType: 'CollectionPage',
  },
  {
    path: '/estimator',
    title: 'JELLY ESTIMATE — Solid & AAC Block & Aggregate Calculator | JellyBriicks',
    description:
      'Free construction block & aggregate calculator by jellybriicks: calculate 4", 6" & 8" solid cement block counts, AAC blocks, dry mortar & M-Sand tonnage with wall deductions.',
    keywords:
      'cement block calculator, AAC block calculator, M-Sand tonnage calculator, JELLY ESTIMATE, jellybriicks estimator',
    image: `${SITE_URL}/assets/6-inch-solid-blocks.jpg`,
    h1: 'Know what you need before you build.',
    lead:
      'Calculate hydro-pressed solid cement blocks, wire-cut AAC blocks, aggregates, and construction sand volumes with customizable wall openings deductions and wastage allowances.',
    highlights: ['Single Wall, Room & Full House Modes', 'Customizable Block Thickness (4", 6", 8") & Mortar Joint Allowance'],
    breadcrumb: 'Estimator',
    schemaType: 'WebApplication',
  },
  {
    path: '/about',
    title: 'About Marutii Rocks & JellyBriicks | Quarry Heritage & Manufacturing — Nelamangala',
    description:
      'Learn about Marutii Rocks and jellybriicks (Jelly Briicks): integrating hard-rock granite quarrying in Magadi with stone crushing and automated hydraulic cement block plants in Nelamangala, Bengaluru.',
    keywords:
      'about jellybriicks, Marutii Rocks Nelamangala, Manoj Jayanthilal Parasiya, Rohith Jayanthilal Parasiya, Shiv Shakthi Stone Crusher',
    image: `${SITE_URL}/assets/granite-quarry.jpg`,
    h1: 'About Marutii Rocks & JellyBriicks',
    lead:
      'Headquartered in Nelamangala, Bengaluru, Marutii Rocks integrates granite quarrying with calibrated crushing, washed M-Sand, hydro-pressed solid cement blocks, AAC blocks, and NAAVSOCH.',
    highlights: ['Parasiya Family Heritage (1975 Kutch Bhuj -> 1998 Shiv Shakthi -> Marutii Rocks)', 'Nelamangala Plant & Quarry Operations'],
    breadcrumb: 'About Us',
    schemaType: 'AboutPage',
  },
  {
    path: '/journey',
    title: 'Our Heritage Journey — Quarry to Block Manufacturing | JellyBriicks',
    description: 'Explore the Marutii Rocks & Jelly Briicks industrial timeline across quarrying, stone crushing, and structural masonry manufacturing.',
    keywords: 'Marutii Rocks journey, jellybriicks history, Shiv Shakthi Stone Crusher',
    image: `${SITE_URL}/assets/granite-quarry.jpg`,
    h1: 'From Raw Granite Heritage to Precision Blockwork',
    lead: 'How decades of hard-rock stone crushing evolved into jellybriicks integrated block and aggregate manufacturing.',
    highlights: ['Decades of Quarry & Crusher Engineering', 'Nelamangala Modern Hydraulic Block Facility'],
    breadcrumb: 'Journey',
    schemaType: 'WebPage',
  },
  {
    path: '/family',
    title: 'Leadership & Legacy — Marutii Rocks & JellyBriicks',
    description: 'Meet the leadership behind Marutii Rocks and Jelly Briicks in Nelamangala, Bengaluru.',
    keywords: 'Marutii Rocks leadership, Parasiya family, jellybriicks founders',
    image: `${SITE_URL}/assets/logo.png`,
    h1: 'Built on Family Stewardship & Accountability',
    lead: 'Multi-generational industrial commitment powering Marutii Rocks, Jelly Briicks, and NAAVSOCH.',
    highlights: ['Quality in the product · Excellence in the process · Simplicity in the experience'],
    breadcrumb: 'Family',
    schemaType: 'WebPage',
  },
  {
    path: '/journal',
    title: 'Material Notes & Technical Guides (62 Articles) | JellyBriicks Journal',
    description:
      'Sixty-two construction engineering guides, M-Sand grading comparisons, 15–21 day water curing insights, and AAC vs solid cement block field notes by jellybriicks.',
    keywords: 'jellybriicks journal, M-Sand vs river sand guide, solid block water curing, AAC vs solid blocks',
    image: `${SITE_URL}/assets/granite-quarry.jpg`,
    h1: 'Material Notes — Technical Field Journal',
    lead: 'Practical field guides covering masonry strength, 15–21 day water curing, M-Sand vs river sand gradation, and site logistics across Nelamangala & Bengaluru.',
    links: articlesData.slice(0, 24).map((a) => ({ label: a.title, href: `/journal/${a.id}` })),
    breadcrumb: 'Journal',
    schemaType: 'CollectionPage',
  },
  {
    path: '/contact',
    title: 'Request Latest Quotation / Contact JellyBriicks | Nelamangala, Bengaluru',
    description:
      'Request factory-direct bulk quotations from jellybriicks for 4", 6" & 8" solid concrete blocks, AAC blocks, blue metal aggregates, M-Sand & P-Sand. Call or WhatsApp +91 95130 01155.',
    keywords:
      'contact jellybriicks, jellybriicks phone number 9513001155, request quote cement blocks Nelamangala Bengaluru',
    image: `${SITE_URL}/assets/granite-quarry.jpg`,
    h1: 'Tell us what you are building.',
    lead:
      'Request latest bulk pricing and tractor/tipper dispatch across Nelamangala, Dasanapura, Makali, Tumkur Road, Peenya, Magadi & Bengaluru. Call / WhatsApp: +91 95130 01155.',
    highlights: [
      'Plant Address: Kunigal Bypass Rd, Visveswarapura, Nelamangala 562123',
      'Phone / WhatsApp: +91 95130 01155',
      'Email: office.jellybriicks@gmail.com',
    ],
    breadcrumb: 'Contact & Quote',
    schemaType: 'ContactPage',
  },
  {
    path: '/technical-specs',
    title: 'Technical Specifications & Nominal Sizing | JellyBriicks Nelamangala',
    description:
      'Nominal commercial dimensions (400×200×100/150/200 mm Solid Cement Blocks ~6 N/mm², 600×200 mm AAC Blocks), aggregate sieve fractions, and M-Sand specs.',
    keywords: 'solid cement block dimensions mm, 400x200x150 specs, AAC block specs, jellybriicks technical specs',
    image: `${SITE_URL}/assets/6-inch-solid-blocks.jpg`,
    h1: 'Technical Specifications & Nominal Sizing',
    lead: 'Standard commercial sizing, curing parameters, and sieve fraction tolerances for all jellybriicks products.',
    highlights: ['Solid Blocks: 400×200×100 / 150 / 200 mm', 'AAC Blocks: 600×200×100 / 150 / 200 mm'],
    breadcrumb: 'Technical Specs',
    schemaType: 'WebPage',
  },
  {
    path: '/applications',
    title: 'Structural Construction Applications | JellyBriicks Nelamangala, Bengaluru',
    description:
      'Structural walling, foundations, plastering, and framed partition applications using jellybriicks solid cement blocks, AAC blocks, aggregates, and M-Sand.',
    keywords: 'solid block walling applications, AAC block partitions, foundation aggregates Nelamangala',
    image: `${SITE_URL}/assets/house-solid-blocks.jpg`,
    h1: 'Structural Construction Applications',
    lead: 'Selecting the right masonry unit, aggregate fraction, and construction sand for every structural zone.',
    highlights: ['Foundations & Plinths', 'Load-Bearing & Compound Walls', 'High-Rise AAC Partitions', 'Concreting & Plastering'],
    breadcrumb: 'Applications',
    schemaType: 'WebPage',
  },
  {
    path: '/sustainability',
    title: 'Sustainability & Responsible Quarrying | JellyBriicks by Marutii Rocks',
    description: 'Sustainable manufactured sand (M-Sand) replacing riverbed mining alongside low-wastage hydraulic pressing and closed-loop water curing.',
    keywords: 'M-Sand eco friendly construction, sustainable building blocks Bengaluru, jellybriicks sustainability',
    image: `${SITE_URL}/assets/sand-2.jpg`,
    h1: 'Responsible Stone Processing & Zero-River-Sand Concrete',
    lead: 'Replacing river-dredged sand with calibrated VSI M-Sand & P-Sand and durable natural water-cured masonry.',
    highlights: ['Zero Riverbed Sand Extraction', 'Closed-Loop Wash & Curing Efficiency'],
    breadcrumb: 'Sustainability',
    schemaType: 'WebPage',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | JellyBriicks by Marutii Rocks',
    description: 'Privacy policy governing quotation inquiries and communications submitted on jellybriicks.com.',
    keywords: 'jellybriicks privacy policy',
    image: `${SITE_URL}/assets/logo.png`,
    h1: 'Privacy Policy',
    lead: 'How Marutii Rocks (Jelly Briicks) handles customer contact details submitted for quotation inquiries.',
    highlights: [],
    breadcrumb: 'Privacy Policy',
    schemaType: 'WebPage',
  },
  {
    path: '/terms',
    title: 'Terms & Conditions | JellyBriicks by Marutii Rocks',
    description: 'Terms and conditions for factory-direct material inquiries and bulk dispatches from jellybriicks.com.',
    keywords: 'jellybriicks terms and conditions',
    image: `${SITE_URL}/assets/logo.png`,
    h1: 'Terms & Conditions',
    lead: 'Quotation validity, dispatch scheduling, and commercial inquiry terms for Jelly Briicks by Marutii Rocks.',
    highlights: [],
    breadcrumb: 'Terms & Conditions',
    schemaType: 'WebPage',
  },
];

// Dynamic product routes
const PRODUCT_ROUTES = productsData.map((p) => {
  const specsList = Array.isArray(p.specs) ? p.specs.map((s) => `${s.label}: ${s.value}`) : [];
  const imgUrl = p.img?.startsWith('http') ? p.img : `${SITE_URL}${p.img || '/assets/granite-quarry.jpg'}`;
  return {
    path: `/products/${p.categorySlug}/${p.slug}`,
    title: `${p.name} in Nelamangala, Bengaluru | JellyBriicks`,
    description: `${p.desc} Factory-direct ${p.name} from jellybriicks (Marutii Rocks) in Nelamangala serving Bengaluru / Bangalore.`,
    keywords: `jellybriicks ${p.name}, ${p.name} Bangalore, ${p.name} Nelamangala, ${p.categoryLabel} suppliers Bengaluru`,
    image: imgUrl,
    h1: p.name,
    lead: p.desc,
    highlights: specsList,
    breadcrumb: p.name,
    parentCrumb: { name: p.categoryLabel, path: `/products/${p.category === 'blocks' ? 'solid-blocks' : p.category === 'aac' ? 'aac-blocks' : p.category === 'sand' ? 'sands' : 'aggregates'}` },
    schemaType: 'Product',
  };
});

// Dynamic journal routes
const ARTICLE_ROUTES = articlesData.map((a) => ({
  path: `/journal/${a.id}`,
  title: `${a.title} | JellyBriicks Material Journal`,
  description: a.excerpt || `${a.title} — Field construction notes by Jelly Briicks (Marutii Rocks) in Nelamangala, Bengaluru.`,
  keywords: `${a.title}, jellybriicks journal, ${a.category || 'construction materials'} Bengaluru`,
  image: `${SITE_URL}/assets/granite-quarry.jpg`,
  h1: a.title,
  lead: a.excerpt || 'Technical engineering and field construction guidance by Jelly Briicks (Marutii Rocks).',
  highlights: [`Category: ${a.category || 'Material Notes'}`, `Author: ${a.author || 'Marutii Rocks Engineering Team'}`],
  breadcrumb: a.title,
  parentCrumb: { name: 'Journal', path: '/journal' },
  schemaType: 'Article',
}));

const renderSemanticBody = (route) => {
  const navHtml = NAV_LINKS.map(
    (n) => `<a href="${escHtml(n.href)}" style="color:#d4d4d8;text-decoration:none;font-size:13px;letter-spacing:0.12em;">${escHtml(n.label)}</a>`
  ).join(' · ');

  const highlightsHtml = route.highlights?.length
    ? `<ul style="margin:24px 0;padding-left:20px;line-height:1.8;color:#d4d4d8;">${route.highlights
        .map((h) => `<li>${escHtml(h)}</li>`)
        .join('')}</ul>`
    : '';

  const linksHtml = route.links?.length
    ? `<section style="margin-top:28px;"><h2 style="font-size:18px;color:#e08a69;margin-bottom:12px;">Explore Details</h2><ul style="line-height:1.9;padding-left:20px;">${route.links
        .map((l) => `<li><a href="${escHtml(l.href)}" style="color:#f5f5f5;">${escHtml(l.label)}</a></li>`)
        .join('')}</ul></section>`
    : '';

  return `<div style="min-height:100vh;background:#080808;color:#f5f5f5;font-family:system-ui,-apple-system,sans-serif;padding:28px 24px;">
  <header style="max-width:1160px;margin:0 auto 48px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:18px;">
    <a href="/" style="color:#ffffff;font-weight:700;font-size:18px;text-decoration:none;letter-spacing:0.08em;">JELLY BRIICKS · jellybriicks.com</a>
    <nav aria-label="Primary">${navHtml}</nav>
  </header>
  <main style="max-width:960px;margin:0 auto 64px;">
    <p style="font-size:12px;letter-spacing:0.22em;color:#e08a69;text-transform:uppercase;margin-bottom:12px;">WE BUILT THE BASE · NELAMANGALA, BENGALURU</p>
    <h1 style="font-size:40px;line-height:1.15;color:#ffffff;margin:0 0 18px;">${escHtml(route.h1)}</h1>
    <p style="font-size:17px;line-height:1.65;color:#d4d4d8;margin:0 0 24px;">${escHtml(route.lead)}</p>
    ${highlightsHtml}
    ${linksHtml}
  </main>
  <footer style="max-width:1160px;margin:0 auto;border-top:1px solid rgba(255,255,255,0.08);padding-top:24px;color:#a1a1aa;font-size:13px;line-height:1.7;">
    <nav aria-label="Footer" style="margin-bottom:12px;">
      <a href="/" style="color:#d4d4d8;margin-right:16px;">Home</a>
      <a href="/about" style="color:#d4d4d8;margin-right:16px;">About Us</a>
      <a href="/products" style="color:#d4d4d8;margin-right:16px;">Products</a>
      <a href="/manufacturing" style="color:#d4d4d8;margin-right:16px;">Manufacturing</a>
      <a href="/projects" style="color:#d4d4d8;margin-right:16px;">Projects</a>
      <a href="/estimator" style="color:#d4d4d8;margin-right:16px;">Estimator</a>
      <a href="/journal" style="color:#d4d4d8;margin-right:16px;">Journal</a>
      <a href="/contact" style="color:#e08a69;">Request Quote</a>
    </nav>
    <p>Marutii Rocks (Jelly Briicks · jellybriicks.com) · Kunigal Bypass Rd, Visveswarapura, Nelamangala, Bengaluru 562123 · +91 95130 01155 · office.jellybriicks@gmail.com</p>
  </footer>
</div>`;
};

const replaceTag = (html, pattern, replacement) =>
  pattern.test(html) ? html.replace(pattern, replacement) : html;

const buildRouteSchema = (route) => {
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }];
  if (route.parentCrumb) {
    crumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: route.parentCrumb.name,
      item: `${SITE_URL}${route.parentCrumb.path}`,
    });
  }
  if (route.path !== '/') {
    crumbs.push({
      '@type': 'ListItem',
      position: crumbs.length + 1,
      name: route.breadcrumb,
      item: `${SITE_URL}${route.path}`,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs,
      },
      {
        '@type': route.schemaType || 'WebPage',
        name: route.h1,
        description: route.description,
        url: `${SITE_URL}${route.path}`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
    ],
  };
};

const renderPageHtml = (route) => {
  const canonicalUrl = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  let out = templateHtml;

  out = replaceTag(out, /<title data-static-seo="true">[\s\S]*?<\/title>/, `<title data-static-seo="true">${escHtml(route.title)}</title>`);
  out = replaceTag(
    out,
    /<meta data-static-seo="true" name="description" content="[^"]*"\s*\/?>/,
    `<meta data-static-seo="true" name="description" content="${escHtml(route.description)}" />`
  );
  out = replaceTag(
    out,
    /<meta data-static-seo="true" name="keywords" content="[^"]*"\s*\/?>/,
    `<meta data-static-seo="true" name="keywords" content="${escHtml(route.keywords)}" />`
  );
  out = replaceTag(
    out,
    /<link data-static-seo="true" rel="canonical" href="[^"]*"\s*\/?>/,
    `<link data-static-seo="true" rel="canonical" href="${escHtml(canonicalUrl)}" />`
  );
  out = replaceTag(
    out,
    /<meta data-static-seo="true" property="og:url" content="[^"]*"\s*\/?>/,
    `<meta data-static-seo="true" property="og:url" content="${escHtml(canonicalUrl)}" />`
  );
  out = replaceTag(
    out,
    /<meta data-static-seo="true" property="og:title" content="[^"]*"\s*\/?>/,
    `<meta data-static-seo="true" property="og:title" content="${escHtml(route.title)}" />`
  );
  out = replaceTag(
    out,
    /<meta data-static-seo="true" property="og:description" content="[^"]*"\s*\/?>/,
    `<meta data-static-seo="true" property="og:description" content="${escHtml(route.description)}" />`
  );
  out = replaceTag(
    out,
    /<meta data-static-seo="true" property="og:image" content="[^"]*"\s*\/?>/,
    `<meta data-static-seo="true" property="og:image" content="${escHtml(route.image)}" />`
  );
  out = replaceTag(
    out,
    /<meta data-static-seo="true" name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta data-static-seo="true" name="twitter:title" content="${escHtml(route.title)}" />`
  );
  out = replaceTag(
    out,
    /<meta data-static-seo="true" name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta data-static-seo="true" name="twitter:description" content="${escHtml(route.description)}" />`
  );
  out = replaceTag(
    out,
    /<meta data-static-seo="true" name="twitter:image" content="[^"]*"\s*\/?>/,
    `<meta data-static-seo="true" name="twitter:image" content="${escHtml(route.image)}" />`
  );

  if (!route.preserveRootSchema) {
    const routeSchemaJson = JSON.stringify(buildRouteSchema(route));
    out = out.replace('</head>', `  <script data-static-seo="true" type="application/ld+json">${routeSchemaJson}</script>\n  </head>`);
  }

  out = out.replace(/<div id="root"><\/div>/, `<div id="root">${renderSemanticBody(route)}</div>`);
  return out;
};

const ALL_ROUTES = [...CORE_ROUTES, ...PRODUCT_ROUTES, ...ARTICLE_ROUTES];

let count = 0;
for (const route of ALL_ROUTES) {
  const html = renderPageHtml(route);
  const relDir = route.path === '/' ? '' : route.path.replace(/^\/+/, '');
  const targetDir = relDir ? path.join(distDir, relDir) : distDir;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
  count += 1;
}

console.log(`[prerender] Generated static HTML for ${count} routes in dist/`);
