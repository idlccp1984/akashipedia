import { useEffect, useMemo, useState } from 'react';
import { articleMeta } from '../data/articleMeta.generated';
import { searchArticles, ArticleFullText, SearchMatchResult } from './search';

let fullTextPromise: Promise<Record<string, ArticleFullText>> | null = null;
let fullTextCache: Record<string, ArticleFullText> | undefined;

/** 全文搜尋索引只在第一次搜尋時下載一次，之後共用快取。 */
function loadFullText(): Promise<Record<string, ArticleFullText>> {
  if (!fullTextPromise) {
    fullTextPromise = fetch(`${import.meta.env.BASE_URL}search-index.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`search-index ${res.status}`);
        return res.json() as Promise<Record<string, ArticleFullText>>;
      })
      .then((data) => {
        fullTextCache = data;
        return data;
      })
      .catch(() => {
        // 下載失敗就維持標題／摘要搜尋，下次搜尋再重試
        fullTextPromise = null;
        return {};
      });
  }
  return fullTextPromise;
}

/**
 * 先用輕量索引即時回標題／摘要／分類命中，
 * 全文索引下載完成後自動補上內文與來源命中。
 */
export function useArticleSearch(query: string): SearchMatchResult[] {
  const [fullText, setFullText] = useState<Record<string, ArticleFullText> | undefined>(
    fullTextCache
  );

  useEffect(() => {
    if (!query.trim() || fullText) return;
    let cancelled = false;
    loadFullText().then((data) => {
      if (!cancelled && Object.keys(data).length > 0) setFullText(data);
    });
    return () => {
      cancelled = true;
    };
  }, [query, fullText]);

  return useMemo(() => searchArticles(articleMeta, query, fullText), [query, fullText]);
}
