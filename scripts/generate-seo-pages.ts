/**
 * SEO 靜態頁產生器：build 後為每篇條目產生 dist/article/<id>/index.html，
 * 讓搜尋引擎能逐篇收錄（主站是 hash 路由，爬蟲只看得到首頁）。
 * 同時產生 dist/sitemap.xml。新增條目後 build 會自動重產，不需手動維護。
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { articles } from '../src/data/articles/index';
import type { Article } from '../src/types';
import { CATEGORY_SLUGS } from '../src/data/categorySlugs';

const SITE = 'https://idlccp1984.github.io/akashipedia';
const DIST = join(process.cwd(), 'dist');

if (!existsSync(DIST)) {
  console.error('dist/ 不存在，請先跑 vite build');
  process.exit(1);
}

const ids = new Set(articles.map((a) => a.id));
// 靜態頁同時載入主站程式：爬蟲看到預先產生的全文，讀者開頁直接進完整介面
const shell = readFileSync(join(DIST, 'index.html'), 'utf8');
const appTags = [...shell.matchAll(/<script[^>]*src="[^"]*"[^>]*><\/script>|<link[^>]*rel="stylesheet"[^>]*>/g)]
  .map((m) => m[0]).join('\n');
copyFileSync(join(DIST, 'index.html'), join(DIST, '404.html')); // 深連結（分類/搜尋等）靠它接住
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 行內 markdown → HTML（內鏈、腳註、粗斜體、一般連結、圖片） */
function inline(text: string): string {
  let out = esc(text);
  out = out.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]*))?\]\]/g, (_m, id, label) => {
    const name = label || id;
    return ids.has(id)
      ? `<a href="${SITE}/article/${id}/">${name}</a>`
      : `<span class="redlink">${name}</span>`;
  });
  out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');
  out = out.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  out = out.replace(/\[\^(\d+)\]/g, '<sup><a href="#ref-$1">[$1]</a></sup>');
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  return out;
}

/** 區塊 markdown → HTML（標題、段落、清單、引言、表格、分隔線） */
function markdownToHtml(md: string): string {
  const lines = md.split('\n');
  const html: string[] = [];
  let para: string[] = [];
  let list: string[] = [];
  let table: string[][] = [];
  const flushPara = () => {
    if (para.length) html.push(`<p>${inline(para.join(''))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (list.length) html.push(`<ul>${list.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`);
    list = [];
  };
  const flushTable = () => {
    if (table.length) {
      const [head, ...rows] = table;
      html.push(
        `<table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>` +
          `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
      );
    }
    table = [];
  };
  const flushAll = () => { flushPara(); flushList(); flushTable(); };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flushAll(); continue; }
    if (/^::video\[/.test(line)) continue;
    const heading = line.match(/^(#{2,4})\s+(.*)$/);
    if (heading) {
      flushAll();
      const level = Math.min(heading[1].length, 4);
      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(line)) { flushAll(); html.push('<hr>'); continue; }
    if (line.startsWith('|') && line.endsWith('|')) {
      flushPara(); flushList();
      const cells = line.slice(1, -1).split('|').map((c) => c.trim());
      if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) table.push(cells);
      continue;
    }
    flushTable();
    const item = line.match(/^[-*]\s+(.*)$/) || line.match(/^\d+[.)]\s+(.*)$/);
    if (item) { flushPara(); list.push(item[1]); continue; }
    flushList();
    if (line.startsWith('> ')) { flushPara(); html.push(`<blockquote>${inline(line.slice(2))}</blockquote>`); continue; }
    para.push(line);
  }
  flushAll();
  return html.join('\n');
}

const CSS = `
body{font-family:"Noto Serif TC",serif;color:#202122;background:#fcfcfd;margin:0;line-height:1.85}
main{max-width:760px;margin:0 auto;padding:32px 20px 64px}
header.site{font-family:sans-serif;font-size:14px;margin-bottom:28px}
header.site a{color:#0645ad;text-decoration:none;font-weight:600}
h1{font-size:32px;line-height:1.3;margin:0 0 8px}
.aliases{color:#666;font-size:14px;font-family:sans-serif}
.infobox{border:1px solid #ddd;background:#f8f9fa;padding:14px 18px;margin:20px 0;font-family:sans-serif;font-size:14px}
.infobox table{border-collapse:collapse}
.infobox th{text-align:left;padding:3px 16px 3px 0;color:#555;vertical-align:top;white-space:nowrap}
.infobox td{padding:3px 0}
a{color:#0645ad}
.redlink{color:#ba0000}
img{max-width:100%}
table{border-collapse:collapse;font-size:14px}
th,td{border:1px solid #ddd;padding:6px 10px}
blockquote{border-left:3px solid #b08d3e;margin:16px 0;padding:4px 16px;color:#444}
.refs{font-size:14px;font-family:sans-serif}
.open-app{display:inline-block;margin:24px 0;padding:10px 18px;border:1px solid #0645ad;border-radius:999px;text-decoration:none;font-family:sans-serif;font-size:14px}
footer{margin-top:40px;padding-top:16px;border-top:1px solid #e5e5e5;font-family:sans-serif;font-size:13px;color:#666}
`;

function articlePage(a: Article): string {
  const url = `${SITE}/article/${a.id}/`;
  
  const desc = a.excerpt.replace(/\s+/g, ' ').slice(0, 160);
  const cats = a.categories?.length ? a.categories : a.category ? [a.category] : [];
  const image = a.banner?.url || a.infobox?.image?.url;
  const imageUrl = image
    ? image.startsWith('http') ? image : `${SITE}${image.startsWith('/') ? '' : '/'}${image}`
    : `${SITE}/og-image.jpg`;
  const infobox = a.infobox?.rows?.length
    ? `<aside class="infobox"><table>${a.infobox.rows
        .map((r) => `<tr><th>${esc(r.label)}</th><td>${esc(r.value)}</td></tr>`)
        .join('')}</table></aside>`
    : '';
  const refs = a.sources?.length
    ? `<h2>參考資料</h2><ol class="refs">${a.sources
        .map((s, i) => `<li id="ref-${i + 1}"><a href="${esc(s.url)}" rel="noopener">${esc(s.title)}</a></li>`)
        .join('')}</ol>`
    : '';
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: desc,
    url,
    datePublished: a.date,
    inLanguage: 'zh-TW',
    isPartOf: { '@type': 'WebSite', name: '阿卡西百科', url: `${SITE}/` },
    ...(a.aliases?.length ? { alternateName: a.aliases } : {}),
  });
  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(a.title)} – 阿卡西百科</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="阿卡西百科">
<meta property="og:title" content="${esc(a.title)} – 阿卡西百科">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${esc(imageUrl)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${jsonLd}</script>
<style>${CSS}</style>
</head>
<body>
<div id="root">
<main>
<header class="site"><a href="${SITE}/">阿卡西百科</a></header>
<h1>${esc(a.title)}</h1>
${a.aliases?.length ? `<p class="aliases">別名：${a.aliases.map(esc).join('、')}</p>` : ''}
${infobox}
${markdownToHtml(a.markdown)}
${refs}
<footer>${cats.length ? `分類：${cats.map((c) => esc(c.split('/').join(' › '))).join('、')}<br>` : ''}阿卡西百科 – 基於事實與客觀底線的自由民主百科全書</footer>
</main>
</div>
${appTags}
</body>
</html>
`;
}

for (const a of articles) {
  const dir = join(DIST, 'article', a.id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), articlePage(a));
}

const urls = [
  { loc: `${SITE}/`, lastmod: articles.map((a) => a.date).sort().at(-1) },
  ...articles.map((a) => ({ loc: `${SITE}/article/${a.id}/`, lastmod: a.date })),
  ...Object.values(CATEGORY_SLUGS).map((slug) => ({ loc: `${SITE}/categories/${slug}/`, lastmod: undefined })),
];
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`
);

console.log(`SEO 靜態頁：${articles.length} 篇條目 + sitemap.xml（${urls.length} 個網址）`);
