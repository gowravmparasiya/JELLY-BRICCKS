import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

export const SITE_URL = 'https://jelly-briccks.vercel.app';
export const DEFAULT_IMAGE = `${SITE_URL}/assets/granite-quarry.jpg`;

function toAbsoluteUrl(pathOrUrl) {
  if (!pathOrUrl) return DEFAULT_IMAGE;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

function buildJsonLd(schema) {
  if (!schema) return null;
  if (Array.isArray(schema)) {
    const graph = schema
      .filter(Boolean)
      .map((entry) => {
        if (!entry || typeof entry !== 'object') return entry;
        const { '@context': _ctx, ...rest } = entry;
        return rest;
      });
    if (graph.length === 0) return null;
    return {
      '@context': 'https://schema.org',
      '@graph': graph,
    };
  }
  return schema['@context']
    ? schema
    : { '@context': 'https://schema.org', ...schema };
}

export default function SeoHead({
  title,
  description,
  keywords,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
  schema = null,
}) {
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const ogImage = toAbsoluteUrl(image);
  const keywordString = Array.isArray(keywords) ? keywords.join(', ') : keywords;
  const jsonLd = buildJsonLd(schema);

  useEffect(() => {
    document.querySelectorAll('head [data-static-seo="true"]').forEach((el) => el.remove());
  }, []);

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {keywordString && <meta name="keywords" content={keywordString} />}
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <meta name="geo.region" content="IN-KA" />
      <meta name="geo.placename" content="Nelamangala, Bengaluru, India" />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Jelly Briicks by Marutii Rocks" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={ogImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImage} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}
