import { navigate, sitePath } from '../utils/router';
import React, { useState, useEffect } from 'react';
import { Search, Menu, Shuffle } from 'lucide-react';
import { articleMeta as articles } from '../data/articleMeta.generated';
import { useArticleSearch } from '../utils/useArticleSearch';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string, param?: string) => void;
  onSelectArticle: (articleId: string) => void;
  onOpenSidebar: () => void;
  onRandomArticle: () => void;
  onSearch?: (query: string) => void;
}

export function Header({
  currentRoute,
  onNavigate,
  onSelectArticle,
  onOpenSidebar,
  onRandomArticle,
  onSearch,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const searchResults = useArticleSearch(searchQuery);

  const navLinks = [
    { id: 'home', label: '首頁' },
    { id: 'about', label: '編輯立場' },
    { id: 'categories', label: '維基分類' },
    { id: 'archive', label: '事實與時間軸' },
  ];

  return (
    <header className="relative z-40 bg-white/95 dark:bg-[#101418]/95 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark (+ Sidebar Trigger) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenSidebar}
            aria-label="開啟目錄側邊欄"
            title="開啟目錄側邊欄"
            className="p-1.5 rounded-lg text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <a
            href={sitePath('')} onClick={(e) => { e.preventDefault(); navigate(sitePath('')); }}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="text-lg font-serif font-bold tracking-tight text-neutral-900 dark:text-neutral-50 hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
          >
            阿卡西百科<span className="ml-1.5 align-middle rounded-full bg-amber-100 dark:bg-amber-500/15 px-1.5 py-0.5 font-sans text-[10px] font-semibold leading-none text-amber-800 dark:text-amber-300">測試版</span>
          </a>
        </div>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav aria-label="主導覽列" className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = currentRoute === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer underline-offset-4 hover:underline ${
                  isActive
                    ? 'text-neutral-900 dark:text-neutral-50 font-semibold underline'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search & Settings Menu Control */}
        <div className="flex items-center gap-2 flex-1 md:flex-initial justify-end max-w-xs sm:max-w-sm">
          {currentRoute !== 'home' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim() && onSearch) {
                setIsSearchOpen(false);
                onSearch(searchQuery.trim());
              }
            }}
            className="relative flex-1 min-w-[140px] sm:w-56 md:w-64"
          >
            <div className="relative flex items-center w-full">
              <Search className="w-3.5 h-3.5 absolute left-2.5 text-neutral-400 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                placeholder={articles.length > 0 ? `搜尋 ${articles.length} 篇條目...` : '搜尋條目標題或內文...'}
                className="w-full pl-8 pr-3 py-1.5 text-xs sm:text-sm bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 rounded-lg text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white dark:focus:bg-neutral-800 transition-colors"
                aria-label="搜尋阿卡西百科條目標題或內文"
              />
            </div>

            {isSearchOpen && searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full mt-2 max-h-96 overflow-y-auto bg-white dark:bg-[#181c21] border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-xl z-50 p-2">
                <div className="flex items-center justify-between text-[11px] font-medium text-neutral-500 dark:text-neutral-400 px-2 py-1 tabular-nums">
                  <span>搜尋結果 ({searchResults.length})</span>
                  {onSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsSearchOpen(false);
                        onSearch(searchQuery.trim());
                      }}
                      className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      完整檢索 →
                    </button>
                  )}
                </div>
                {searchResults.length > 0 ? (
                  searchResults.slice(0, 12).map(({ article: item, matchIn, snippet }) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectArticle(item.id);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full text-left px-3 py-2 text-xs sm:text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded transition-colors flex items-start gap-2.5 cursor-pointer"
                    >
                      <span className="text-base leading-none mt-0.5 shrink-0">{item.icon}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-neutral-900 dark:text-neutral-100 truncate">
                            {item.title}
                          </span>
                          {matchIn === 'content' && (
                            <span className="text-[10px] text-blue-700 dark:text-blue-400 shrink-0 font-medium">
                              內文命中
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-neutral-500 dark:text-neutral-400 font-mono tabular-nums truncate">
                          {item.category} · {item.date}
                        </div>
                        {matchIn === 'content' && (
                          <div className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-1 mt-0.5">
                            {snippet}
                          </div>
                        )}
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="px-3 py-4 text-xs text-center text-neutral-500 dark:text-neutral-400">
                    {articles.length === 0
                      ? '目前百科尚未收錄條目'
                      : `查無符合「${searchQuery}」的條目或內文`}
                  </div>
                )}
              </div>
            )}
          </form>
          )}

          {articles.length > 0 && (
            <button
              onClick={onRandomArticle}
              title="隨機瀏覽一篇條目"
              aria-label="隨機瀏覽一篇條目"
              className="p-2 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer shrink-0"
            >
              <Shuffle className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
