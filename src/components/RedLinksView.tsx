import React, { useMemo, useState } from 'react';
import { ArrowLeft, Link2Off, Search, X } from 'lucide-react';
import { redLinks } from '../data/redLinks.generated';

interface RedLinksViewProps {
  onSelectArticle: (articleId: string) => void;
  onNavigateHome: () => void;
  onNavigateGuide: () => void;
}

type SortMode = 'count' | 'title';

/**
 * 紅鏈頁面：彙整內文連到尚不存在條目的目標。
 * 紅鏈本身保留在內文中（測試版先標出缺口），這裡依被連次數排優先序，
 * 方便決定先補哪一篇。
 */
export function RedLinksView({
  onSelectArticle,
  onNavigateHome,
  onNavigateGuide,
}: RedLinksViewProps) {
  const [query, setQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('count');
  const [expanded, setExpanded] = useState<string | null>(null);

  const totalRefs = useMemo(() => redLinks.reduce((n, r) => n + r.count, 0), []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = !q
      ? redLinks
      : redLinks.filter(
          (r) => r.title.toLowerCase().includes(q) || r.slug.includes(q)
        );
    if (sortMode === 'title') {
      return [...filtered].sort((a, b) =>
        a.title.localeCompare(b.title, 'zh-Hant-TW-u-co-stroke')
      );
    }
    return filtered;
  }, [query, sortMode]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <header className="space-y-3">
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1 text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>首頁</span>
        </button>
        <div className="border-b border-neutral-200 dark:border-neutral-800 pb-5 space-y-2">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight flex items-center gap-2.5">
            <Link2Off className="w-6 h-6 text-red-500 shrink-0" />
            <span>紅鏈（待建立條目）</span>
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            內文中有 <strong className="text-red-600 dark:text-red-400">{redLinks.length}</strong>{' '}
            個連結指向尚不存在的條目，共出現 {totalRefs} 處。紅鏈先保留在內文裡標出缺口，
            這裡依被連次數排序，被連越多代表越常被提到、越值得先補。
            想新增條目可看
            <button
              onClick={onNavigateGuide}
              className="text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer mx-0.5"
            >
              如何增加條目
            </button>
            。
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋待建立條目…"
              aria-label="搜尋待建立條目"
              className="w-full pl-8 pr-8 py-2 text-sm bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                aria-label="清除搜尋"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <div className="inline-flex rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden text-xs">
            {(
              [
                ['count', '依被連次數'],
                ['title', '依筆劃'],
              ] as [SortMode, string][]
            ).map(([mode, label]) => (
              <button
                key={mode}
                onClick={() => setSortMode(mode)}
                aria-pressed={sortMode === mode}
                className={`px-3 py-2 cursor-pointer transition-colors ${
                  sortMode === mode
                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-medium'
                    : 'bg-white dark:bg-[#14181d] text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
            顯示 {visible.length} 個
          </span>
        </div>
      </header>

      {visible.length === 0 ? (
        <p className="py-10 text-center text-sm text-neutral-500 dark:text-neutral-400">
          找不到符合「{query}」的待建立條目。
        </p>
      ) : (
        <ol className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl divide-y divide-neutral-100 dark:divide-neutral-800 overflow-hidden">
          {visible.map((link, idx) => {
            const isOpen = expanded === link.slug;
            return (
              <li key={link.slug} className="px-4 sm:px-5 py-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs tabular-nums text-neutral-400 w-8 shrink-0 text-right">
                    {idx + 1}
                  </span>
                  <span className="font-serif font-medium text-red-600 dark:text-red-400">
                    {link.title}
                  </span>
                  <span className="font-mono text-[11px] text-neutral-400 truncate">
                    {link.slug}
                  </span>
                  <span className="ml-auto shrink-0 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                    被連 {link.count} 次
                  </span>
                  <button
                    onClick={() => setExpanded(isOpen ? null : link.slug)}
                    aria-expanded={isOpen}
                    className="shrink-0 text-xs text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                  >
                    {isOpen ? '收起' : '出處'}
                  </button>
                </div>
                {isOpen && (
                  <div className="mt-2 ml-11 flex flex-wrap items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                    <span>出現在：</span>
                    {link.linkedFrom.map((from) => (
                      <button
                        key={from.id}
                        onClick={() => onSelectArticle(from.id)}
                        className="rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/60 px-2.5 py-1 text-neutral-700 dark:text-neutral-200 hover:text-[#0645ad] dark:hover:text-[#6b9eff] hover:border-[#0645ad] dark:hover:border-[#6b9eff] transition-colors cursor-pointer"
                      >
                        {from.title}
                      </button>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
