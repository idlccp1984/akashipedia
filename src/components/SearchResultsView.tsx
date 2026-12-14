import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  X,
  ArrowUpDown,
  ArrowRight,
  ChevronRight,
  Home,
} from 'lucide-react';
import { articles } from '../data/articles';
import { searchArticles, SearchMatchLocation } from '../utils/search';

interface SearchResultsViewProps {
  initialQuery?: string;
  onSelectArticle: (articleId: string) => void;
  onNavigateHome: () => void;
}

const MATCH_LABELS: Record<SearchMatchLocation, string> = {
  title: '標題命中',
  excerpt: '摘要命中',
  content: '內文命中',
  category: '分類命中',
  source: '來源命中',
};

export function SearchResultsView({
  initialQuery = '',
  onSelectArticle,
  onNavigateHome,
}: SearchResultsViewProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [sortBy, setSortBy] = useState<'relevance' | 'newest' | 'oldest'>('relevance');

  useEffect(() => {
    if (initialQuery !== undefined) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  const allMatched = useMemo(() => {
    const q = query.trim();
    if (!q) {
      return articles.map((a) => ({
        article: a,
        score: 1,
        matchIn: 'title' as SearchMatchLocation,
        snippet: a.excerpt,
      }));
    }
    return searchArticles(articles, q);
  }, [query]);

  const searchResults = useMemo(() => {
    let filtered = [...allMatched];
    if (selectedCategory !== '全部') {
      filtered = filtered.filter((item) => item.article.category === selectedCategory);
    }

    if (sortBy === 'relevance' && query.trim()) {
      filtered.sort((a, b) => b.score - a.score);
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => b.article.date.localeCompare(a.article.date));
    } else if (sortBy === 'oldest') {
      filtered.sort((a, b) => a.article.date.localeCompare(b.article.date));
    }

    return filtered;
  }, [allMatched, selectedCategory, sortBy, query]);

  const categoryStats = useMemo(() => {
    const counts: Record<string, number> = { 全部: allMatched.length };
    for (const item of allMatched) {
      const cat = item.article.category;
      counts[cat] = (counts[cat] || 0) + 1;
    }

    return Object.entries(counts)
      .sort(([a], [b]) => {
        if (a === '全部') return -1;
        if (b === '全部') return 1;
        return counts[b] - counts[a];
      })
      .map(([name, count]) => ({ name, count }));
  }, [allMatched]);

  const highlightMatch = (text: string, highlight: string) => {
    const terms = highlight
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .sort((a, b) => b.length - a.length);
    if (terms.length === 0) return text;

    const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      i % 2 === 1 ? (
        <mark
          key={i}
          className="bg-amber-200 dark:bg-amber-900/70 text-neutral-900 dark:text-amber-100 font-semibold px-0.5 rounded-xs"
        >
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Top Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
        <button
          onClick={onNavigateHome}
          className="hover:text-blue-700 dark:hover:text-blue-400 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Home className="w-3.5 h-3.5" />
          <span>首頁</span>
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
        <span className="text-neutral-900 dark:text-neutral-100 font-medium">全文條目檢索</span>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-[#14181f] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-4 sm:p-5">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋條目標題、摘要或內文關鍵字（支援空白分隔多詞）..."
            className="w-full pl-11 pr-20 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl bg-neutral-50 dark:bg-neutral-800/90 border border-neutral-200 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white dark:focus:bg-neutral-800 transition-colors"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 p-1.5 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 rounded-md cursor-pointer"
              title="清空關鍵字"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {categoryStats.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                selectedCategory === cat.name
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 border-neutral-900 dark:border-neutral-100 font-semibold'
                  : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700/60 border-neutral-200 dark:border-neutral-700'
              }`}
            >
              <span>{cat.name}</span>
              <span className="ml-1 text-[11px] font-mono tabular-nums opacity-80">({cat.count})</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs shrink-0">
          <span className="text-neutral-500 dark:text-neutral-400 font-mono tabular-nums">
            共 <strong className="text-neutral-900 dark:text-neutral-100">{searchResults.length}</strong> 篇結果
          </span>

          <div className="flex items-center gap-1.5 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-2 py-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'relevance' | 'newest' | 'oldest')}
              className="bg-transparent text-neutral-800 dark:text-neutral-200 text-xs focus:outline-none cursor-pointer"
            >
              <option value="relevance">相關度排序</option>
              <option value="newest">最新日期</option>
              <option value="oldest">較早日期</option>
            </select>
          </div>
        </div>
      </div>

      {/* Search Results List */}
      <div className="space-y-3">
        {searchResults.length > 0 ? (
          searchResults.map(({ article, matchIn, snippet }) => (
            <button
              key={article.id}
              onClick={() => onSelectArticle(article.id)}
              className="w-full text-left bg-white dark:bg-[#14181f] border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 sm:p-5 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors cursor-pointer group block"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-lg shrink-0">{article.icon}</span>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-900 dark:text-neutral-50 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors truncate">
                    {highlightMatch(article.title, query)}
                  </h3>
                  {article.isMainBiography && (
                    <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400 whitespace-nowrap shrink-0">
                      · 主條目
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 font-mono tabular-nums whitespace-nowrap shrink-0">
                  {query.trim() && (
                    <span className="font-sans text-[11px] text-blue-700 dark:text-blue-400 font-medium">
                      {MATCH_LABELS[matchIn]}
                    </span>
                  )}
                  <span>{article.category} · {article.date}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed line-clamp-2">
                {highlightMatch(snippet, query)}
              </p>

              <div className="mt-3 pt-2.5 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-end text-xs">
                <span className="text-blue-700 dark:text-blue-400 group-hover:underline font-medium inline-flex items-center gap-1">
                  <span>閱讀全文</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </button>
          ))
        ) : (
          <div className="text-center py-14 bg-white dark:bg-[#14181f] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 space-y-4">
            <h3 className="text-lg font-serif font-bold text-neutral-800 dark:text-neutral-200">
              {articles.length === 0 ? '目前阿卡西百科尚未收錄條目' : `查無符合「${query}」的條目或內文`}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
              {articles.length === 0
                ? '待新條目建檔完成後即可在此進行全文檢索。'
                : '建議縮短搜尋關鍵字，或重設條件瀏覽全站收錄條目。'}
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-2">
              {articles.length > 0 && (
                <button
                  onClick={() => setQuery('')}
                  className="px-4 py-2 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  瀏覽全部 {articles.length} 篇條目
                </button>
              )}
              <button
                onClick={onNavigateHome}
                className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 rounded-lg text-xs font-semibold cursor-pointer"
              >
                返回百科首頁
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
