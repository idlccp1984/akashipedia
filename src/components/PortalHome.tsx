import React, { useState, useMemo, useEffect, useRef } from 'react';
import { articleMeta as articles } from '../data/articleMeta.generated';
import { getTodayHistoryData, formatEventDate } from '../data/historyEvents';
import { didYouKnowData, statsData } from '../data/stats';
import { getTopLevelCategories, getArticlesInCategory } from '../data/categories';
import { useArticleSearch } from '../utils/useArticleSearch';
import { InlineMarkdown } from '../utils/markdownParser';
import type { ArchiveTab } from './FactsAndTimelineView';
import {
  ChevronDown,
  RefreshCw,
  Calendar,
  HelpCircle,
  Search,
  FolderTree,
  BarChart3,
  X,
  CornerDownLeft,
  Star,
} from 'lucide-react';

interface PortalHomeProps {
  onSelectArticle: (articleId: string) => void;
  onNavigateCategories: (category?: string) => void;
  onNavigateArchive: (tab?: ArchiveTab) => void;
  onNavigateAbout?: () => void;
  onNavigateGuide?: () => void;
  onNavigateStyleGuide?: () => void;
  onRandomArticle: () => void;
  onSearch?: (query: string) => void;
}

export function PortalHome({
  onSelectArticle,
  onNavigateCategories,
  onNavigateArchive,
  onNavigateAbout,
  onNavigateGuide,
  onNavigateStyleGuide,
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
    const totalPicked = 120;
    const durations = ['108s', '132s', '116s', '144s', '124s', '136s', '112s'];
    const delays = ['-6s', '-24s', '-14s', '-38s', '-20s', '-45s', '-11s'];
    const opacities = [
      'opacity-55',
      'opacity-80',
      'opacity-65',
      'opacity-45',
      'opacity-70',
      'opacity-80',
      'opacity-55',
    ];

    // 彈幕只抽一部分條目（每天輪替），不把全部條目塞進首頁：
    // 以日期為種子洗牌，同一天看到的組合固定，隔天換一批。
    const now = new Date();
    let seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    const rand = () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const shuffled = [...articles];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const picked = shuffled.slice(0, totalPicked);

    // 120 篇平均分到 7 列（每列 17–18 篇）
    const basePerRow = Math.floor(picked.length / rowCount);
    const remainder = picked.length % rowCount;
    let cursor = 0;
    return Array.from({ length: rowCount }, (_, idx) => {
      const count = basePerRow + (idx < remainder ? 1 : 0);
      const rowItems = picked.slice(cursor, cursor + count);
      cursor += count;
      return {
        items: idx % 2 === 1 ? [...rowItems].reverse() : rowItems,
        direction: idx % 2 === 0 ? 'left' : 'right',
        duration: durations[idx],
        delay: delays[idx],
        opacityClass: opacities[idx],
      };
    }).filter((row) => row.items.length > 0);
  }, []);

  const heroAllResults = useArticleSearch(heroQuery);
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

  const getLeafCategory = (cat: string) => cat.split('/').pop()?.trim() || cat;

  return (
    <div className="w-full">
      {/* 1. First-Viewport Hero Search & Brand Lockup (Restored Previous Version) */}
      <section className="relative w-full min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center py-10 px-4 sm:px-6">
        <div className="absolute inset-0 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_48%,rgba(59,130,246,0.08),transparent_72%)] dark:bg-[radial-gradient(ellipse_65%_55%_at_50%_48%,rgba(56,189,248,0.12),transparent_72%)] z-[5]"
          />

          {danmakuRows.length > 0 && (
            <div
              aria-hidden="true"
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
                    style={
                      {
                        '--danmaku-duration': row.duration,
                        animationDelay: row.delay,
                      } as React.CSSProperties
                    }
                  >
                    {[...row.items, ...row.items].map((art, itemIdx) => (
                      <button
                        key={`${art.id}-${itemIdx}`}
                        type="button"
                        tabIndex={-1}
                        onClick={() => onSelectArticle(art.id)}
                        title={`點擊閱讀：${art.title}`}
                        className="danmaku-item inline-flex items-center px-3 py-1 rounded-xl text-xs sm:text-sm font-medium text-neutral-600/75 dark:text-sky-100/45 hover:text-neutral-950 dark:hover:text-white hover:bg-white/75 dark:hover:bg-white/12 hover:backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                阿卡西百科<span className="ml-1.5 align-middle rounded-full bg-amber-100 dark:bg-amber-500/15 px-1.5 py-0.5 font-sans text-[10px] font-semibold leading-none text-amber-800 dark:text-amber-300">測試版</span>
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
                            <span>{getLeafCategory(item.category)} · {item.date}</span>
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

          {/* Scroll Down Indicator */}
          <button
            onClick={scrollToSections}
            className="relative isolate z-20 mt-10 inline-flex flex-col items-center gap-1 text-xs text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white px-6 py-2 before:content-[''] before:pointer-events-none before:absolute before:-inset-x-6 before:-inset-y-3 before:-z-10 before:bg-[#fcfcfd]/65 dark:before:bg-[#101418]/65 before:backdrop-blur-xl before:[mask-image:radial-gradient(closest-side,black_45%,transparent_100%)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>瀏覽百科首頁</span>
            <ChevronDown className="w-4 h-4 hero-float-arrow" />
          </button>
        </div>
      </section>

      {/* 2. Below-the-Fold: Single-Color Clean Rounded-Rectangle Portal */}
      <div
        id="portal-sections"
        className="max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-20 space-y-5 pb-14 pt-6"
      >
        {/* Welcome Top Card (Single-color clean rounded rectangle) */}
        <section
          aria-label="阿卡西百科首頁歡迎橫幅"
          className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-neutral-900 dark:text-neutral-50 tracking-tight">
              歡迎來到阿卡西百科
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              自由、客觀、依事實與規範檢證的百科全書
            </p>
            <p className="mt-1 text-[11px] sm:text-xs text-amber-700 dark:text-amber-300">
              本站為測試版，條目內容仍在擴充與查證中，可能出現部分錯誤、版面 bug 或尚未提到的地方，引用前請核對參考資料。
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-1.5 text-xs">
            <div className="text-neutral-700 dark:text-neutral-200 font-medium tabular-nums">
              現有 <span className="font-bold text-[#0645ad] dark:text-[#6b9eff]">{articles.length}</span> 篇條目 ·{' '}
              <span className="font-bold">{topCategories.length}</span> 個頂層分類
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#0645ad] dark:text-[#6b9eff]">
              <button
                onClick={() => onNavigateCategories()}
                className="hover:underline cursor-pointer"
              >
                分類索引
              </button>
              <span className="text-neutral-300 dark:text-neutral-600">·</span>
              <button
                onClick={() => onNavigateArchive('all')}
                className="hover:underline cursor-pointer"
              >
                事實與時間軸
              </button>
              {onNavigateGuide && (
                <>
                  <span className="text-neutral-300 dark:text-neutral-600">·</span>
                  <button
                    onClick={onNavigateGuide}
                    className="hover:underline cursor-pointer"
                  >
                    如何增加條目
                  </button>
                </>
              )}
              {onNavigateStyleGuide && (
                <>
                  <span className="text-neutral-300 dark:text-neutral-600">·</span>
                  <button
                    onClick={onNavigateStyleGuide}
                    className="hover:underline cursor-pointer"
                  >
                    格式手冊
                  </button>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Unified Single-Color Two-Column Portal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column (7 cols): Featured Article + Did You Know + Columns */}
          <div className="lg:col-span-7 space-y-5">
            {/* Box 1: Featured Article */}
            <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-2">
                <h2 className="font-serif font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                  <Star className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                  <span>特色條目</span>
                </h2>
                {articles.length > 1 && (
                  <button
                    onClick={handleShuffleFeatured}
                    className="text-xs text-[#0645ad] dark:text-[#6b9eff] hover:underline flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>換一篇</span>
                  </button>
                )}
              </div>

              <div className="p-5 space-y-3 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
                {featuredArticle ? (
                  <>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl shrink-0 leading-none mt-0.5">
                        {featuredArticle.icon}
                      </span>
                      <div className="min-w-0 flex-1 space-y-1">
                        <h3
                          onClick={() => onSelectArticle(featuredArticle.id)}
                          className="font-serif font-bold text-base sm:text-lg text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                        >
                          {featuredArticle.title}
                        </h3>
                        <div className="text-[11px] text-neutral-500 dark:text-neutral-400 font-mono tabular-nums flex flex-wrap items-center gap-1.5">
                          <button
                            onClick={() =>
                              onNavigateCategories(getLeafCategory(featuredArticle.category))
                            }
                            className="text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                          >
                            {getLeafCategory(featuredArticle.category)}
                          </button>
                          <span>·</span>
                          <span>{featuredArticle.date}</span>
                          <span>·</span>
                          <span>{featuredArticle.sourceCount || 0} 則來源</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>

                    <div className="pt-2.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-end text-xs">
                      <button
                        onClick={() => onSelectArticle(featuredArticle.id)}
                        className="font-medium text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                      >
                        閱讀條目全文 »
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="space-y-2.5">
                    <p className="text-neutral-500 dark:text-neutral-400">
                      目前尚未收錄特色條目。可查閱編輯文件了解如何建立第一篇條目：
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      {onNavigateGuide && (
                        <button
                          onClick={onNavigateGuide}
                          className="font-medium text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                        >
                          如何增加條目 »
                        </button>
                      )}
                      {onNavigateStyleGuide && (
                        <button
                          onClick={onNavigateStyleGuide}
                          className="font-medium text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                        >
                          格式手冊 »
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Box 2: Did You Know */}
            <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-2">
                <h2 className="font-serif font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                  <span>你知道嗎？</span>
                </h2>
                <div className="flex items-center gap-3 text-xs">
                  {didYouKnowData.length > 1 && (
                    <button
                      onClick={() => setDykSeed((s) => s + 1)}
                      className="text-[#0645ad] dark:text-[#6b9eff] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>刷新</span>
                    </button>
                  )}
                  <button
                    onClick={() => onNavigateArchive('dyk')}
                    className="text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    更多事實 »
                  </button>
                </div>
              </div>

              <div className="p-5 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
                {displayedDyk.length > 0 ? (
                  <ul className="list-disc pl-5 space-y-2.5">
                    {displayedDyk.map((item, idx) => {
                      const hasInlineLink = item.fact.includes('[[');
                      const targetArt = articles.find((a) => a.id === item.articleId);
                      return (
                        <li key={idx}>
                          <InlineMarkdown
                            content={item.fact}
                            onNavigateInternalLink={(slug) => onSelectArticle(slug)}
                          />
                          {!hasInlineLink && targetArt && (
                            <button
                              onClick={() => onSelectArticle(targetArt.id)}
                              className="ml-1.5 text-[#0645ad] dark:text-[#6b9eff] hover:underline font-medium cursor-pointer"
                            >
                              （詳見：{targetArt.title}）
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    目前尚無精選事實紀錄。
                  </p>
                )}
              </div>
            </section>
          </div>

          {/* Right Column (5 cols): On This Day + Key Numbers + Category Index */}
          <div className="lg:col-span-5 space-y-5">
            {/* Box 4: On This Day */}
            <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-2">
                <h2 className="font-serif font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                  <span>歷史上的今天（{todayMonth}月{todayDay}日）</span>
                </h2>
                <button
                  onClick={() => onNavigateArchive('history')}
                  className="text-xs text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer whitespace-nowrap"
                >
                  時間軸 »
                </button>
              </div>

              <div className="p-5 space-y-2.5 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
                {todayHistory.note && (
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    {todayHistory.note}
                  </p>
                )}
                {todayHistory.events.length > 0 ? (
                  <ul className="list-disc pl-5 space-y-2">
                    {todayHistory.events.slice(0, 4).map((evt, idx) => (
                      <li key={idx}>
                        <span className="font-bold mr-1.5">{evt.year}年：</span>
                        <span>{evt.title}</span>
                        <button
                          onClick={() => onSelectArticle(evt.articleId)}
                          className="ml-1 text-[#0645ad] dark:text-[#6b9eff] hover:underline font-medium cursor-pointer"
                        >
                          {evt.articleTitle}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    目前尚未收錄歷史事件時間軸紀錄。
                  </p>
                )}
              </div>
            </section>

            {/* Box 5: Key Numbers Archive */}
            <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-2">
                <h2 className="font-serif font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                  <span>關鍵數字檔案</span>
                </h2>
                <button
                  onClick={() => onNavigateArchive('numbers')}
                  className="text-xs text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer whitespace-nowrap"
                >
                  數據檔案 »
                </button>
              </div>

              <div className="p-5 space-y-2.5">
                {statsData.length > 0 ? (
                  <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                    {statsData.slice(0, 4).map((stat, idx) => (
                      <button
                        key={idx}
                        onClick={() => onSelectArticle(stat.articleId)}
                        className="w-full text-left py-2 first:pt-0 last:pb-0 flex items-baseline gap-3 group cursor-pointer"
                      >
                        <span className="font-mono font-bold text-sm text-[#0645ad] dark:text-[#6b9eff] tabular-nums shrink-0">
                          {stat.value}
                        </span>
                        <span className="text-xs text-neutral-700 dark:text-neutral-300 group-hover:underline leading-snug">
                          {stat.label}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    目前尚無關鍵數字檔案。
                  </p>
                )}
              </div>
            </section>

            {/* Box 6: Category Directory */}
            <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-2">
                <h2 className="font-serif font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                  <FolderTree className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                  <span>百科分類索引</span>
                </h2>
                <button
                  onClick={() => onNavigateCategories()}
                  className="text-xs text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer whitespace-nowrap"
                >
                  總分類樹 »
                </button>
              </div>

              <div className="p-5">
                {topCategories.length === 0 ? (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    目前尚無現存分類；分類索引僅顯示已有條目收錄之分類。
                  </p>
                ) : (
                  <div className="divide-y divide-neutral-100 dark:divide-neutral-800 text-xs">
                    {topCategories.map((cat) => {
                      const count = getArticlesInCategory(cat.name, articles, true).length;
                      return (
                        <div
                          key={cat.id}
                          className="py-2.5 first:pt-0 last:pb-0 space-y-1"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <button
                              onClick={() => onNavigateCategories(cat.name)}
                              className="font-serif font-bold text-xs sm:text-sm text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer text-left"
                            >
                              {cat.name}
                            </button>
                            <span className="font-mono text-[11px] tabular-nums text-neutral-500 dark:text-neutral-400 shrink-0">
                              {count} 篇
                            </span>
                          </div>
                          {cat.subcategories.length > 0 && (
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
                              {cat.subcategories.map((sub, sIdx) => (
                                <React.Fragment key={sub}>
                                  {sIdx > 0 && <span aria-hidden="true">·</span>}
                                  <button
                                    onClick={() => onNavigateCategories(sub)}
                                    className="text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
                                  >
                                    {sub}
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
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
