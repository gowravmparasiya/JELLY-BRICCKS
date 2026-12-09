import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';
import TaglineBanner from '../components/TaglineBanner';
import { projectsData } from '../data/projects';

const CATEGORY_TABS = ['All Projects', 'Sports & Commercial', 'Commercial & Mixed', 'Container Dispatch', 'Industrial', 'Residential'];

function ProjectCard({ project, idx, onExpandVideo }) {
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
                  {project.unloadingVideo && (
                    <button
                      type="button"
                      onClick={() => onExpandVideo(project.unloadingVideo)}
                      title="Watch 0:25 Tractor Unloading Drop Test"
                      className="px-2 h-7 rounded border border-emerald-400/50 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/35 text-[9px] font-bold tracking-[0.12em] uppercase inline-flex items-center gap-1 cursor-pointer shrink-0 transition-colors"
                    >
                      <span>▶</span>
                      <span>{project.unloadingVideo.duration}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Unloading Durability Test Video + Strength Proof Caption */}
          {project.unloadingVideo && (
            <div className="p-4 sm:p-5 border-t border-white/[0.06] bg-gradient-to-br from-jelly-rust/[0.08] via-black/50 to-emerald-500/[0.04]">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-center">
                <div className="md:col-span-6 relative group rounded-xl overflow-hidden border border-white/15 bg-black aspect-video">
                  <video
                    src={project.unloadingVideo.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={project.images[0]?.src}
                    aria-label={project.unloadingVideo.title}
                    onClick={() => onExpandVideo(project.unloadingVideo)}
                    className="w-full h-full object-cover cursor-pointer"
                  />
                  <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/80 border border-emerald-400/35 text-[9px] tracking-[0.18em] font-bold uppercase text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{project.unloadingVideo.duration} · LIVE UNLOADING</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onExpandVideo(project.unloadingVideo)}
                    aria-label="Expand unloading video with full playback controls"
                    className="absolute bottom-2.5 right-2.5 px-3 py-1.5 rounded-lg bg-black/85 hover:bg-jelly-rust border border-white/20 text-[9px] tracking-[0.16em] font-bold uppercase text-white transition-colors cursor-pointer"
                  >
                    Expand Controls ↗
                  </button>
                </div>

                <div className="md:col-span-6 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-1.5 w-fit px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[9px] tracking-[0.2em] font-bold uppercase text-emerald-300 mb-2.5">
                    <span>✓</span>
                    <span>{project.unloadingVideo.badge}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-white leading-snug mb-2">
                    {project.unloadingVideo.title}
                  </h3>
                  <p className="text-xs text-white/75 font-light leading-relaxed mb-3.5">
                    {project.unloadingVideo.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onExpandVideo(project.unloadingVideo)}
                    className="w-fit inline-flex items-center gap-2 text-[10px] tracking-[0.18em] font-bold uppercase text-jelly-rust hover:text-white transition-colors cursor-pointer"
                  >
                    <span>WATCH FULL PLAYER WITH CONTROLS</span>
                    <span>↗</span>
                  </button>
                </div>
              </div>
            </div>
          )}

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
  const [expandedVideo, setExpandedVideo] = useState(null);

  useEffect(() => {
    if (!expandedVideo) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setExpandedVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedVideo]);

  const visibleProjects =
    selectedCategory === 'All Projects'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24 font-body overflow-x-clip">
      <SeoHead
        title="Projects & Site Deliveries — Vishal Mart, Match Day Pool & Commercial Sites | Jelly Briicks"
        description="Explore completed commercial & residential site deliveries from Jelly Briicks by Marutii Rocks, including Vishal Mart Commercial Retail Complex (6&quot; AAC blocks, Nelamangala), Match Day New Court Semi-Olympic pool, and DMY Construction sites."
        keywords={[
          'Vishal Mart Nelamangala 6 inch AAC blocks',
          'Nelamangala Match Day New Court swimming pool blocks',
          'BGS College Nelamangala construction blocks',
          'semi Olympic swimming pool 4 inch solid cement blocks',
          'commercial retail masonry AAC blocks Bengaluru',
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
      <section className="px-6 md:px-20 pt-14 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              idx={idx}
              onExpandVideo={setExpandedVideo}
            />
          ))}
        </div>
      </section>

      {/* Tailored Projects Tagline Banner */}
      <TaglineBanner
        tagline="Proven on real sites. Built to last for decades."
        brandMark="JELLY BRIICKS"
        brandSub="WE BUILT THE BASE."
      />

      {/* Expanded Video Player Modal */}
      {expandedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expandedVideo.title}
          onClick={() => setExpandedVideo(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl bg-[#0e0e0e] border border-white/15 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div className="min-w-0">
                <div className="text-[9px] tracking-[0.2em] font-bold uppercase text-emerald-300 mb-1">
                  {expandedVideo.badge}
                </div>
                <h4 className="font-display text-lg sm:text-2xl text-white truncate">
                  {expandedVideo.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setExpandedVideo(null)}
                aria-label="Close expanded video player"
                className="px-3.5 py-2 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-jelly-rust hover:border-jelly-rust text-[10px] tracking-[0.18em] font-bold uppercase text-white transition-colors cursor-pointer shrink-0"
              >
                ✕ Close
              </button>
            </div>
            <div className="bg-black">
              <video
                src={expandedVideo.src}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[72vh] aspect-video object-contain bg-black"
              />
            </div>
            <div className="px-5 py-4 border-t border-white/10 bg-[#0b0b0b]">
              <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed">
                {expandedVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
