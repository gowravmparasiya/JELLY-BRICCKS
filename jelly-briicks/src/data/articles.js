export const articlesData = [
  {
    id: 1,
    title: 'The Shift to Manufactured Sand in Modern Construction',
    category: 'INDUSTRY INSIGHTS',
    date: 'OCT 12',
    image: '/assets/sand-crusher.jpg',
    excerpt:
      'As river sand extraction becomes heavily regulated, manufactured sand (M-Sand) emerges as the sustainable, high-strength alternative.',
    content: `
      <p>For decades, river sand was the standard fine aggregate across Indian construction. However, riverbed depletion and mining restrictions have pushed builders toward Manufactured Sand (M-Sand) and Crushed Sand (C-Sand).</p>
      <br/>
      <p>M-Sand is produced by crushing hard granite stone into fine particles processed under controlled gradation to suit concrete mix design requirements.</p>
      <br/>
      <h3 class="text-2xl font-display text-white my-6">Why Contractors Specify M-Sand</h3>
      <p>Manufactured fine aggregate avoids seasonal supply swings and organic riverbank impurities, helping site engineers regulate mix consistency cleanly.</p>
      <br/>
      <p>At Jelly Briicks by Marutii Rocks, M-Sand, P-Sand, and C-Sand are coordinated per project grading and batch availability.</p>
    `,
  },
  {
    id: 2,
    title: 'Hydraulic Pressing & Extended Water Curing in Solid Cement Blocks',
    category: 'TECHNICAL SERIES',
    date: 'SEP 28',
    image: '/assets/6-inch-solid-blocks.jpg',
    excerpt:
      'How controlled automatic hydraulic compaction and 15–21 day extended water curing shape solid cement block consistency.',
    content: `
      <p>The reliability of solid cement blockwork depends on mix proportioning, mechanical compaction, and thorough curing hydration. At JELLY BRIICKS, selected 6 mm aggregates, stone dust, cement, and water are compacted inside automatic hydraulic-press systems.</p>
      <br/>
      <h3 class="text-2xl font-display text-white my-6">15–21 Days Normal Water Curing</h3>
      <p>If freshly pressed concrete blocks dry out too quickly in open yards, cement hydration stalls before full strength develops.</p>
      <br/>
      <p>Our solid cement blocks are moved systematically by forklifts and mechanical block grabbers for normal extended water curing — generally 15 days and extended up to 21 days depending on weather conditions — before dispatch.</p>
    `,
  },
  {
    id: 3,
    title: 'Hydro-Pressed Solid Cement Blocks vs. Traditional Wall Units: Site Guide',
    category: 'CASE STUDY',
    date: 'SEP 15',
    image: '/assets/4-inch-block-bg.png',
    excerpt:
      'Comparing nominal sizing, walling speed, and normal water curing practices across residential and commercial construction sites.',
    content: `
      <p>Across Bengaluru, builders have shifted toward hydro-pressed solid cement blocks in nominal 4", 6", and 8" thicknesses (400 × 200 mm nominal face) as well as lightweight AAC blocks.</p>
      <br/>
      <h3 class="text-2xl font-display text-white my-6">Dimensional Consistency &amp; Walling Speed</h3>
      <p>Because each nominal 400 × 200 mm concrete block covers a larger wall face with defined edges, builders achieve straight courses while managing mortar consumption efficiently.</p>
      <br/>
      <p>With extended 15–21 day normal water curing, hydro-pressed solid cement blocks (~6 N/mm² approx.) arrive ready for structural walling per applicable project engineering specifications.</p>
    `,
  },
  {
    id: 4,
    title: 'Grading Aggregates: Choosing 6mm, 12mm, 20mm & 40mm Fractions',
    category: 'TECHNICAL SERIES',
    date: 'AUG 30',
    image: '/assets/agg-20mm.jpg',
    excerpt:
      'Matching nominal stone fractions to concrete batching, precast block production, and mass foundation works.',
    content: `
      <p>Selecting the right aggregate size helps balance concrete compaction around reinforcement steel and surface finish quality across precast elements.</p>
      <br/>
      <h3 class="text-2xl font-display text-white my-6">Nominal Fractions by Application</h3>
      <p>Fine 6 mm aggregates serve precast blocks and tight sections, 12 mm and 20 mm fractions serve RCC mixes per project specifications, and 40 mm aggregates support mass concrete beds and civil bases.</p>
      <br/>
      <p>Follow engineer-verified bulk density and sieve testing rather than universal weight assumptions when batching by volume or tonnage.</p>
    `,
  },
  {
    id: 5,
    title: "Shiv Shakthi Stone Crusher (1998): Heritage Archive",
    category: 'HERITAGE ARCHIVE · 1998',
    date: 'AUG 10',
    image: '/assets/archival-quarry.jpg',
    excerpt:
      "Inside our 1998 Shiv Shakthi Stone Crusher heritage archive and the family roots behind today's hydraulic-press manufacturing.",
    content: `
      <p>Every legacy has a foundation. Our family's journey in construction materials began with stone crushing and timber processing roots in 1975 and 1986, continuing into Shiv Shakthi Stone Crusher in Nelamangala, Bengaluru (founded by Late Shri Jayanthi Lal Dhanji Lal Parasiya).</p>
      <br/>
      <h3 class="text-2xl font-display text-white my-6">1998 Shiv Shakthi Stone Crusher Archive</h3>
      <p>As regional building standards and regulations evolved, that deep practical understanding of stone aggregates expanded into modern hydraulic-pressed solid cement block manufacturing and material supply under Marutii Rocks and JELLY BRIICKS.</p>
      <br/>
      <p>Our goal remains consistent: honest material selection, steady curing discipline, and dependable support for builders, contractors, and homeowners.</p>
    `,
  },
  {
    id: 6,
    title: 'Understanding M-Sand, P-Sand & C-Sand in Site Concrete Mixes',
    category: 'INDUSTRY INSIGHTS',
    date: 'JUL 22',
    image: '/assets/sand-2.jpg',
    excerpt:
      'Practical guide to selecting concrete sand, plastering sand, and crushed sand according to grading and project specifications.',
    content: `
      <p>Natural riverbed sand varies widely across seasons and sources, prompting concrete engineers and contractors to specify controlled crushed sands matching mix requirements.</p>
      <br/>
      <h3 class="text-2xl font-display text-white my-6">Matching Sand Type to Application</h3>
      <p>Separating concrete-mix M-Sand from finer plastering P-Sand and C-Sand lets contractors follow structural mix designs clearly across blockwork mortar, RCC concrete, and facade plastering.</p>
      <br/>
      <p>Always verify moisture conditions and sieve grading documents prior to finalizing concrete batch proportions.</p>
    `,
  },
];

export const articlesById = Object.fromEntries(articlesData.map((a) => [String(a.id), a]));
