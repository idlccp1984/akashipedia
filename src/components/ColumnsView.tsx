import React, { useState } from 'react';
import { topicColumns } from '../data/columns';
import { articles } from '../data/articles';
import {
  BookMarked,
  ArrowLeft,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';

interface ColumnsViewProps {
  onSelectArticle: (articleId: string) => void;
  onNavigateHome: () => void;
  initialColumnId?: string;
}

export function ColumnsView({
  onSelectArticle,
  onNavigateHome,
  initialColumnId,
}: ColumnsViewProps) {
  const [selectedColumnId, setSelectedColumnId] = useState<string>('all');

  const articleMap = React.useMemo(() => new Map(articles.map((a) => [a.id, a])), []);

  React.useEffect(() => {
    if (initialColumnId && initialColumnId !== 'all') {
      const scrollTarget = () => {
        const el =
          document.getElementById(`column-${initialColumnId}`) ||
          document.getElementById(initialColumnId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      const timer = setTimeout(scrollTarget, 100);
      return () => clearTimeout(timer);
    }
  }, [initialColumnId]);

  const displayedColumns =
    selectedColumnId === 'all'
      ? topicColumns
      : topicColumns.filter((col) => col.id === selectedColumnId);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 pb-5 sm:pb-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors mb-2.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回百科首頁</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/30">
              <BookMarked className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
                議題專欄彙整特刊
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                梳理核心脈絡 · 主題專欄深度閱讀動線
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Guide Banner */}
      <div className="bg-neutral-50 dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <strong className="text-neutral-900 dark:text-neutral-100 font-semibold block mb-1">
          專欄閱讀動線
        </strong>
        阿卡西百科將收錄的 <span className="tabular-nums font-medium">{articles.length}</span> 篇條目依議題脈絡彙整為專題專欄，提供背景導讀與關聯條目串連。
      </div>

      {topicColumns.length === 0 ? (
        <div className="py-14 text-center border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#14181d] space-y-3">
          <BookMarked className="w-9 h-9 mx-auto text-neutral-300 dark:text-neutral-600" />
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            目前尚未建立任何議題專欄。
          </p>
          <button
            onClick={onNavigateHome}
            className="px-4 py-1.5 text-xs font-medium rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 cursor-pointer"
          >
            返回首頁
          </button>
        </div>
      ) : (
        <>
          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setSelectedColumnId('all')}
              className={`whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors border cursor-pointer tabular-nums ${
                selectedColumnId === 'all'
                  ? 'bg-neutral-900 text-white border-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 dark:border-neutral-100 font-semibold'
                  : 'bg-white dark:bg-[#14181e] text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              全部專欄 ({topicColumns.length})
            </button>
            {topicColumns.map((col) => (
              <button
                key={col.id}
                onClick={() => setSelectedColumnId(col.id)}
                className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border flex items-center gap-1.5 cursor-pointer ${
                  selectedColumnId === col.id
                    ? 'bg-blue-700 text-white border-blue-700 font-semibold'
                    : 'bg-white dark:bg-[#14181e] text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <span>{col.icon}</span>
                <span>{col.title.replace('專欄', '')}</span>
              </button>
            ))}
          </div>

          {/* Columns List */}
          <div className="space-y-8 sm:space-y-10">
            {displayedColumns.map((col, idx) => {
              const colArticles = col.articleIds
                .map((id) => articleMap.get(id))
                .filter((a): a is typeof articles[0] => Boolean(a));

              return (
                <section
                  key={col.id}
                  id={`column-${col.id}`}
                  className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-8 shadow-xs space-y-6 scroll-mt-20"
                >
                  <div className="border-b border-neutral-100 dark:border-neutral-800 pb-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs text-neutral-500 dark:text-neutral-400 font-mono tabular-nums">
                      <span>
                        {col.badge} · 專題 0{idx + 1}
                      </span>
                      <span>收錄 {colArticles.length} 篇核心條目</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-50 flex items-center gap-2.5">
                      <span className="text-2xl">{col.icon}</span>
                      <span>{col.title}</span>
                    </h2>
                    <div className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                      {col.subtitle}
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans">
                      {col.lead}
                    </p>
                  </div>

                  {col.coreQuestions && col.coreQuestions.length > 0 && (
                    <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-700/80 space-y-2">
                      <div className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                        <span>本專題核心探討焦點：</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-300 pl-4 list-disc">
                        {col.coreQuestions.map((q, qIdx) => (
                          <li key={qIdx} className="leading-relaxed">
                            {q}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                      專題系列條目導覽（共 {colArticles.length} 篇）：
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {colArticles.map((art) => (
                        <button
                          key={art.id}
                          onClick={() => onSelectArticle(art.id)}
                          className="text-left p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-blue-400 dark:hover:border-blue-500 bg-neutral-50/50 dark:bg-neutral-800/30 hover:bg-white dark:hover:bg-neutral-800 transition-all flex items-start gap-3 group cursor-pointer shadow-2xs"
                        >
                          <span className="text-xl shrink-0 mt-0.5">{art.icon}</span>
                          <div className="min-w-0 flex-1">
                            <div className="font-serif font-bold text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate flex items-center justify-between">
                              <span>{art.title}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-neutral-300 group-hover:translate-x-0.5 group-hover:text-blue-500 transition-all" />
                            </div>
                            <div className="text-[11px] text-neutral-400 font-mono tabular-nums mt-0.5">
                              {art.category} · {art.date}
                            </div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 mt-1">
                              {art.excerpt}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
