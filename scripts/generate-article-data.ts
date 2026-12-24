/**
 * 產生輕量條目索引與全文搜尋索引，讓首頁不必打包全部條目全文。
 *
 * - src/data/articleMeta.generated.ts：標題、摘要、分類等輕量欄位，
 *   以及條目 id 對應的模組路徑（開啟條目時才動態載入全文）。
 * - public/search-index.json：全文純文字與來源標題，
 *   使用者開始搜尋時才下載，保留內文搜尋功能。
 *
 * dev / build 前會自動執行（見 package.json），新增條目後不需手動維護。
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { articles } from '../src/data/articles/index';
import { getDerivedCategories } from '../src/data/categories';
import { stripMarkdownForSearch } from '../src/utils/search';
import type { ArticleMeta } from '../src/types';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// 從 articles/index.ts 解析「匯入變數 -> 檔案」與 rawArticles 順序，
// 對應出每個條目 id 所在的模組，開啟條目時只載入該檔案。
const indexSource = readFileSync(resolve(root, 'src/data/articles/index.ts'), 'utf8');
const importFileByVar = new Map<string, string>();
for (const match of indexSource.matchAll(
  /import\s*\{\s*([A-Za-z0-9_$]+)\s*\}\s*from\s*'\.\/([a-z0-9-]+)';/g
)) {
  importFileByVar.set(match[1], match[2]);
}
const rawArrayMatch = indexSource.match(/const rawArticles[^=]*=\s*\[([\s\S]*?)\];/);
if (!rawArrayMatch) {
  throw new Error('generate-article-data: 找不到 rawArticles 陣列');
}
const orderedVars = rawArrayMatch[1]
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
if (orderedVars.length !== articles.length) {
  throw new Error(
    `generate-article-data: rawArticles 有 ${orderedVars.length} 項，但 articles 有 ${articles.length} 篇，對應不上`
  );
}

const articleModulePaths: Record<string, string> = {};
articles.forEach((article, i) => {
  const file = importFileByVar.get(orderedVars[i]);
  if (!file) {
    throw new Error(`generate-article-data: 找不到條目 ${article.id} 的模組檔案`);
  }
  articleModulePaths[article.id] = `./articles/${file}.ts`;
});

const articleMeta: ArticleMeta[] = articles.map((article) => ({
  id: article.id,
  title: article.title,
  ...(article.aliases?.length ? { aliases: article.aliases } : {}),
  category: article.category,
  ...(article.categories?.length ? { categories: article.categories } : {}),
  ...(() => {
    const derived = getDerivedCategories(article);
    return derived.length ? { derivedCategories: derived } : {};
  })(),
  date: article.date,
  excerpt: article.excerpt,
  icon: article.icon,
  relatedIds: article.relatedIds || [],
  outgoingLinks: Array.from(
    new Set(
      [...article.markdown.matchAll(/\[\[([a-z0-9-]+)(?:\|[^\]]*)?\]\]/g)].map((m) => m[1])
    )
  ),
  sourceCount: article.sources?.length || 0,
  ...(article.isDraft ? { isDraft: true } : {}),
}));

const metaFile = `// 自動產生，勿手改。來源：scripts/generate-article-data.ts
import type { ArticleMeta } from '../types';

export const articleMeta: ArticleMeta[] = ${JSON.stringify(articleMeta, null, 1)};

export const articleModulePaths: Record<string, string> = ${JSON.stringify(articleModulePaths, null, 1)};
`;
writeFileSync(resolve(root, 'src/data/articleMeta.generated.ts'), metaFile);

const searchIndex: Record<string, { body: string; sourceTitles: string }> = {};
for (const article of articles) {
  searchIndex[article.id] = {
    body: stripMarkdownForSearch(article.markdown),
    sourceTitles: (article.sources || []).map((s) => s.title).join(' '),
  };
}
writeFileSync(resolve(root, 'public/search-index.json'), JSON.stringify(searchIndex));

// 紅鏈清單：內文連到尚不存在條目的目標，依被連次數排序，
// 供「紅鏈（待建立條目）」頁面使用。紅鏈保留在內文中，這裡只是彙整。
const existingIds = new Set(articles.map((a) => a.id));
const redLinkMap = new Map<
  string,
  { slug: string; titles: Map<string, number>; count: number; linkedFrom: { id: string; title: string }[] }
>();
for (const article of articles) {
  for (const match of article.markdown.matchAll(/\[\[([a-z0-9-]+)(?:\|([^\]]*))?\]\]/g)) {
    const slug = match[1];
    if (existingIds.has(slug)) continue;
    const display = (match[2] || slug).trim();
    let entry = redLinkMap.get(slug);
    if (!entry) {
      entry = { slug, titles: new Map(), count: 0, linkedFrom: [] };
      redLinkMap.set(slug, entry);
    }
    entry.count += 1;
    entry.titles.set(display, (entry.titles.get(display) || 0) + 1);
    if (!entry.linkedFrom.some((from) => from.id === article.id)) {
      entry.linkedFrom.push({ id: article.id, title: article.title });
    }
  }
}
const redLinks = Array.from(redLinkMap.values())
  .map((entry) => ({
    slug: entry.slug,
    title: Array.from(entry.titles.entries()).sort((a, b) => b[1] - a[1])[0][0],
    count: entry.count,
    linkedFrom: entry.linkedFrom,
  }))
  .sort((a, b) => b.count - a.count || a.title.localeCompare(b.title, 'zh-Hant-TW-u-co-stroke'));
writeFileSync(
  resolve(root, 'src/data/redLinks.generated.ts'),
  `// 自動產生，勿手改。來源：scripts/generate-article-data.ts\n` +
    `export interface RedLink { slug: string; title: string; count: number; linkedFrom: { id: string; title: string }[] }\n\n` +
    `export const redLinks: RedLink[] = ${JSON.stringify(redLinks, null, 1)};\n`
);

console.log(
  `generate-article-data: ${articleMeta.length} 篇條目索引已產生 ` +
    `(meta ${(metaFile.length / 1024).toFixed(0)} KB, search index ${(JSON.stringify(searchIndex).length / 1024).toFixed(0)} KB)`
);
