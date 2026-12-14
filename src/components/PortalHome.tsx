import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Article } from '../types';
import { articles } from '../data/articles';
import { getTodayHistoryData, formatEventDate } from '../data/historyEvents';
import { didYouKnowData, statsData } from '../data/stats';
import { topicColumns } from '../data/columns';
import { getTopLevelCategories, getArticlesInCategory } from '../data/categories';
import { searchArticles } from '../utils/search';
import { EditorialStanceSection } from './EditorialStanceSection';
import { ArchiveTab } from './FactsAndTimelineView';
import {
  ArrowRight,
  ChevronDown,
  RefreshCw,
  Calendar,
  HelpCircle,
  Shuffle,
  Search,
  BookMarked,
  FolderTree,
  BarChart3,
  X,
  CornerDownLeft,
  Scale,
  Archive,
  Layers,
} from 'lucide-react';

interface PortalHomeProps {
  onSelectArticle: (articleId: string) => void;
  onNavigateCategories: (category?: string) => void;
  onNavigateArchive: (tab?: ArchiveTab) => void;
  onNavigateColumns: (columnId?: string) => void;
  onNavigateAbout?: () => void;
  onRandomArticle: () => void;
  onSearch?: (query: string) => void;
}

export function PortalHome({
  onSelectArticle,
  onNavigateCategories,
  onNavigateArchive,
  onNavigateColumns,
  onNavigateAbout,
  onRandomArticle,
  onSearch,
}: PortalHomeProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        setHeroQuery('');
        setActiveIndex(-1);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const danmakuRows = useMemo(() => {
    if (articles.length === 0) return [];
    const rowCount = 7;
    const rows: Article[][] = Array.from({ length: rowCount }, () => []);
    articles.forEach((art, idx) => {
      rows[idx % rowCount].push(art);
    });
    const durations = ['68s', '84s', '72s', '90s', '76s', '82s', '66s'];
    const opacities = [
      'opacity-55',
      'opacity-80',
      'opacity-65',
      'opacity-45',
      'opacity-70',
      'opacity-80',
      'opacity-55',
    ];
    return rows
      .map((items, idx) => ({
        items,
        direction: idx % 2 === 0 ? 'left' : 'right',
        duration: durations[idx],
        opacityClass: opacities[idx],
      }))
      .filter((r) => r.items.length > 0);
  }, []);

  const heroAllResults = useMemo(
    () => searchArticles(articles, heroQuery),
    [heroQuery]
  );
  const heroLiveResults = useMemo(
    () => heroAllResults.slice(0, 7),
    [heroAllResults]
  );

  useEffect(() => {
    setActiveIndex(-1);
  }, [heroQuery]);

  const [featuredIndex, setFeaturedIndex] = useState<number>(0);
  const featuredArticle = articles[featuredIndex] || articles[0];

  const handleShuffleFeatured = () => {
    if (articles.length <= 1) return;
    setFeaturedIndex(
      (prev) => (prev + 1 + Math.floor(Math.random() * (articles.length - 1))) % articles.length
    );
  };

  const todayHistory = useMemo(() => getTodayHistoryData(), []);
  const today = new Date();
  const todayMonth = today.getMonth() + 1;
  const todayDay = today.getDate();

  const [dykSeed, setDykSeed] = useState(0);
  const displayedDyk = useMemo(() => {
    const shuffled = [...didYouKnowData].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 5);
  }, [dykSeed]);

  const topCategories = useMemo(() => getTopLevelCategories(), []);

  const scrollToSections = () => {
    const el = document.getElementById('portal-sections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!heroQuery.trim() || heroLiveResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % heroLiveResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? heroLiveResults.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0 && heroLiveResults[activeIndex]) {
      e.preventDefault();
      onSelectArticle(heroLiveResults[activeIndex].article.id);
    }
  };

  return (
    <div className="w-full">
      {/* 1. First-Viewport Hero Search & Brand Lockup */}
      <section className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center py-10 px-4 sm:px-6">
        <div className="absolute inset-0 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_48%,rgba(59,130,246,0.08),transparent_72%)] dark:bg-[radial-gradient(ellipse_65%_55%_at_50%_48%,rgba(56,189,248,0.12),transparent_72%)] z-[5]"
          />

          {danmakuRows.length > 0 && (
            <div
              aria-label="全站條目名稱動態彈幕"
              className="absolute inset-0 z-10 flex flex-col justify-between py-5 sm:py-7 select-none"
            >
              {danmakuRows.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className={`danmaku-row w-full overflow-hidden flex ${row.opacityClass}`}
                >
                  <div
                    className={`flex items-center gap-3 sm:gap-5 w-max ${
                      row.direction === 'left' ? 'danmaku-track-left' : 'danmaku-track-right'
                    }`}
                    style={{ '--danmaku-duration': row.duration } as React.CSSProperties}
                  >
                    {[...row.items, ...row.items].map((art, itemIdx) => (
                      <button
                        key={`${art.id}-${itemIdx}`}
                        type="button"
                        onClick={() => onSelectArticle(art.id)}
                        title={`點擊閱讀：${art.title}`}
                        className="inline-flex items-center px-3 py-1 rounded-xl text-xs sm:text-sm font-medium text-neutral-600/75 dark:text-sky-100/45 hover:text-neutral-950 dark:hover:text-white hover:bg-white/75 dark:hover:bg-white/12 hover:backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{art.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {danmakuRows.length === 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 opacity-40 dark:opacity-25 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:48px_48px]"
            />
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_47%,rgba(252,252,253,0.72)_0%,rgba(252,252,253,0.22)_46%,transparent_76%)] dark:bg-[radial-gradient(circle_at_50%_47%,rgba(16,20,24,0.74)_0%,rgba(16,20,24,0.24)_46%,transparent_76%)] z-[14]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-36 bg-gradient-to-r from-[#fcfcfd] dark:from-[#101418] to-transparent z-[15]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-36 bg-gradient-to-l from-[#fcfcfd] dark:from-[#101418] to-transparent z-[15]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#fcfcfd] dark:from-[#101418] to-transparent z-[15]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#fcfcfd] dark:from-[#101418] to-transparent z-[15]"
          />
        </div>

        {/* Central Brand + Google-style Search Box */}
        <div className="relative z-20 w-full max-w-[584px] flex flex-col items-center text-center">
          <div className="relative isolate inline-flex items-center gap-3.5 px-7 py-4 mb-4 before:content-[''] before:pointer-events-none before:absolute before:-inset-x-8 before:-inset-y-5 before:-z-10 before:bg-[#fcfcfd]/75 dark:before:bg-[#101418]/75 before:backdrop-blur-2xl before:[mask-image:radial-gradient(closest-side,black_48%,transparent_100%)]">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 text-neutral-900 dark:text-sky-300"
            >
              <path
                d="M18 6L7.5 28.5H12.5L18 15.5L23.5 28.5H28.5L18 6Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 22H23.5"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.8"
                strokeDasharray="2.5 2.5"
                strokeLinecap="round"
              />
            </svg>
            <div className="text-left">
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight leading-none">
                阿卡西百科
              </h1>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1.5 tabular-nums tracking-wide">
                基於事實與客觀底線的自由民主百科 · {articles.length} 篇條目
              </p>
            </div>
          </div>

          <div className="relative w-full text-left">
            <form
              id="home-google-search-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (activeIndex >= 0 && heroLiveResults[activeIndex]) {
                  onSelectArticle(heroLiveResults[activeIndex].article.id);
                  return;
                }
                if (heroQuery.trim() && onSearch) {
                  onSearch(heroQuery.trim());
                } else {
                  searchInputRef.current?.focus();
                }
              }}
              className={`relative flex items-center h-12 sm:h-[48px] bg-white dark:bg-[#202124] border border-[#dfe1e5] dark:border-[#5f6368] transition-shadow duration-150 ${
                heroQuery.trim()
                  ? 'rounded-t-[24px] rounded-b-none border-b-0 shadow-[0_4px_12px_rgba(32,33,36,0.2)] dark:bg-[#303134] dark:border-transparent dark:shadow-[0_4px_12px_rgba(0,0,0,0.45)]'
                  : 'rounded-full shadow-[0_1px_6px_rgba(32,33,36,0.12)] hover:shadow-[0_1px_6px_rgba(32,33,36,0.28)] focus-within:shadow-[0_1px_6px_rgba(32,33,36,0.28)] hover:border-transparent focus-within:border-transparent dark:shadow-none dark:hover:bg-[#303134] dark:focus-within:bg-[#303134] dark:hover:border-transparent dark:focus-within:border-transparent dark:hover:shadow-[0_1px_6px_0_#171717] dark:focus-within:shadow-[0_1px_6px_0_#171717]'
              }`}
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px] ml-4 sm:ml-5 text-[#9aa0a6] shrink-0 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="搜尋阿卡西百科標題或內文..."
                className="w-full h-full px-3 sm:px-3.5 text-sm sm:text-base bg-transparent text-[#202124] dark:text-[#e8eaed] placeholder:text-neutral-400 dark:placeholder:text-neutral-400 focus:outline-none"
                aria-label="搜尋阿卡西百科標題或內文"
              />
              <div className="flex items-center gap-1.5 pr-4 shrink-0">
                {!heroQuery && (
                  <kbd className="hidden sm:inline-flex items-center justify-center px-2 py-0.5 text-[11px] font-mono text-neutral-400 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-600 rounded select-none">
                    /
                  </kbd>
                )}
                {heroQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setHeroQuery('');
                      setActiveIndex(-1);
                      searchInputRef.current?.focus();
                    }}
                    className="p-1.5 text-[#70757a] hover:text-[#202124] dark:text-[#9aa0a6] dark:hover:text-white rounded-full cursor-pointer transition-colors"
                    aria-label="清空搜尋關鍵字"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>

            {heroQuery.trim() && (
              <div className="absolute left-0 right-0 top-full bg-white dark:bg-[#303134] border border-t-0 border-transparent rounded-b-[24px] shadow-[0_6px_14px_rgba(32,33,36,0.2)] dark:shadow-[0_6px_14px_rgba(0,0,0,0.45)] z-30 pb-3 pt-1 space-y-1 max-h-96 overflow-y-auto">
                <div className="mx-4 mb-2 border-t border-neutral-200 dark:border-[#5f6368]" />
                <div className="flex items-center justify-between text-[11px] font-medium text-neutral-500 dark:text-neutral-400 px-5 py-1 tabular-nums">
                  <span>符合條目與內文（共 {heroAllResults.length} 篇）</span>
                  {onSearch && heroAllResults.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onSearch(heroQuery.trim())}
                      className="text-blue-700 dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      查看全部結果 →
                    </button>
                  )}
                </div>
                <div className="px-2 space-y-0.5">
                  {heroLiveResults.length > 0 ? (
                    heroLiveResults.map(({ article: item, matchIn, snippet }, idx) => {
                      const isHighlighted = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectArticle(item.id)}
                          onMouseEnter={() => setActiveIndex(idx)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm flex items-start justify-between gap-3 group transition-colors cursor-pointer ${
                            isHighlighted
                              ? 'bg-neutral-100 dark:bg-white/10'
                              : 'hover:bg-neutral-100 dark:hover:bg-white/8'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0 flex-1">
                            <span className="text-base shrink-0 mt-0.5">{item.icon}</span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-neutral-900 dark:text-neutral-100 truncate group-hover:text-blue-700 dark:group-hover:text-sky-300">
                                  {item.title}
                                </span>
                                {matchIn === 'content' && (
                                  <span className="text-[10px] text-blue-700 dark:text-sky-400 font-medium shrink-0">
                                    內文命中
                                  </span>
                                )}
                              </div>
                              {matchIn === 'content' && (
                                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-1 mt-0.5">
                                  {snippet}
                                </p>
                              )}
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400 shrink-0 font-mono tabular-nums mt-0.5">
                            <span>{item.category} · {item.date}</span>
                            {isHighlighted && <CornerDownLeft className="w-3 h-3 text-blue-600 dark:text-sky-400" />}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <div className="px-3 py-4 text-xs text-center text-neutral-500 dark:text-neutral-400">
                      {articles.length === 0
                        ? '目前百科尚未收錄條目'
                        : `找不到包含「${heroQuery.trim()}」的條目標題或內文`}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Google-style Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="submit"
              form="home-google-search-form"
              className="px-4 py-2 text-xs sm:text-[13px] font-medium rounded-[4px] bg-[#f8f9fa] hover:bg-[#f8f9fa] text-[#3c4043] border border-[#f8f9fa] hover:border-[#dadce0] hover:shadow-[0_1px_1px_rgba(0,0,0,0.1)] dark:bg-[#303134] dark:text-[#e8eaed] dark:border-[#303134] dark:hover:border-[#5f6368] transition-all cursor-pointer whitespace-nowrap"
            >
              阿卡西搜尋
            </button>
            {articles.length > 0 ? (
              <button
                type="button"
                onClick={onRandomArticle}
                className="px-4 py-2 text-xs sm:text-[13px] font-medium rounded-[4px] bg-[#f8f9fa] hover:bg-[#f8f9fa] text-[#3c4043] border border-[#f8f9fa] hover:border-[#dadce0] hover:shadow-[0_1px_1px_rgba(0,0,0,0.1)] dark:bg-[#303134] dark:text-[#e8eaed] dark:border-[#303134] dark:hover:border-[#5f6368] transition-all cursor-pointer whitespace-nowrap"
              >
                手氣不錯
              </button>
            ) : (
              <button
                type="button"
                onClick={() => (onNavigateAbout ? onNavigateAbout() : scrollToSections())}
                className="px-4 py-2 text-xs sm:text-[13px] font-medium rounded-[4px] bg-[#f8f9fa] hover:bg-[#f8f9fa] text-[#3c4043] border border-[#f8f9fa] hover:border-[#dadce0] hover:shadow-[0_1px_1px_rgba(0,0,0,0.1)] dark:bg-[#303134] dark:text-[#e8eaed] dark:border-[#303134] dark:hover:border-[#5f6368] transition-all cursor-pointer whitespace-nowrap"
              >
                了解編輯立場
              </button>
            )}
          </div>

          {/* Quick Links */}
          <div className="relative isolate mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-neutral-600 dark:text-neutral-300 px-6 py-2.5 before:content-[''] before:pointer-events-none before:absolute before:-inset-x-6 before:-inset-y-3 before:-z-10 before:bg-[#fcfcfd]/70 dark:before:bg-[#101418]/70 before:backdrop-blur-xl before:[mask-image:radial-gradient(closest-side,black_48%,transparent_100%)]">
            {onNavigateAbout && (
              <>
                <button
                  onClick={onNavigateAbout}
                  className="inline-flex items-center gap-1 font-medium text-blue-700 dark:text-sky-400 hover:underline transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>編輯立場</span>
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            <button
              onClick={() => onNavigateCategories()}
              className="inline-flex items-center gap-1 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FolderTree className="w-3.5 h-3.5" />
              <span>維基分類</span>
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onNavigateColumns()}
              className="inline-flex items-center gap-1 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>專欄</span>
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onNavigateArchive('all')}
              className="inline-flex items-center gap-1 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>事實與時間軸</span>
            </button>
            {articles.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  onClick={onRandomArticle}
                  className="inline-flex items-center gap-1 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>隨機條目</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <button
          onClick={scrollToSections}
          className="relative isolate z-20 mt-10 inline-flex flex-col items-center gap-1 text-xs text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white px-6 py-2 before:content-[''] before:pointer-events-none before:absolute before:-inset-x-6 before:-inset-y-3 before:-z-10 before:bg-[#fcfcfd]/65 dark:before:bg-[#101418]/65 before:backdrop-blur-xl before:[mask-image:radial-gradient(closest-side,black_45%,transparent_100%)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>瀏覽編輯立場與百科索引</span>
          <ChevronDown className="w-4 h-4 hero-float-arrow" />
        </button>
      </section>

      {/* 2. Below-the-Fold Sections */}
      <div id="portal-sections" className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-20 space-y-10 pb-12 pt-10">
        {/* Core Editorial Stance Section */}
        <EditorialStanceSection compact onNavigateAbout={onNavigateAbout} />

        {/* Unified Facts & Timeline Hub Entry + Wikipedia Category Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (7 cols): Unified Archive Hub Card (or Featured + DYK when populated) */}
          <div className="lg:col-span-7 space-y-8">
            {featuredArticle ? (
              <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                  <h2 className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100">
                    今日典範條目推薦
                  </h2>
                  <button
                    onClick={handleShuffleFeatured}
                    className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200 flex items-center gap-1 px-2 py-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    title="更換另一篇條目"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>換一篇</span>
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl sm:text-3xl p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 shrink-0">
                      {featuredArticle.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 font-mono tabular-nums">
                        <button
                          onClick={() => onNavigateCategories(featuredArticle.category)}
                          className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline cursor-pointer"
                        >
                          {featuredArticle.category}
                        </button>
                        <span aria-hidden="true">·</span>
                        <span>{featuredArticle.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredArticle.sources?.length || 0} 則來源</span>
                      </div>
                      <h3
                        onClick={() => onSelectArticle(featuredArticle.id)}
                        className="font-serif font-bold text-lg sm:text-xl text-neutral-900 dark:text-neutral-100 mt-1 hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer"
                      >
                        {featuredArticle.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed line-clamp-4">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800/80 flex justify-end">
                    <button
                      onClick={() => onSelectArticle(featuredArticle.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-600 text-white font-medium text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>閱讀條目全文</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </section>
            ) : (
              <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                  <h2 className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                    <Archive className="w-4 h-4 text-neutral-400 shrink-0" />
                    <span>條目典藏狀態</span>
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400">
                    0 篇條目
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  過往舊條目已全數清空。阿卡西百科將依循「真中立（守底線／按規範）」原則，依據可查證事實逐步建立全新條目與檔案。
                </p>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <button
                    onClick={() => onNavigateCategories()}
                    className="px-3.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    瀏覽分類索引
                  </button>
                  {onNavigateAbout && (
                    <button
                      onClick={onNavigateAbout}
                      className="px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-600 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      閱讀完整立場宣言
                    </button>
                  )}
                </div>
              </section>
            )}

            {/* Unified Facts & Timeline Preview Card */}
            <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-neutral-400 shrink-0" />
                  <h2 className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100">
                    事實檔案與時間軸總覽
                  </h2>
                </div>
                <button
                  onClick={() => onNavigateArchive('all')}
                  className="text-xs text-blue-700 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  開啟整合總覽 →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <button
                  onClick={() => onNavigateArchive('history')}
                  className="text-left p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      歷史上的今天
                    </span>
                    <span className="font-mono tabular-nums">{todayHistory.events.length}</span>
                  </div>
                  <div className="font-serif font-semibold text-neutral-900 dark:text-neutral-100">
                    全年事件與紀錄時間軸
                  </div>
                </button>

                <button
                  onClick={() => onNavigateArchive('dyk')}
                  className="text-left p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400">
                    <span className="inline-flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5" />
                      你知道嗎？
                    </span>
                    <span className="font-mono tabular-nums">{didYouKnowData.length}</span>
                  </div>
                  <div className="font-serif font-semibold text-neutral-900 dark:text-neutral-100">
                    精選事實與考證整理
                  </div>
                </button>

                <button
                  onClick={() => onNavigateArchive('numbers')}
                  className="text-left p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-blue-400 dark:hover:border-blue-500 transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400">
                    <span className="inline-flex items-center gap-1">
                      <BarChart3 className="w-3.5 h-3.5" />
                      關鍵數字檔案
                    </span>
                    <span className="font-mono tabular-nums">{statsData.length}</span>
                  </div>
                  <div className="font-serif font-semibold text-neutral-900 dark:text-neutral-100">
                    量化指標與文獻數據
                  </div>
                </button>
              </div>

              {displayedDyk.length > 0 && (
                <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/80 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                    <span>精選事實摘要</span>
                    <button
                      onClick={() => setDykSeed((s) => s + 1)}
                      className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-neutral-200 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>刷新</span>
                    </button>
                  </div>
                  <ul className="space-y-2">
                    {displayedDyk.slice(0, 3).map((item, idx) => {
                      const targetArt = articles.find((a) => a.id === item.articleId);
                      return (
                        <li
                          key={idx}
                          className="text-xs text-neutral-700 dark:text-neutral-300 flex items-start gap-2 leading-relaxed"
                        >
                          <span className="text-neutral-400 shrink-0">•</span>
                          <div className="flex-1">
                            <span>{item.fact}</span>
                            {targetArt && (
                              <button
                                onClick={() => onSelectArticle(targetArt.id)}
                                className="ml-1.5 text-blue-700 dark:text-blue-400 hover:underline font-medium inline-flex items-center cursor-pointer"
                              >
                                詳見《{targetArt.title}》
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {todayHistory.events.length > 0 && (
                <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/80 space-y-2">
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                    歷史上的今天 ({todayMonth}月{todayDay}日)
                  </div>
                  <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                    {todayHistory.events.slice(0, 2).map((evt, idx) => (
                      <button
                        key={idx}
                        onClick={() => onSelectArticle(evt.articleId)}
                        className="w-full text-left py-2 transition-colors cursor-pointer group block"
                      >
                        <div className="text-[11px] text-neutral-500 dark:text-neutral-400 font-mono tabular-nums">
                          {formatEventDate(evt.date)} · {evt.category}
                        </div>
                        <div className="text-xs sm:text-sm font-serif font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-blue-700 dark:group-hover:text-blue-400">
                          {evt.title}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right Column (5 cols): Wikipedia Category Index + Columns */}
          <div className="lg:col-span-5 space-y-8">
            <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2">
                  <FolderTree className="w-4 h-4 text-neutral-400 shrink-0" />
                  <h2 className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100">
                    維基式分類索引
                  </h2>
                </div>
                <button
                  onClick={() => onNavigateCategories()}
                  className="text-xs text-blue-700 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  總分類樹 →
                </button>
              </div>

              {topCategories.length === 0 ? (
                <div className="py-6 text-center space-y-1.5">
                  <p className="text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    目前尚無現存分類
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    分類索引只會動態顯示已有條目收錄的分類；待建立條目並標註分類後即會顯示於此。
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                  {topCategories.map((cat) => {
                    const count = getArticlesInCategory(cat.name, articles, true).length;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => onNavigateCategories(cat.name)}
                        className="w-full text-left py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3 group cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="font-serif font-semibold text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 truncate">
                            {cat.name}
                          </div>
                          {cat.subcategories.length > 0 && (
                            <div className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                              {cat.subcategories.slice(0, 3).join(' · ')}
                            </div>
                          )}
                        </div>
                        <span className="text-xs font-mono tabular-nums text-neutral-400 shrink-0">
                          {count} 篇
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {topicColumns.length > 0 && (
              <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center gap-2">
                    <BookMarked className="w-4 h-4 text-neutral-400 shrink-0" />
                    <h2 className="font-serif font-bold text-base sm:text-lg text-neutral-900 dark:text-neutral-100">
                      議題專欄特刊
                    </h2>
                  </div>
                  <button
                    onClick={() => onNavigateColumns()}
                    className="text-xs text-blue-700 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    專欄全覽 →
                  </button>
                </div>

                <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                  {topicColumns.slice(0, 4).map((col) => (
                    <button
                      key={col.id}
                      onClick={() => onNavigateColumns(col.id)}
                      className="w-full text-left py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-base shrink-0">{col.icon}</span>
                        <div className="min-w-0">
                          <div className="font-medium text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 truncate">
                            {col.title}
                          </div>
                          <div className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate tabular-nums">
                            {col.articleIds.length} 篇條目 · {col.subtitle}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
