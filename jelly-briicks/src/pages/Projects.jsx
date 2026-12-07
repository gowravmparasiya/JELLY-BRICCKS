import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';
import { projectsData } from '../data/projects';

const CATEGORY_TABS = ['All Projects', 'Sports & Commercial', 'Commercial & Mixed', 'Container Dispatch', 'Industrial', 'Residential'];

function ProjectCard({ project, idx }) {
  const [imgIdx, setImgIdx] = useState(0);
  const currentImg = project.images[imgIdx] || project.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.18) }}
      className={`glass rounded-2xl overflow-hidden border border-white/[0.08] flex flex-col ${
        project.featured ? 'lg:col-span-3' : ''
      }`}
    >
      <div className={project.featured ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col flex-1'}>
        {/* Visual Media Column */}
        <div className={project.featured ? 'lg:col-span-7 flex flex-col bg-black/40 border-b lg:border-b-0 lg:border-r border-white/[0.06]' : 'flex flex-col bg-black/40'}>
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={currentImg.src}
              alt={`${project.title} — ${currentImg.label}`}
              loading={project.featured ? 'eager' : 'lazy'}
              decoding="async"
              className="w-full h-full object-cover opacity-90 hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="text-[9px] tracking-[0.22em] font-bold uppercase px-3 py-1 rounded bg-black/80 border border-white/15 text-jelly-rust">
                {project.category}
              </span>
              {project.featured && (
                <span className="text-[9px] tracking-[0.22em] font-bold uppercase px-3 py-1 rounded bg-jelly-rust text-white">
                  FEATURED SITE
                </span>
              )}
            </div>

            {project.images.length > 1 && (
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="text-[9px] tracking-[0.16em] font-bold uppercase px-2.5 py-1 rounded bg-black/80 border border-white/15 text-white/85">
                  {currentImg.label}
                </span>
                <div className="flex gap-1.5 bg-black/80 backdrop-blur-md border border-white/25 p-1 rounded-md shadow-lg">
                  {project.images.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setImgIdx(i)}
                      className={`w-9 h-7 rounded overflow-hidden border transition-all cursor-pointer shrink-0 ${
                        i === imgIdx
                          ? 'border-jelly-rust ring-1 ring-jelly-rust'
                          : 'border-white/25 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={img.src} alt={img.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Site Video when provided */}
          {project.video && (
            <div className="p-4 sm:p-5 border-t border-white/[0.06] bg-black/50">
              <div className="text-[9px] tracking-[0.22em] font-bold uppercase text-jelly-rust mb-2.5">
                ON-SITE VIDEO FOOTAGE · MATCH DAY NEW COURT (NELAMANGALA)
              </div>
              <video
                src={project.video}
                controls
                playsInline
                preload="metadata"
                poster={project.images[0]?.src}
                className="w-full rounded-xl border border-white/10 max-h-[300px] bg-black object-cover"
              />
            </div>
          )}
        </div>

        {/* Details Column */}
        <div className={`${project.featured ? 'lg:col-span-5' : 'flex-1'} p-7 sm:p-9 flex flex-col justify-between`}>
          <div>
            <div className="text-[10px] tracking-[0.22em] font-bold uppercase text-white/45 mb-2">
              {project.location}
              {project.client && <span className="text-jelly-rust"> · {project.client}</span>}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-white leading-tight mb-4">
              {project.title}
            </h2>
            <p className="text-sm text-white/65 font-light leading-relaxed mb-6">
              {project.summary}
            </p>

            {project.client && (
              <div className="mb-6 flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                <div className="flex items-center gap-3 min-w-0">
                  {project.clientLogo && (
                    <img
                      src={project.clientLogo}
                      alt={`${project.client} logo`}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 rounded-lg object-cover shrink-0 border border-white/10"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-[8px] tracking-[0.2em] font-bold uppercase text-white/45">
                      PROJECT PARTNER
                    </div>
                    <div className="text-xs font-semibold text-white truncate">
                      {project.client}
                    </div>
                  </div>
                </div>
                {project.clientUrl && (
                  <a
                    href={project.clientUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[9px] tracking-[0.18em] font-bold uppercase text-jelly-rust hover:text-white transition-colors shrink-0"
                  >
                    WEBSITE ↗
                  </a>
                )}
              </div>
            )}

            <div className="mb-6">
              <div className="text-[10px] tracking-[0.2em] font-bold uppercase text-jelly-rust mb-2.5">
                MATERIALS SUPPLIED
              </div>
              <ul className="space-y-2">
                {project.materials.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-xs text-white/80 font-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-jelly-rust mt-1.5 shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.specsNote && (
              <div className="px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-[11px] text-white/60 font-light mb-6">
                {project.specsNote}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/[0.06]">
            {project.journalArticleId && (
              <Link
                to={`/journal/${project.journalArticleId}`}
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] font-bold uppercase text-white bg-jelly-rust px-4 py-2.5 rounded-lg hover:bg-white hover:text-black transition-colors"
              >
                READ CASE STUDY <span>→</span>
              </Link>
            )}
            <Link
              to="/contact"
              className="text-[10px] tracking-[0.2em] font-bold uppercase text-jelly-rust hover:text-white transition-colors"
            >
              ENQUIRE FOR SIMILAR SITE ↗
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');

  const visibleProjects =
    selectedCategory === 'All Projects'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24 pb-24 font-body overflow-x-clip">
      <SeoHead
        title="All Projects — Match Day New Court Pool, Industrial & Residential Sites | Jelly Briicks"
        description="Explore completed and ongoing site deliveries from Jelly Briicks by Marutii Rocks, including the Nelamangala Match Day New Court Semi-Olympic swimming pool, DMY Construction Company (Nelamangala T B Road), and DMY Site opposite BGS College."
        keywords={[
          'Nelamangala Match Day New Court swimming pool blocks',
          'BGS College Nelamangala construction blocks',
          'semi Olympic swimming pool 4 inch solid cement blocks',
          '6 inch solid cement blocks surrounding rooms Bengaluru',
          'Jelly Briicks all projects Nelamangala',
        ]}
        path="/projects"
        image="/assets/matchday-pool-1.jpg"
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'All Projects', item: `${SITE_URL}/projects` },
            ],
          },
          {
            '@type': 'CollectionPage',
            name: 'All Site Projects — Jelly Briicks by Marutii Rocks',
            url: `${SITE_URL}/projects`,
          },
        ]}
      />

      {/* Hero */}
      <section className="px-6 md:px-20 py-20 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-50 pointer-events-none" />
        <div className="relative max-w-3xl">
          <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-6">
            SITE PORTFOLIO · ALL PROJECTS
          </div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl text-white leading-[1.05] mb-6">
            <SplitText>Built on site,</SplitText>
            <br />
            <span className="italic text-jelly-rust">
              <SplitText delay={0.12}>across Nelamangala &amp; Bengaluru.</SplitText>
            </span>
          </h1>
          <p className="text-base md:text-lg text-white/60 font-light leading-relaxed">
            Direct plant-to-site solid block deliveries across Nelamangala and Bengaluru — from sports complexes and semi-Olympic pool basins to industrial sheds and homes.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-6 md:px-20 py-6 border-b border-white/[0.06]">
        <div className="flex items-center gap-6 md:gap-10 overflow-x-auto no-scrollbar whitespace-nowrap py-1">
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedCategory(tab)}
                className={`relative shrink-0 text-xs tracking-[0.18em] font-bold uppercase pb-2 transition-colors cursor-pointer ${
                  active ? 'text-jelly-rust' : 'text-white/50 hover:text-white'
                }`}
              >
                {tab}
                {active && (
                  <motion.div
                    layoutId="projects-tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-jelly-rust"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 md:px-20 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} idx={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}
