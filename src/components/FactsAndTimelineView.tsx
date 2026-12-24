import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar,
  HelpCircle,
  BarChart3,
  Search,
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Eye,
  ChevronDown,
  Layers,
} from 'lucide-react';
import {
  allHistoryEvents,
  formatEventDate,
  MonthEventsGroup,
} from '../data/historyEvents';
import { didYouKnowData, statsData } from '../data/stats';
import { articleMeta as articles } from '../data/articleMeta.generated';
import { MarkdownRenderer, InlineMarkdown } from '../utils/markdownParser';

export type ArchiveTab = 'all' | 'history' | 'dyk' | 'numbers';

interface FactsAndTimelineViewProps {
  initialTab?: ArchiveTab;
  onSelectArticle: (articleId: string) => void;
  onNavigateHome: () => void;
}

export function FactsAndTimelineView({
  initialTab = 'all',
  onSelectArticle,
  onNavigateHome,
}: FactsAndTimelineViewProps) {
  const [activeTab, setActiveTab] = useState<ArchiveTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>(null);
  const [previewMarkdown, setPreviewMarkdown] = useState<Record<string, string>>({});

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const articleMap = useMemo(() => new Map(articles.map((a) => [a.id, a])), []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    allHistoryEvents.forEach((e) => set.add(e.category));
    didYouKnowData.forEach((d) => {
      const art = articleMap.get(d.articleId);
      if (d.category) set.add(d.category);
      else if (art) set.add(art.category);
    });
    statsData.forEach((s) => {
      const art = articleMap.get(s.articleId);
      if (s.category) set.add(s.category);
      else if (art) set.add(art.category);
    });
    return ['all', ...Array.from(set)];
  }, [articleMap]);

  const q = searchQuery.trim().toLowerCase();

  // 1. Filtered History Events
  const filteredEvents = useMemo(() => {
    return allHistoryEvents.filter((event) => {
      const matchQuery =
        !q ||
        event.title.toLowerCase().includes(q) ||
        event.articleTitle.toLowerCase().includes(q) ||
        event.date.includes(q);
      const matchCategory =
        selectedCategory === 'all' || event.category === selectedCategory;
      return matchQuery && matchCategory;
    });
  }, [q, selectedCategory]);

  const groupedMonths: MonthEventsGroup[] = useMemo(() => {
    const monthMap = new Map<number, Map<number, typeof allHistoryEvents>>();

    for (const event of filteredEvents) {
      if (!monthMap.has(event.month)) {
        monthMap.set(event.month, new Map());
      }
      const dayMap = monthMap.get(event.month)!;
      if (!dayMap.has(event.day)) {
        dayMap.set(event.day, []);
      }
      dayMap.get(event.day)!.push(event);
    }

    const result: MonthEventsGroup[] = [];
    for (let m = 1; m <= 12; m++) {
      const dayMap = monthMap.get(m);
      if (!dayMap || dayMap.size === 0) continue;

      const daysList = Array.from(dayMap.entries())
        .sort(([a], [b]) => a - b)
        .map(([day, events]) => ({
          day,
          monthDay: `${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
          events,
        }));

      const totalCount = daysList.reduce((acc, curr) => acc + curr.events.length, 0);
      result.push({ month: m, eventsCount: totalCount, days: daysList });
    }
    return result;
  }, [filteredEvents]);

  // 2. Filtered Did You Know items
  const filteredDyk = useMemo(() => {
    return didYouKnowData.filter((item) => {
      const art = articleMap.get(item.articleId);
      const artTitle = art ? art.title.toLowerCase() : '';
      const cat = item.category || art?.category || '';
      const matchQuery = !q || item.fact.toLowerCase().includes(q) || artTitle.includes(q);
      const matchCat = selectedCategory === 'all' || cat === selectedCategory;
      return matchQuery && matchCat;
    });
  }, [q, selectedCategory, articleMap]);

  // 3. Filtered Stats / Key Numbers
  const filteredStats = useMemo(() => {
    return statsData.filter((item) => {
      const art = articleMap.get(item.articleId);
      const artTitle = art ? art.title.toLowerCase() : '';
      const cat = item.category || art?.category || '';
      const matchQuery =
        !q ||
        item.value.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        artTitle.includes(q);
      const matchCat = selectedCategory === 'all' || cat === selectedCategory;
      return matchQuery && matchCat;
    });
  }, [q, selectedCategory, articleMap]);

  const today = new Date();
  const todayMonth = today.getMonth() + 1;
  const todayDay = today.getDate();
  const todayKey = `${String(todayMonth).padStart(2, '0')}-${String(todayDay).padStart(2, '0')}`;

  const scrollToMonth = (m: number) => {
    const el = document.getElementById(`month-anchor-${m}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleExpand = (expandKey: string, articleId: string) => {
    setExpandedArticleId((prev) => (prev === expandKey ? null : expandKey));
    // 快速預覽的全文在點開時才載入，不隨頁面一起打包
    if (!previewMarkdown[articleId]) {
      import('../data/loadArticle')
        .then(({ loadArticle }) => loadArticle(articleId))
        .then((full) => {
          if (full) {
            setPreviewMarkdown((prev) => ({ ...prev, [articleId]: full.markdown }));
          }
        })
        .catch(() => {});
    }
  };

  const totalCount = allHistoryEvents.length + didYouKnowData.length + statsData.length;

  const tabs: { id: ArchiveTab; label: string; count: number }[] = [
    { id: 'all', label: '全部總覽', count: filteredEvents.length + filteredDyk.length + filteredStats.length },
    { id: 'history', label: '歷史上的今天', count: filteredEvents.length },
    { id: 'dyk', label: '你知道嗎？', count: filteredDyk.length },
    { id: 'numbers', label: '關鍵數字檔案', count: filteredStats.length },
  ];

  const showHistory = activeTab === 'all' || activeTab === 'history';
  const showDyk = activeTab === 'all' || activeTab === 'dyk';
  const showNumbers = activeTab === 'all' || activeTab === 'numbers';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Page Header */}
      <header className="border-b border-neutral-200 dark:border-neutral-800 pb-6 space-y-4">
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回首頁</span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              <span>知識檔案庫</span>
              <span>/</span>
              <span>事實考證、量化數據與時間軸</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight flex items-center gap-2.5">
              <Layers className="w-6 h-6 text-neutral-400 shrink-0" />
              <span>事實檔案與時間軸總覽</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
              整合「歷史上的今天（全年事件與紀錄時間軸）」、「你知道嗎？（精選事實與考證整理）」與「關鍵數字檔案（量化指標與文獻數據）」，提供單一檢索入口進行跨維度查證。
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400 whitespace-nowrap shrink-0">
            總計 {totalCount} 筆紀錄
          </div>
        </div>

        {/* Unified Section Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 pb-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border tabular-nums ${
                  isActive
                    ? 'bg-neutral-900 text-white border-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 dark:border-neutral-100'
                    : 'bg-white dark:bg-[#14181d] text-neutral-600 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                {tab.label} <span className="opacity-75 ml-1">({tab.count})</span>
              </button>
            );
          })}
        </div>

        {/* Unified Search & Category Filter */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋時間軸事件、考證事實或關鍵數字..."
              className="w-full pl-9 pr-12 py-2 text-xs sm:text-sm bg-white dark:bg-[#181c21] border border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer"
              >
                清除
              </button>
            )}
          </div>

          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="依分類篩選"
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white dark:bg-[#181c21] border border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">全部分類</option>
              {categories
                .filter((c) => c !== 'all')
                .map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
            </select>
          </div>
        </div>
      </header>

      {/* Summary 3-Module Strip (tabular metrics) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => setActiveTab(activeTab === 'history' ? 'all' : 'history')}
          className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
            activeTab === 'history'
              ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 dark:border-blue-500'
              : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d] hover:border-neutral-300 dark:hover:border-neutral-700'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5" />
              歷史上的今天
            </span>
            <span className="font-mono tabular-nums">{filteredEvents.length} 則</span>
          </div>
          <div className="mt-1.5 text-sm font-serif font-bold text-neutral-900 dark:text-neutral-100">
            全年事件與紀錄時間軸
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab(activeTab === 'dyk' ? 'all' : 'dyk')}
          className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
            activeTab === 'dyk'
              ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 dark:border-blue-500'
              : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d] hover:border-neutral-300 dark:hover:border-neutral-700'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <HelpCircle className="w-3.5 h-3.5" />
              你知道嗎？
            </span>
            <span className="font-mono tabular-nums">{filteredDyk.length} 則</span>
          </div>
          <div className="mt-1.5 text-sm font-serif font-bold text-neutral-900 dark:text-neutral-100">
            精選事實與考證整理
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab(activeTab === 'numbers' ? 'all' : 'numbers')}
          className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
            activeTab === 'numbers'
              ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 dark:border-blue-500'
              : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d] hover:border-neutral-300 dark:hover:border-neutral-700'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <BarChart3 className="w-3.5 h-3.5" />
              關鍵數字檔案
            </span>
            <span className="font-mono tabular-nums">{filteredStats.length} 筆</span>
          </div>
          <div className="mt-1.5 text-sm font-serif font-bold text-neutral-900 dark:text-neutral-100">
            量化指標與文獻數據
          </div>
        </button>
      </section>

      {/* Section 1: 歷史上的今天 – 全年事件與紀錄時間軸 */}
      {showHistory && (
        <section
          aria-labelledby="section-history-heading"
          className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <h2
                id="section-history-heading"
                className="text-lg sm:text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2"
              >
                <Calendar className="w-5 h-5 text-neutral-400 shrink-0" />
                <span>歷史上的今天 · 全年事件與紀錄時間軸</span>
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 tabular-nums">
                依月份與日期排序，共 {filteredEvents.length} 則事件
              </p>
            </div>

            <div className="flex flex-wrap gap-1">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
                const hasEvents = groupedMonths.some((g) => g.month === m);
                return (
                  <button
                    key={m}
                    onClick={() => scrollToMonth(m)}
                    disabled={!hasEvents}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded transition-colors cursor-pointer tabular-nums whitespace-nowrap shrink-0 ${
                      hasEvents
                        ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-neutral-700'
                        : 'bg-neutral-50 dark:bg-neutral-900/50 text-neutral-300 dark:text-neutral-700 cursor-not-allowed'
                    }`}
                  >
                    {m}月
                  </button>
                );
              })}
            </div>
          </div>

          {groupedMonths.length === 0 ? (
            <div className="py-10 text-center text-neutral-500 dark:text-neutral-400 space-y-1.5">
              <Clock className="w-8 h-8 mx-auto text-neutral-300 dark:text-neutral-600 mb-2" />
              <p className="text-sm font-medium">
                {allHistoryEvents.length === 0
                  ? '目前尚未收錄歷史時間軸事件'
                  : '查無符合條件的歷史事件'}
              </p>
              <p className="text-xs text-neutral-400">
                {allHistoryEvents.length === 0
                  ? '待新條目建檔後將依月份與日期自動彙整於此'
                  : '請嘗試更改搜尋關鍵字或分類篩選'}
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {groupedMonths.map((group) => (
                <div
                  key={group.month}
                  id={`month-anchor-${group.month}`}
                  className="scroll-mt-20 space-y-4"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center font-serif font-bold text-xs tabular-nums">
                        {group.month}
                      </span>
                      <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100">
                        {group.month} 月份事件檔案
                      </h3>
                    </div>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                      {group.eventsCount} 則
                    </span>
                  </div>

                  <div className="space-y-6 pl-4 border-l border-neutral-200 dark:border-neutral-800 ml-3">
                    {group.days.map((dayGroup) => {
                      const isToday = dayGroup.monthDay === todayKey;
                      return (
                        <div key={dayGroup.monthDay} className="relative space-y-3">
                          <div className="flex items-baseline gap-2 tabular-nums">
                            <span className="text-sm sm:text-base font-serif font-bold text-neutral-900 dark:text-neutral-100">
                              {group.month}月{dayGroup.day}日
                            </span>
                            {isToday && (
                              <span className="text-xs font-medium text-blue-700 dark:text-blue-400">
                                · 今日發生
                              </span>
                            )}
                          </div>

                          <div className="space-y-3">
                            {dayGroup.events.map((event, eventIdx) => {
                              const article = articleMap.get(event.articleId);
                              const isExpanded =
                                expandedArticleId === `${event.articleId}-${event.date}`;

                              return (
                                <div
                                  key={`${event.articleId}-${event.date}-${eventIdx}`}
                                  className="border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 bg-neutral-50/40 dark:bg-[#101418] space-y-2.5"
                                >
                                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                                    <span className="font-mono font-medium text-neutral-700 dark:text-neutral-300">
                                      {formatEventDate(event.date)}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>{event.category}</span>
                                    <span aria-hidden="true">·</span>
                                    <span>條目：{event.articleTitle}</span>
                                  </div>

                                  <h4 className="text-sm sm:text-base font-serif font-semibold text-neutral-900 dark:text-neutral-100 leading-snug">
                                    {event.title}
                                  </h4>

                                  <div className="pt-2 border-t border-neutral-200/60 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-2">
                                    <button
                                      onClick={() =>
                                        toggleExpand(`${event.articleId}-${event.date}`, event.articleId)
                                      }
                                      className="text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 transition-colors cursor-pointer"
                                    >
                                      {isExpanded ? (
                                        <>
                                          <ChevronDown className="w-3.5 h-3.5" />
                                          <span>收起預覽</span>
                                        </>
                                      ) : (
                                        <>
                                          <Eye className="w-3.5 h-3.5" />
                                          <span>快速預覽</span>
                                        </>
                                      )}
                                    </button>

                                    <button
                                      onClick={() => onSelectArticle(event.articleId)}
                                      className="text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                                    >
                                      <span>閱讀完整條目</span>
                                      <ArrowUpRight className="w-3.5 h-3.5" />
                                    </button>
                                  </div>

                                  {isExpanded && article && (
                                    <div className="mt-2 pt-3 border-t border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm">
                                      {previewMarkdown[event.articleId] ? (
                                        <MarkdownRenderer
                                          content={previewMarkdown[event.articleId]}
                                          skipFirstH1={true}
                                        />
                                      ) : (
                                        <p className="text-neutral-500 dark:text-neutral-400">載入預覽中…</p>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Section 2: 你知道嗎？ – 精選事實與考證整理 */}
      {showDyk && (
        <section
          aria-labelledby="section-dyk-heading"
          className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <h2
                id="section-dyk-heading"
                className="text-lg sm:text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2"
              >
                <HelpCircle className="w-5 h-5 text-neutral-400 shrink-0" />
                <span>你知道嗎？ · 精選事實與考證整理</span>
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 tabular-nums">
                收錄各條目之核心查證事實，共 {filteredDyk.length} 則
              </p>
            </div>
          </div>

          {filteredDyk.length === 0 ? (
            <div className="py-10 text-center text-neutral-500 dark:text-neutral-400 text-sm">
              {didYouKnowData.length === 0
                ? '目前尚未收錄精選事實與考證整理項目。'
                : `查無符合「${searchQuery}」的事實考證項目`}
            </div>
          ) : (
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
              {filteredDyk.map((item, idx) => {
                const article = articleMap.get(item.articleId);
                return (
                  <div
                    key={idx}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <span className="font-mono tabular-nums text-xs text-neutral-400 font-medium shrink-0 pt-0.5">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <p className="text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
                        <InlineMarkdown
                          content={item.fact}
                          onNavigateInternalLink={onSelectArticle}
                        />
                      </p>
                    </div>
                    {article && (
                      <button
                        onClick={() => onSelectArticle(article.id)}
                        className="shrink-0 self-end sm:self-center text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>詳見「{article.title}」</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Section 3: 關鍵數字檔案 – 量化指標與文獻數據 */}
      {showNumbers && (
        <section
          aria-labelledby="section-numbers-heading"
          className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <h2
                id="section-numbers-heading"
                className="text-lg sm:text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2"
              >
                <BarChart3 className="w-5 h-5 text-neutral-400 shrink-0" />
                <span>關鍵數字檔案 · 量化指標與文獻數據</span>
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 tabular-nums">
                彙整可查證之重要量化統計與文獻數據，共 {filteredStats.length} 筆
              </p>
            </div>
          </div>

          {filteredStats.length === 0 ? (
            <div className="py-10 text-center text-neutral-500 dark:text-neutral-400 text-sm">
              {statsData.length === 0
                ? '目前尚未收錄量化指標與文獻數據檔案。'
                : `查無符合「${searchQuery}」的關鍵數字`}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStats.map((item, idx) => {
                const article = articleMap.get(item.articleId);
                return (
                  <button
                    key={idx}
                    onClick={() => onSelectArticle(item.articleId)}
                    className="text-left p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50/40 dark:bg-[#101418] transition-colors group flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="text-2xl font-serif font-bold text-blue-700 dark:text-blue-400 font-mono tabular-nums tracking-tight">
                        {item.value}
                      </div>
                      <div className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 mt-2 font-medium leading-snug">
                        {item.label}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-neutral-200/70 dark:border-neutral-800/80 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors w-full">
                      <span>條目：{article ? article.title : item.articleId}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
