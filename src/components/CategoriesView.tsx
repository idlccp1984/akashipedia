import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  Search,
  ArrowRight,
  FolderTree,
  ChevronRight,
  Folder,
  FileText,
  X,
} from 'lucide-react';
import { articles } from '../data/articles';
import {
  ROOT_CATEGORY_NAME,
  getExistingCategoriesCount,
  getCategoryNode,
  getTopLevelCategories,
  getCategoryBreadcrumbs,
  getArticlesInCategory,
} from '../data/categories';

interface CategoriesViewProps {
  initialCategory?: string;
  onSelectArticle: (articleId: string) => void;
  onSelectCategory: (category: string) => void;
  onNavigateHome: () => void;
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
  const [sortBy, setSortBy] = useState<'title' | 'newest'>('title');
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
            art.excerpt.toLowerCase().includes(q) ||
            art.category.toLowerCase().includes(q)
        );

    return [...filtered].sort((a, b) => {
      if (sortBy === 'newest') return b.date.localeCompare(a.date);
      return a.title.localeCompare(b.title, 'zh-Hant');
    });
  }, [selectedCategory, filterQuery, sortBy, includeSubcategories]);

  const handleCategoryClick = (catName: string) => {
    setSelectedCategory(catName);
    setFilterQuery('');
    onSelectCategory(catName);
  };

  const isRoot = selectedCategory === ROOT_CATEGORY_NAME;
  const categoryExists = isRoot || Boolean(currentNode);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Header & Wikipedia-style Namespace Breadcrumbs */}
      <header className="border-b border-neutral-200 dark:border-neutral-800 pb-6 space-y-3">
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
                      Category:{node.name}
                    </span>
                  ) : (
                    <button
                      onClick={() => handleCategoryClick(node.name)}
                      className="text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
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

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight flex items-center gap-2.5">
              <FolderTree className="w-6 h-6 text-neutral-400 shrink-0" />
              <span>Category:{selectedCategory}</span>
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
          <div className="pt-1 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span>上層母分類：</span>
            <button
              onClick={() => handleCategoryClick(currentNode.parentId!)}
              className="text-blue-700 dark:text-blue-400 hover:underline font-medium cursor-pointer"
            >
              Category:{currentNode.parentId}
            </button>
          </div>
        )}
      </header>

      {/* Root View: Only shows existing categories */}
      {isRoot && (
        <section aria-labelledby="wiki-root-categories-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2
              id="wiki-root-categories-heading"
              className="text-base sm:text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100"
            >
              現存分類索引
            </h2>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              參考維基百科分類階層，僅顯示目前已有條目收錄之分類
            </span>
          </div>

          {topLevelCategories.length === 0 ? (
            <div className="py-14 px-6 text-center border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#14181d] space-y-3">
              <FolderTree className="w-9 h-9 mx-auto text-neutral-300 dark:text-neutral-600" />
              <div className="text-sm sm:text-base font-serif font-bold text-neutral-800 dark:text-neutral-200">
                目前尚無任何現存分類
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
                原有分類與舊條目已全數刪除。分類索引只會動態顯示實際存在條目的分類，待建立新條目並標註分類後即會自動出現於此。
              </p>
              <div className="pt-2">
                <button
                  onClick={onNavigateHome}
                  className="px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  返回首頁
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topLevelCategories.map((cat) => {
                const totalInBranch = getArticlesInCategory(cat.name, articles, true).length;
                return (
                  <div
                    key={cat.id}
                    className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-2.5">
                        <button
                          onClick={() => handleCategoryClick(cat.name)}
                          className="font-serif font-bold text-base sm:text-lg text-blue-700 dark:text-blue-400 hover:underline text-left cursor-pointer"
                        >
                          {cat.name}
                        </button>
                        <span className="text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400 shrink-0">
                          {totalInBranch} 篇條目
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>

                    {cat.subcategories.length > 0 && (
                      <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/80 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        <span className="text-neutral-400 mr-1.5">子分類：</span>
                        {cat.subcategories.map((subName, sIdx) => (
                          <React.Fragment key={subName}>
                            {sIdx > 0 && (
                              <span
                                aria-hidden="true"
                                className="mx-1.5 text-neutral-300 dark:text-neutral-700"
                              >
                                ·
                              </span>
                            )}
                            <button
                              onClick={() => handleCategoryClick(subName)}
                              className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline cursor-pointer"
                            >
                              {subName}
                            </button>
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Subcategories Section (when viewing an existing non-root category with existing children) */}
      {!isRoot && childCategories.length > 0 && (
        <section
          aria-labelledby="subcategories-heading"
          className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-3">
            <h2
              id="subcategories-heading"
              className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100"
            >
              子分類（Subcategories）
            </h2>
            <span className="text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400">
              共 {childCategories.length} 個子分類
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {childCategories.map((sub) => {
              const subCount = getArticlesInCategory(sub.name, articles, true).length;
              return (
                <button
                  key={sub.id}
                  onClick={() => handleCategoryClick(sub.name)}
                  className="text-left p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-blue-400 dark:hover:border-blue-500 bg-neutral-50/50 dark:bg-[#101418] transition-colors group cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-medium text-sm text-blue-700 dark:text-blue-400 group-hover:underline truncate">
                      <Folder className="w-3.5 h-3.5 shrink-0 text-neutral-400" />
                      <span className="truncate">{sub.name}</span>
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-neutral-500 dark:text-neutral-400 shrink-0">
                      ({subCount})
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {sub.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Pages in Category Section */}
      {(articles.length > 0 || !isRoot) && (
        <section
          aria-labelledby="pages-in-category-heading"
          className="space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2
              id="pages-in-category-heading"
              className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100"
            >
              分類「{selectedCategory}」中的頁面
            </h2>

            {!isRoot && categoryExists && (
              <label className="inline-flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300 cursor-pointer select-none">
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                <input
                  type="text"
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  placeholder={`在「${selectedCategory}」中篩選條目...`}
                  className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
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

              <div className="flex items-center gap-2 text-xs">
                <span className="text-neutral-500 dark:text-neutral-400 whitespace-nowrap shrink-0">
                  排序：
                </span>
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-800">
                  <button
                    onClick={() => setSortBy('title')}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      sortBy === 'title'
                        ? 'bg-white dark:bg-[#14181d] text-neutral-900 dark:text-neutral-100 shadow-2xs'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                    }`}
                  >
                    名稱順序
                  </button>
                  <button
                    onClick={() => setSortBy('newest')}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      sortBy === 'newest'
                        ? 'bg-white dark:bg-[#14181d] text-neutral-900 dark:text-neutral-100 shadow-2xs'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                    }`}
                  >
                    最新日期
                  </button>
                </div>
              </div>
            </div>
          )}

          {categoryArticles.length === 0 ? (
            <div className="py-12 text-center border border-neutral-200 dark:border-neutral-800 rounded-xl bg-white dark:bg-[#14181d] space-y-2.5">
              <FileText className="w-8 h-8 mx-auto text-neutral-300 dark:text-neutral-600" />
              <p className="text-sm text-neutral-600 dark:text-neutral-300 font-medium">
                {!categoryExists
                  ? `分類「${selectedCategory}」目前不存在（0 篇條目）。`
                  : '目前分類中尚無符合篩選條件的條目。'}
              </p>
              <div className="pt-2">
                <button
                  onClick={() => handleCategoryClick(ROOT_CATEGORY_NAME)}
                  className="px-4 py-1.5 text-xs font-medium rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                >
                  返回「總分類」總覽
                </button>
              </div>
            </div>
          ) : (
            <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl bg-white dark:bg-[#14181d] divide-y divide-neutral-200 dark:divide-neutral-800">
              {categoryArticles.map((art) => (
                <button
                  key={art.id}
                  onClick={() => onSelectArticle(art.id)}
                  className="w-full text-left px-4 sm:px-5 py-4 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors flex items-start justify-between gap-4 group cursor-pointer"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-serif font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                        {art.title}
                      </span>
                      {art.isMainBiography && (
                        <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                          · 主條目
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400 font-mono tabular-nums flex flex-wrap items-center gap-1.5">
                      <span>{art.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{art.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{art.sources.length} 則來源</span>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-300 dark:text-neutral-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                </button>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
