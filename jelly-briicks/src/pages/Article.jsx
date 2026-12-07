import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import FieldReelPlayer from '../components/FieldReelPlayer';
import { articlesIndexById, getRelatedArticles, loadArticleById } from '../data/articles';

export default function Article() {
  const { id } = useParams();
  const meta = articlesIndexById[String(id)];
  const [loadedArticle, setLoadedArticle] = useState(null);

  useEffect(() => {
    let active = true;
    if (!meta) return undefined;

    loadArticleById(id).then((full) => {
      if (active) setLoadedArticle(full);
    });

    return () => {
      active = false;
    };
  }, [id, meta]);

  if (!meta) {
    return (
      <div className="bg-[#080808] text-white pt-32 pb-24 px-6 text-center min-h-[100dvh] flex flex-col items-center justify-center gap-6">
        <SeoHead
          title="Article Not Found | Jelly Briicks"
          description="The requested Jelly Briicks field note could not be found."
          path={`/journal/${id}`}
          noindex
        />
        <p className="font-display text-3xl text-white">Article not found.</p>
        <Link
          to="/journal"
          className="text-xs tracking-[0.2em] font-bold text-jelly-rust uppercase border-b border-jelly-rust pb-1 hover:text-white hover:border-white transition-colors"
        >
          ← BACK TO JOURNAL
        </Link>
      </div>
    );
  }

  const fullArticle =
    loadedArticle && String(loadedArticle.id) === String(id) ? loadedArticle : null;
  const article = fullArticle || meta;
  const loading = !fullArticle;
  const articlePath = `/journal/${meta.id}`;
  const related = getRelatedArticles(meta.id, meta.category, 3);

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-24">
      <SeoHead
        title={`${meta.title} | Jelly Briicks Journal`}
        description={meta.excerpt}
        keywords={[
          meta.title,
          meta.category,
          'Jelly Briicks Journal',
          'Marutii Rocks Bengaluru',
          'construction materials Nelamangala',
        ]}
        path={articlePath}
        image={meta.image}
        type="article"
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE_URL}/journal` },
              { '@type': 'ListItem', position: 3, name: meta.title, item: `${SITE_URL}${articlePath}` },
            ],
          },
          {
            '@type': 'Article',
            headline: meta.title,
            description: meta.excerpt,
            image: `${SITE_URL}${meta.image}`,
            articleSection: meta.category,
            url: `${SITE_URL}${articlePath}`,
            author: { '@id': `${SITE_URL}/#organization` },
            publisher: { '@id': `${SITE_URL}/#organization` },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `${SITE_URL}${articlePath}`,
            },
          },
        ]}
      />

      {/* Hero Image */}
      <div className="w-full h-[50vh] md:h-[65vh] bg-black relative overflow-hidden border-b border-white/[0.06]">
        <img
          src={meta.image}
          alt={meta.title}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-20 max-w-[1200px] mx-auto">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="text-[10px] tracking-[0.2em] font-bold text-white uppercase bg-jelly-rust px-3 py-1">
              {meta.category}
            </span>
            <span className="text-xs tracking-[0.2em] font-bold text-white/70 uppercase">
              {meta.date}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white max-w-4xl leading-[1.08]">
            {meta.title}
          </h1>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-[820px] mx-auto px-8 md:px-12 py-20">
        <Link
          to="/journal"
          className="text-xs tracking-[0.2em] font-bold text-white/60 uppercase hover:text-jelly-rust transition-colors mb-14 inline-block"
        >
          ← BACK TO JOURNAL
        </Link>

        <p className="text-xl md:text-2xl font-light text-white/85 italic mb-10 leading-relaxed border-l-2 border-jelly-rust pl-6">
          {meta.excerpt}
        </p>

        {(article.clientName || article.clientUrl) && (
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
            <div className="flex items-center gap-4 min-w-0">
              {article.clientLogo && (
                <img
                  src={article.clientLogo}
                  alt={`${article.clientName || 'Project Partner'} logo`}
                  className="w-12 h-12 rounded-xl object-cover shrink-0 border border-white/10"
                />
              )}
              <div className="min-w-0">
                <div className="text-[9px] tracking-[0.24em] font-bold uppercase text-jelly-rust mb-0.5">
                  PROJECT PARTNER
                </div>
                <div className="font-display text-xl sm:text-2xl text-white truncate">
                  {article.clientName}
                </div>
              </div>
            </div>
            {article.clientUrl && (
              <a
                href={article.clientUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-white/15 text-[10px] tracking-[0.2em] font-bold uppercase text-white/85 hover:border-jelly-rust hover:text-jelly-rust transition-colors shrink-0"
              >
                VISIT DMYGROUP.IN ↗
              </a>
            )}
          </div>
        )}

        {/* Uploaded Site Video */}
        {article.video && (
          <div className="mb-12 rounded-2xl overflow-hidden border border-white/10 bg-black/60">
            <div className="px-5 py-3 border-b border-white/[0.06] flex items-center justify-between text-[10px] tracking-[0.22em] font-bold uppercase text-jelly-rust">
              <span>{article.videoCaption || 'ON-SITE VIDEO · MATCH DAY NEW COURT (NELAMANGALA)'}</span>
              <span className="text-white/45">PLAY CLIP</span>
            </div>
            <video
              src={article.video}
              controls
              playsInline
              preload="metadata"
              poster={article.image}
              className="w-full max-h-[520px] bg-black object-contain"
            />
          </div>
        )}

        {/* Interactive Multi-Frame Field Reel */}
        {article.reelFrames?.length > 0 && (
          <FieldReelPlayer
            key={article.id}
            frames={article.reelFrames}
            title={article.videoTitle || 'FIELD MOTION REEL'}
          />
        )}

        {/* Body Content */}
        {loading ? (
          <div className="py-12 text-xs tracking-[0.25em] uppercase text-white/40">
            Loading field note...
          </div>
        ) : (
          <div
            className="prose prose-invert prose-lg max-w-none font-body text-white/75 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: article.content || '' }}
          />
        )}

        {/* Secondary Photo Showcase */}
        {article.secondaryImage && (
          <figure className="mt-12 rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
            <img
              src={article.secondaryImage}
              alt={article.secondaryCaption || article.title}
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover"
            />
            {article.secondaryCaption && (
              <figcaption className="px-5 py-3.5 text-xs text-white/55 font-light border-t border-white/[0.06]">
                {article.secondaryCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="mt-20 pt-14 border-t border-white/[0.08]">
            <div className="text-[10px] tracking-[0.28em] font-bold uppercase text-white/45 mb-6">
              RELATED MATERIAL NOTES
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/journal/${rel.id}`}
                  className="group glass glass-hover rounded-xl overflow-hidden block"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-[8px] tracking-[0.22em] text-jelly-rust font-bold uppercase mb-1.5">
                      {rel.category}
                    </div>
                    <h4 className="font-display text-lg text-white group-hover:text-jelly-rust transition-colors leading-snug line-clamp-2">
                      {rel.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
