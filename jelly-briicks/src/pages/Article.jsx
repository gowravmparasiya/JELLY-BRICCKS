import { useParams, Link } from 'react-router-dom';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import { articlesById } from '../data/articles';

export default function Article() {
  const { id } = useParams();
  const article = articlesById[id];

  if (!article) {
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

  const articlePath = `/journal/${article.id}`;

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-24">
      <SeoHead
        title={`${article.title} | Jelly Briicks Journal`}
        description={article.excerpt}
        keywords={[
          article.title,
          article.category,
          'Jelly Briicks Journal',
          'Marutii Rocks Bengaluru',
          'construction materials Nelamangala',
        ]}
        path={articlePath}
        image={article.image}
        type="article"
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE_URL}/journal` },
              { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_URL}${articlePath}` },
            ],
          },
          {
            '@type': 'Article',
            headline: article.title,
            description: article.excerpt,
            image: `${SITE_URL}${article.image}`,
            articleSection: article.category,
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
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-20 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[10px] tracking-[0.2em] font-bold text-white uppercase bg-jelly-rust px-3 py-1">
              {article.category}
            </span>
            <span className="text-xs tracking-[0.2em] font-bold text-white/70 uppercase">
              {article.date}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white max-w-4xl leading-[1.08]">
            {article.title}
          </h1>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-[800px] mx-auto px-8 md:px-12 py-20">
        <Link
          to="/journal"
          className="text-xs tracking-[0.2em] font-bold text-white/60 uppercase hover:text-jelly-rust transition-colors mb-14 inline-block"
        >
          ← BACK TO JOURNAL
        </Link>

        <p className="text-xl md:text-2xl font-light text-white/85 italic mb-14 leading-relaxed border-l-2 border-jelly-rust pl-6">
          {article.excerpt}
        </p>

        <div
          className="prose prose-invert prose-lg max-w-none font-body text-white/70 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </div>
    </div>
  );
}
