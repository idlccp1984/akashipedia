import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  Search,
  FolderTree,
  ChevronRight,
  Folder,
  FileText,
  X,
} from 'lucide-react';
import { articleMeta as articles } from '../data/articleMeta.generated';
import {
  ROOT_CATEGORY_NAME,
  getExistingCategoriesCount,
  getCategoryNode,
  getTopLevelCategories,
  getCategoryBreadcrumbs,
  getArticlesInCategory,
} from '../data/categories';
import { ArticleMeta } from '../types';

interface CategoriesViewProps {
  initialCategory?: string;
  onSelectArticle: (articleId: string) => void;
  onSelectCategory: (category: string) => void;
  onNavigateHome: () => void;
}

interface ArticleGroup {
  key: string;
  items: ArticleMeta[];
}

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
  const normalizeCat = (cat?: string) => {
    if (!cat || cat === '全部' || cat === 'all') return ROOT_CATEGORY_NAME;
    return cat;
  };

  const [selectedCategory, setSelectedCategory] = useState<string>(
    normalizeCat(initialCategory)
  );
  const [filterQuery, setFilterQuery] = useState('');
  const [includeSubcategories, setIncludeSubcategories] = useState<boolean>(true);

  useEffect(() => {
    setSelectedCategory(normalizeCat(initialCategory));
  }, [initialCategory]);

  const totalExistingCategories = useMemo(() => getExistingCategoriesCount(), []);

  const currentNode = useMemo(
    () => getCategoryNode(selectedCategory),
    [selectedCategory]
  );

  const breadcrumbs = useMemo(() => {
    const trail = getCategoryBreadcrumbs(selectedCategory);
    if (trail.length > 0) return trail;
    return [
      {
        id: 'root',
        name: ROOT_CATEGORY_NAME,
        description: '',
        parentId: null,
        subcategories: [],
      },
      {
        id: 'missing',
        name: selectedCategory,
        description: '',
        parentId: ROOT_CATEGORY_NAME,
        subcategories: [],
      },
    ];
  }, [selectedCategory]);

  const topLevelCategories = useMemo(() => getTopLevelCategories(), []);

  const childCategories = useMemo(() => {
    if (!currentNode) return [];
    return currentNode.subcategories
      .map((name) => getCategoryNode(name))
      .filter((n): n is NonNullable<typeof n> => Boolean(n));
  }, [currentNode]);

  const categoryArticles = useMemo(() => {
    const list = getArticlesInCategory(
      selectedCategory,
      articles,
      includeSubcategories
    );
    const q = filterQuery.trim().toLowerCase();
    const filtered = !q
      ? list
      : list.filter(
          (art) =>
            art.title.toLowerCase().includes(q) ||
            art.category.toLowerCase().includes(q)
        );

    return [...filtered].sort((a, b) =>
      a.title.localeCompare(b.title, 'zh-Hant-TW-u-co-stroke')
    );
  }, [selectedCategory, filterQuery, includeSubcategories]);

  const groupedArticles = useMemo<ArticleGroup[]>(() => {
    const groups = new Map<string, ArticleMeta[]>();
    for (const art of categoryArticles) {
      const key = getGroupKey(art.title);
      const bucket = groups.get(key);
      if (bucket) {
        bucket.push(art);
      } else {
        groups.set(key, [art]);
      }
    }
    return Array.from(groups.entries()).map(([key, items]) => ({ key, items }));
  }, [categoryArticles]);

  const handleCategoryClick = (catName: string) => {
    setSelectedCategory(catName);
    setFilterQuery('');
    onSelectCategory(catName);
  };

  const isRoot = selectedCategory === ROOT_CATEGORY_NAME;
  const categoryExists = isRoot || Boolean(currentNode);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-7">
      {/* Header & Wikipedia-style Breadcrumbs */}
      <header className="border-b border-neutral-200 dark:border-neutral-800 pb-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <nav aria-label="分類階層路徑" className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>首頁</span>
            </button>
            {breadcrumbs.map((node, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={node.name}>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  {isLast ? (
                    <span className="font-medium text-neutral-900 dark:text-neutral-100">
                      分類：{node.name}
                    </span>
                  ) : (
                    <button
                      onClick={() => handleCategoryClick(node.name)}
                      className="text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                    >
                      {node.name}
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
            共 {totalExistingCategories} 個現存分類
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight flex items-center gap-2.5">
              <FolderTree className="w-6 h-6 text-neutral-400 shrink-0" />
              <span>分類:{selectedCategory}</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl">
              {currentNode?.description ||
                '此分類目前尚未建立或尚無任何現存條目歸屬。'}
            </p>
          </div>

          <div className="text-xs text-neutral-500 dark:text-neutral-400 font-mono tabular-nums whitespace-nowrap shrink-0">
            收錄 {categoryArticles.length} 篇頁面
          </div>
        </div>

        {!isRoot && currentNode?.parentId && (
          <div className="pt-0.5 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span>上層分類：</span>
            <button
              onClick={() => handleCategoryClick(currentNode.parentId!)}
              className="text-[#0645ad] dark:text-[#6b9eff] hover:underline font-medium cursor-pointer"
            >
              分類：{currentNode.parentId}
            </button>
          </div>
        )}
      </header>

      {/* Root View: Wikipedia-style Multi-Column Category Tree */}
      {isRoot && (
        <section
          aria-labelledby="wiki-root-categories-heading"
          className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <h2
              id="wiki-root-categories-heading"
              className="text-base sm:text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100"
            >
              全站分類階層目錄
            </h2>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              僅收錄目前已有條目歸屬的分類節點
            </span>
          </div>

          {topLevelCategories.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <FolderTree className="w-9 h-9 mx-auto text-neutral-300 dark:text-neutral-600" />
              <div className="text-sm font-serif font-bold text-neutral-800 dark:text-neutral-200">
                目前尚無任何現存分類
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
                待建立新條目並標註分類後，系統將自動建構維基式多欄分類索引。
              </p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-x-8 space-y-6">
              {topLevelCategories.map((cat) => {
                const totalInBranch = getArticlesInCategory(cat.name, articles, true).length;
                return (
                  <div key={cat.id} className="break-inside-avoid space-y-2">
                    <div className="flex items-baseline justify-between gap-2 pb-1 border-b border-neutral-200 dark:border-neutral-800">
                      <button
                        onClick={() => handleCategoryClick(cat.name)}
                        className="font-serif font-bold text-sm sm:text-base text-[#0645ad] dark:text-[#6b9eff] hover:underline text-left cursor-pointer"
                      >
                        {cat.name}
                      </button>
                      <span className="text-[11px] font-mono tabular-nums text-neutral-500 dark:text-neutral-400 shrink-0">
                        （{totalInBranch}）
                      </span>
                    </div>

                    {cat.subcategories.length > 0 ? (
                      <ul className="space-y-1 pl-3 text-xs sm:text-[13px] list-disc marker:text-neutral-300 dark:marker:text-neutral-700">
                        {cat.subcategories.map((subName) => {
                          const subCount = getArticlesInCategory(subName, articles, true).length;
                          return (
                            <li key={subName} className="leading-snug">
                              <button
                                onClick={() => handleCategoryClick(subName)}
                                className="text-[#0645ad] dark:text-[#6b9eff] hover:underline text-left cursor-pointer"
                              >
                                {subName}
                              </button>
                              <span className="ml-1 text-[11px] font-mono tabular-nums text-neutral-400">
                                （{subCount}）
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="text-xs text-neutral-400 pl-1">無子分類</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Subcategories Section (Wikipedia Multi-Column Subcategories List) */}
      {!isRoot && childCategories.length > 0 && (
        <section
          aria-labelledby="subcategories-heading"
          className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-3"
        >
          <div className="border-b border-neutral-200 dark:border-neutral-800 pb-2.5 space-y-0.5">
            <h2
              id="subcategories-heading"
              className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100"
            >
              子分類
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
              此分類有以下 {childCategories.length} 個子分類，共 {childCategories.length} 個子分類。
            </p>
          </div>

          <ul className="columns-1 sm:columns-2 lg:columns-3 gap-x-8 space-y-1.5 text-xs sm:text-sm">
            {childCategories.map((sub) => {
              const subCount = getArticlesInCategory(sub.name, articles, true).length;
              const childSubCount = sub.subcategories.length;
              return (
                <li key={sub.id} className="break-inside-avoid flex items-baseline gap-1.5 py-0.5">
                  <Folder className="w-3.5 h-3.5 text-neutral-400 shrink-0 self-center" />
                  <button
                    onClick={() => handleCategoryClick(sub.name)}
                    className="text-[#0645ad] dark:text-[#6b9eff] hover:underline text-left cursor-pointer"
                  >
                    {sub.name}
                  </button>
                  <span className="text-[11px] font-mono tabular-nums text-neutral-400 shrink-0">
                    {childSubCount > 0
                      ? `（${childSubCount} 個子分類，${subCount} 個頁面）`
                      : `（${subCount} 個頁面）`}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Pages in Category Section (Wikipedia Multi-Column Directory) */}
      {(articles.length > 0 || !isRoot) && (
        <section
          aria-labelledby="pages-in-category-heading"
          className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6 space-y-4"
        >
          <div className="border-b border-neutral-200 dark:border-neutral-800 pb-3 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <h2
                  id="pages-in-category-heading"
                  className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100"
                >
                  分類「{selectedCategory}」中的頁面
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums">
                  此分類共收錄以下 {categoryArticles.length} 個頁面（依筆劃與字首排列）。
                </p>
              </div>

              {!isRoot && categoryExists && (
                <label className="inline-flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300 cursor-pointer select-none whitespace-nowrap shrink-0">
                  <input
                    type="checkbox"
                    checked={includeSubcategories}
                    onChange={(e) => setIncludeSubcategories(e.target.checked)}
                    className="rounded border-neutral-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>包含子分類收錄條目</span>
                </label>
              )}
            </div>

            {articles.length > 0 && (
              <div className="relative max-w-sm">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                <input
                  type="text"
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  placeholder={`篩選「${selectedCategory}」中的條目標題...`}
                  className="w-full pl-8 pr-8 py-1.5 text-xs bg-neutral-50 dark:bg-[#101418] border border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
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
            )}
          </div>

          {groupedArticles.length === 0 ? (
            <div className="py-10 text-center space-y-2.5">
              <FileText className="w-8 h-8 mx-auto text-neutral-300 dark:text-neutral-600" />
              <p className="text-sm text-neutral-600 dark:text-neutral-300 font-medium">
                {!categoryExists
                  ? `分類「${selectedCategory}」目前不存在（0 個頁面）。`
                  : '目前分類中尚無符合篩選條件的條目。'}
              </p>
              <div className="pt-1">
                <button
                  onClick={() => handleCategoryClick(ROOT_CATEGORY_NAME)}
                  className="px-4 py-1.5 text-xs font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                >
                  返回「總分類」總覽
                </button>
              </div>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-x-8 space-y-5">
              {groupedArticles.map((group) => (
                <div key={group.key} className="break-inside-avoid space-y-1.5">
                  <h3 className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-1">
                    {group.key}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 marker:text-neutral-300 dark:marker:text-neutral-700">
                    {group.items.map((art) => (
                      <li key={art.id} className="text-xs sm:text-sm leading-snug">
                        <button
                          onClick={() => onSelectArticle(art.id)}
                          className="text-[#0645ad] dark:text-[#6b9eff] hover:underline text-left cursor-pointer"
                        >
                          {art.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
