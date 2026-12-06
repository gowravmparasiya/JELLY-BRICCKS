import { articlesIndex, articlesIndexById } from './articlesIndex';

export { articlesIndex as articlesData, articlesIndexById };

const batchCache = new Map();

async function loadBatch(batchKey) {
  if (batchCache.has(batchKey)) return batchCache.get(batchKey);

  let loader;
  if (batchKey === 'article7') {
    loader = import('./journal/featuredPoolArticle').then((m) => [m.featuredPoolArticle]);
  } else if (batchKey === 'batch1') {
    loader = import('./journal/batch1').then((m) => m.batch1Articles);
  } else if (batchKey === 'batch2') {
    loader = import('./journal/batch2').then((m) => m.batch2Articles);
  } else if (batchKey === 'batch3') {
    loader = import('./journal/batch3').then((m) => m.batch3Articles);
  } else if (batchKey === 'batch4') {
    loader = import('./journal/batch4').then((m) => m.batch4Articles);
  } else {
    return [];
  }

  const promise = loader;
  batchCache.set(batchKey, promise);
  return promise;
}

export async function loadArticleById(id) {
  const meta = articlesIndexById[String(id)];
  if (!meta) return null;
  const list = await loadBatch(meta.batch);
  return list.find((a) => String(a.id) === String(id)) || null;
}

export function getRelatedArticles(id, category, limit = 3) {
  const sameCategory = articlesIndex.filter(
    (a) => String(a.id) !== String(id) && a.category === category
  );
  const others = articlesIndex.filter(
    (a) => String(a.id) !== String(id) && a.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
