import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, Search, FolderTree, X } from 'lucide-react';
import { articleMeta as articles } from '../data/articleMeta.generated';
import {
  ROOT_CATEGORY_NAME,
  getExistingCategoriesCount,
  getCategoryNode,
  getTopLevelCategories,
  getChildCategories,
  getCategoryArticleCount,
  getArticlesInCategory,
  getParentCategories,
} from '../data/categories';
import { ArticleMeta, CategoryNode } from '../types';

interface CategoriesViewProps {
  initialCategory?: string;
  onSelectArticle: (articleId: string) => void;
  onSelectCategory: (category: string) => void;
  onNavigateHome: () => void;
}

const DERIVED_TOPS = new Set(['出生年份', '逝世年份', '建立年份', '出生地']);

function getGroupKey(title: string): string {
  const first = title.trim().charAt(0);
  if (!first) return '#';
  if (/^[a-zA-Z]$/.test(first)) return first.toUpperCase();
  if (/^[0-9]$/.test(first)) return '0–9';
  return first;
}

export function CategoriesView({
  initialCategory = ROOT_CATEGORY_NAME,
  onSelectArticle,
  onSelectCategory,
  onNavigateHome,
}: CategoriesViewProps) {
  const [selectedPath, setSelectedPath] = useState<string>(
    getCategoryNode(initialCategory || ROOT_CATEGORY_NAME)?.path || ROOT_CATEGORY_NAME
  );
  const [filterQuery, setFilterQuery] = useState('');
  const [includeSubcategories, setIncludeSubcategories] = useState<boolean>(true);
  const [showAllTop, setShowAllTop] = useState(false);

  useEffect(() => {
    setSelectedPath(
      getCategoryNode(initialCategory || ROOT_CATEGORY_NAME)?.path || ROOT_CATEGORY_NAME
    );
    setFilterQuery('');
  }, [initialCategory]);

  const isRoot = selectedPath === ROOT_CATEGORY_NAME;
  const currentNode = getCategoryNode(selectedPath);
  const topLevelCategories = useMemo(() => getTopLevelCategories(), []);
  const childCategories = useMemo(
    () => (isRoot ? [] : getChildCategories(selectedPath)),
    [isRoot, selectedPath]
  );
  const parentCategories = useMemo(
    () => (isRoot ? [] : getParentCategories(selectedPath)),
    [isRoot, selectedPath]
  );

  const handleCategoryClick = (path: string) => {
    setSelectedPath(path);
    setFilterQuery('');
    onSelectCategory(path);
  };

  const categoryArticles = useMemo(() => {
    if (isRoot) return [];
    const list = getArticlesInCategory(selectedPath, articles, includeSubcategories);
    const q = filterQuery.trim().toLowerCase();
    const filtered = !q
      ? list
      : list.filter(
          (art) =>
            art.title.toLowerCase().includes(q) || art.excerpt.toLowerCase().includes(q)
        );
    return [...filtered].sort((a, b) =>
      a.title.localeCompare(b.title, 'zh-Hant-TW-u-co-stroke')
    );
  }, [isRoot, selectedPath, filterQuery, includeSubcategories]);

  const groupedArticles = useMemo(() => {
    const groups = new Map<string, ArticleMeta[]>();
    for (const art of categoryArticles) {
      const key = getGroupKey(art.title);
      const bucket = groups.get(key);
      if (bucket) bucket.push(art);
      else groups.set(key, [art]);
    }
    return Array.from(groups.entries()).map(([key, items]) => ({ key, items }));
  }, [categoryArticles]);

  const visibleTopCategories = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return topLevelCategories;
    return topLevelCategories.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        getChildCategories(cat.path).some((sub) => sub.name.toLowerCase().includes(q))
    );
  }, [topLevelCategories, filterQuery]);

  const subChip = (sub: CategoryNode) => (
    <button
      key={sub.path}
      onClick={() => handleCategoryClick(sub.path)}
      className="inline-flex items-center gap-1 rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/60 hover:border-[#0645ad] dark:hover:border-[#6b9eff] px-2.5 py-1 text-xs text-neutral-700 dark:text-neutral-200 hover:text-[#0645ad] dark:hover:text-[#6b9eff] transition-colors cursor-pointer"
    >
      <span>{sub.name}</span>
      <span className="font-mono text-[10px] tabular-nums text-neutral-400">
        {getCategoryArticleCount(sub.path)}
      </span>
    </button>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <header className="space-y-3">

        {isRoot && (
          <div>
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#14181d] px-3 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:text-[#0645ad] dark:hover:text-[#6b9eff] hover:border-[#0645ad] dark:hover:border-[#6b9eff] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>首頁</span>
            </button>
          </div>
        )}
        {!isRoot && currentNode?.parentId && (
          <div>
            <button
              onClick={() => handleCategoryClick(currentNode.parentId!)}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#14181d] px-3 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:text-[#0645ad] dark:hover:text-[#6b9eff] hover:border-[#0645ad] dark:hover:border-[#6b9eff] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>
                主上層分類：
                {currentNode.parentId.split('/').at(-1)}
              </span>
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 pb-5">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight flex items-center gap-2.5">
              <FolderTree className="w-6 h-6 text-neutral-400 shrink-0" />
              <span>{isRoot ? '分類：總分類' : `分類：${currentNode?.name || selectedPath}`}</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {isRoot
                ? `共 ${topLevelCategories.length} 個母分類、${getExistingCategoriesCount()} 個分類節點，收錄 ${articles.length} 篇條目。一個子分類可以同時掛在多個母分類下，篇數加總會超過條目總數。`
                : `共收錄 ${getCategoryArticleCount(selectedPath)} 篇條目${childCategories.length ? `，有 ${childCategories.length} 個子分類` : ''}。`}
            </p>
            {!isRoot && currentNode?.parentId && (
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                主上層分類：
                <button
                  onClick={() => handleCategoryClick(currentNode.parentId!)}
                  className="font-semibold text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                >
                  {currentNode.parentId.split('/').at(-1)}
                </button>
                {parentCategories.filter((parent) => parent.path !== currentNode.parentId).length > 0 && (
                  <>
                    <span className="mx-1.5 text-neutral-300 dark:text-neutral-600">|</span>
                    其他上層分類：
                    {parentCategories
                      .filter((parent) => parent.path !== currentNode.parentId)
                      .map((parent, i) => (
                        <span key={parent.path}>
                          {i > 0 && '、'}
                          <button
                            onClick={() => handleCategoryClick(parent.path)}
                            className="text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                          >
                            {parent.name}
                          </button>
                        </span>
                      ))}
                  </>
                )}
              </p>
            )}
          </div>

          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={isRoot ? '搜尋分類名稱…' : '篩選此分類中的條目…'}
              aria-label={isRoot ? '搜尋分類名稱' : '篩選此分類中的條目'}
              className="w-full pl-8 pr-8 py-2 text-sm bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {filterQuery && (
              <button
                onClick={() => setFilterQuery('')}
                aria-label="清除篩選"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {isRoot ? (
        <section aria-label="母分類列表" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(showAllTop || filterQuery.trim() ? visibleTopCategories : visibleTopCategories.slice(0, 24)).map((cat) => {
            const subs = getChildCategories(cat.path);
            const q = filterQuery.trim().toLowerCase();
            const shownSubs = q
              ? subs.filter((sub) => sub.name.toLowerCase().includes(q))
              : subs.slice(0, 12);
            return (
              <article
                key={cat.path}
                className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 space-y-3 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <button
                    onClick={() => handleCategoryClick(cat.path)}
                    className="font-serif font-bold text-lg text-neutral-900 dark:text-neutral-50 hover:text-[#0645ad] dark:hover:text-[#6b9eff] text-left cursor-pointer"
                  >
                    {cat.name}
                    {DERIVED_TOPS.has(cat.name) && (
                      <span className="ml-2 align-middle rounded-full bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 font-sans text-[10px] font-medium text-neutral-500 dark:text-neutral-400">
                        自動衍生
                      </span>
                    )}
                  </button>
                  <span className="font-mono text-xs tabular-nums text-neutral-500 dark:text-neutral-400 shrink-0">
                    {getCategoryArticleCount(cat.path)} 篇
                  </span>
                </div>
                {shownSubs.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">{shownSubs.map(subChip)}</div>
                ) : (
                  <p className="text-xs text-neutral-400">無子分類</p>
                )}
                {!q && subs.length > shownSubs.length && (
                  <button
                    onClick={() => handleCategoryClick(cat.path)}
                    className="text-xs text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                  >
                    還有 {subs.length - shownSubs.length} 個子分類 →
                  </button>
                )}
              </article>
            );
          })}
          {!filterQuery.trim() && visibleTopCategories.length > 24 && (
            <div className="col-span-full text-center">
              <button
                onClick={() => setShowAllTop((v) => !v)}
                className="px-4 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                {showAllTop
                  ? '收起，只顯示篇數最多的 24 個母分類'
                  : `顯示全部 ${visibleTopCategories.length} 個母分類`}
              </button>
            </div>
          )}
          {visibleTopCategories.length === 0 && (
            <p className="col-span-full py-10 text-center text-sm text-neutral-500 dark:text-neutral-400">
              找不到符合「{filterQuery}」的分類。
            </p>
          )}
        </section>
      ) : (
        <>
          {childCategories.length > 0 && (
            <section
              aria-labelledby="subcategories-heading"
              className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 space-y-3"
            >
              <h2
                id="subcategories-heading"
                className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100"
              >
                子分類
                <span className="ml-2 font-sans text-xs font-normal text-neutral-500 dark:text-neutral-400">
                  此分類有以下 {childCategories.length} 個子分類，共 {childCategories.length} 個子分類
                </span>
              </h2>
              <div className="flex flex-wrap gap-1.5">{childCategories.map(subChip)}</div>
            </section>
          )}

          <section
            aria-labelledby="pages-in-category-heading"
            className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-3">
              <h2
                id="pages-in-category-heading"
                className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100"
              >
                分類「{currentNode?.name || selectedPath}」中的頁面
                <span className="ml-2 font-sans text-xs font-normal text-neutral-500 dark:text-neutral-400 tabular-nums">
                  此分類共收錄以下 {categoryArticles.length} 個頁面（依筆劃排列）
                </span>
              </h2>
              {childCategories.length > 0 && (
                <label className="inline-flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300 cursor-pointer select-none whitespace-nowrap shrink-0">
                  <input
                    type="checkbox"
                    checked={includeSubcategories}
                    onChange={(e) => setIncludeSubcategories(e.target.checked)}
                    className="rounded border-neutral-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>包含子分類條目</span>
                </label>
              )}
            </div>

            {groupedArticles.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                  {filterQuery
                    ? `此分類中沒有符合「${filterQuery}」的條目。`
                    : '此分類目前沒有直接收錄的條目。'}
                </p>
                <button
                  onClick={() => handleCategoryClick(ROOT_CATEGORY_NAME)}
                  className="px-4 py-1.5 text-xs font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                >
                  返回分類索引
                </button>
              </div>
            ) : (
              <div className="columns-1 sm:columns-2 lg:columns-3 gap-x-8 space-y-5">
                {groupedArticles.map((group) => (
                  <div key={group.key} className="break-inside-avoid space-y-1.5">
                    <h3 className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-1">
                      {group.key}
                    </h3>
                    <ul className="space-y-1">
                      {group.items.map((art) => (
                        <li key={art.id} className="text-sm leading-snug">
                          <button
                            onClick={() => onSelectArticle(art.id)}
                            className="text-[#0645ad] dark:text-[#6b9eff] hover:underline text-left cursor-pointer"
                          >
                            {art.title}
                          </button>
                          {art.isDraft && (
                            <span className="ml-1.5 text-[10px] text-amber-700 dark:text-amber-400">
                              草稿
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>

          {parentCategories.length > 0 && (
            <nav
              aria-label="本分類所屬分類"
              className="border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#14181d] px-4 py-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400"
            >
              <span className="font-medium text-neutral-800 dark:text-neutral-200">
                本分類屬於 {parentCategories.length} 個分類：
              </span>
              {parentCategories.map((parent, i) => (
                <span key={parent.path}>
                  {i > 0 && <span className="mx-1 text-neutral-300 dark:text-neutral-600">|</span>}
                  <button
                    onClick={() => handleCategoryClick(parent.path)}
                    className="text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                  >
                    {parent.name}
                  </button>
                </span>
              ))}
            </nav>
          )}
        </>
      )}
    </div>
  );
}
