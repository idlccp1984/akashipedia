import { ArticleMeta } from '../types';

export type SearchMatchLocation = 'title' | 'alias' | 'excerpt' | 'content' | 'category' | 'source';

export interface SearchMatchResult {
  article: ArticleMeta;
  score: number;
  matchIn: SearchMatchLocation;
  snippet: string;
}

/**
 * Strip wiki/markdown formatting into readable plain text for accurate full-text matching and snippets.
 */
export function stripMarkdownForSearch(markdown: string): string {
  return markdown
    .replace(/\[\^?\d+\]/g, '')
    .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/::video\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/@\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_`~>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildContextualSnippet(
  plainBody: string,
  terms: string[],
  fullQuery: string,
  fallbackExcerpt: string
): string {
  const lowerBody = plainBody.toLowerCase();

  let matchIdx = lowerBody.indexOf(fullQuery);
  let matchedLen = fullQuery.length;

  if (matchIdx === -1) {
    for (const term of terms) {
      const idx = lowerBody.indexOf(term);
      if (idx !== -1) {
        matchIdx = idx;
        matchedLen = term.length;
        break;
      }
    }
  }

  if (matchIdx === -1) {
    return fallbackExcerpt;
  }

  const start = Math.max(0, matchIdx - 38);
  const end = Math.min(plainBody.length, matchIdx + matchedLen + 88);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < plainBody.length ? '…' : '';
  return `${prefix}${plainBody.slice(start, end).trim()}${suffix}`;
}

export interface ArticleFullText {
  body: string;
  sourceTitles: string;
}

/**
 * 以輕量索引搜尋；fullText（全文搜尋索引）載入後傳入，
 * 才會連內文與來源標題一起比對，載入前先回標題／摘要／分類命中。
 */
export function searchArticles(
  articles: ArticleMeta[],
  rawQuery: string,
  fullText?: Record<string, ArticleFullText>
): SearchMatchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const terms = q.split(/\s+/).filter(Boolean);

  const results: SearchMatchResult[] = [];

  for (const article of articles) {
    const titleLower = article.title.toLowerCase();
    const excerptLower = article.excerpt.toLowerCase();
    const categoryLower = article.category.toLowerCase();
    const aliasesLower = (article.aliases || []).map((a) => a.toLowerCase());
    const plainBody = fullText?.[article.id]?.body || '';
    const bodyLower = plainBody.toLowerCase();
    const sourcesText = (fullText?.[article.id]?.sourceTitles || '').toLowerCase();

    const combined = `${titleLower}\n${aliasesLower.join('\n')}\n${excerptLower}\n${categoryLower}\n${bodyLower}\n${sourcesText}`;

    // When multiple space-separated keywords are given, require every keyword to appear across the article
    const allTermsMatch = terms.every((term) => combined.includes(term));
    if (!allTermsMatch) continue;

    let score = 0;
    let matchIn: SearchMatchLocation = 'content';

    const titleHit = titleLower.includes(q) || terms.every((t) => titleLower.includes(t));
    const aliasHit = aliasesLower.some((a) => a === q || a.includes(q));
    const excerptHit = excerptLower.includes(q) || terms.every((t) => excerptLower.includes(t));
    const categoryHit = categoryLower.includes(q);
    const bodyHit = bodyLower.includes(q) || terms.some((t) => bodyLower.includes(t));
    const sourceHit = sourcesText.includes(q) || terms.some((t) => sourcesText.includes(t));

    if (titleLower === q) score += 120;
    else if (titleLower.includes(q)) score += 65;
    if (aliasesLower.includes(q)) score += 140;
    else if (aliasHit) score += 60;

    if (excerptLower.includes(q)) score += 30;
    if (categoryHit) score += 18;
    if (bodyLower.includes(q)) score += 22;
    if (sourcesText.includes(q)) score += 10;

    for (const term of terms) {
      if (titleLower.includes(term)) score += 22;
      if (excerptLower.includes(term)) score += 10;
      if (categoryLower.includes(term)) score += 8;
      if (sourcesText.includes(term)) score += 4;
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const bodyOccurrences = (bodyLower.match(new RegExp(escaped, 'g')) || []).length;
      score += Math.min(bodyOccurrences * 3, 18);
    }

    if (titleHit) {
      matchIn = 'title';
    } else if (aliasHit) {
      matchIn = 'alias';
    } else if (excerptHit) {
      matchIn = 'excerpt';
    } else if (bodyHit) {
      matchIn = 'content';
    } else if (categoryHit) {
      matchIn = 'category';
    } else if (sourceHit) {
      matchIn = 'source';
    }

    const snippet =
      matchIn === 'content' || (!excerptHit && bodyHit)
        ? buildContextualSnippet(plainBody, terms, q, article.excerpt)
        : article.excerpt;

    results.push({
      article,
      score,
      matchIn,
      snippet,
    });
  }

  return results.sort((a, b) => b.score - a.score);
}
