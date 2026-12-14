import React from 'react';
import { ArrowLeft, ShieldCheck, FileCheck2, BookOpen } from 'lucide-react';
import { articles } from '../data/articles';
import { EditorialStanceSection } from './EditorialStanceSection';

interface AboutViewProps {
  onNavigateHome: () => void;
  onNavigateColumns: (columnId?: string) => void;
  onRandomArticle: () => void;
}

export function AboutView({
  onNavigateHome,
}: AboutViewProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8 animate-in fade-in duration-300">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
        <button
          onClick={onNavigateHome}
          className="hover:text-neutral-900 dark:hover:text-neutral-100 flex items-center gap-1 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回百科首頁</span>
        </button>
        <span className="font-mono text-neutral-400">
          阿卡西百科 · 編輯立場與關於
        </span>
      </div>

      {/* Hero Header */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 pb-6 sm:pb-8">
        <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-2">
          關於本站與核心立場
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight">
          阿卡西百科
        </h1>
        <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
          收錄各種內容、秉持自由民主價值觀的線上百科全書。我們拒絕「各打五十大板」式的假平衡，堅持根據可查證事實與客觀規範底線記錄公共事務與歷史脈絡。
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-4 text-xs font-mono tabular-nums text-neutral-500 dark:text-neutral-400">
          <span>目前收錄 {articles.length} 篇條目</span>
          <span aria-hidden="true">·</span>
          <span>根據事實與客觀底線編纂</span>
        </div>
      </div>

      {/* Editorial Stance Manifesto & Diagram */}
      <EditorialStanceSection />

      {/* Section 2: 創立宗旨與紀錄方向 */}
      <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
          <span>創立宗旨與自由民主價值</span>
        </h2>
        <div className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-3 font-sans">
          <p>
            在威權資訊滲透、企業公關話術與社群演算法碎片化的環境下，公共討論常被迫陷入「雙方各說各話、兩邊都各打五十大板」的假中立陷阱，使真正越界施壓與侵害權益的行為遭到模糊化。
          </p>
          <p>
            <strong>阿卡西百科</strong>致力於建立一個以<strong>事實考證</strong>與<strong>自由民主價值觀</strong>為基石的知識典藏空間。我們不隨風向起舞，亦不為了呈現表面對等而犧牲是非底線；每一則收錄的條目，都應清楚還原脈絡、權力不對等關係與各方責任歸屬。
          </p>
        </div>
      </section>

      {/* Section 3: 編纂與查證規範 */}
      <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>事實與客觀規範三大準則</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2 pt-3 border-t border-neutral-200 dark:border-neutral-800">
            <div className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <span className="text-blue-600 dark:text-blue-400 font-mono text-base">01.</span>
              <span>真中立（守底線）</span>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
              堅持不可跨越的基本規範底線。面對權力壓迫或明確侵權事實，不以「雙方都有錯」和稀泥，而是要求越線一方回歸規範。
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-neutral-200 dark:border-neutral-800">
            <div className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <span className="text-emerald-600 dark:text-emerald-400 font-mono text-base">02.</span>
              <span>事實可查證</span>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
              所有事件陳述、時間軸與數據引用，皆須奠基於公開新聞報導、官方公報、司法裁判或具公信力之獨立調查報告。
            </p>
          </div>

          <div className="space-y-2 pt-3 border-t border-neutral-200 dark:border-neutral-800">
            <div className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <span className="text-amber-600 dark:text-amber-400 font-mono text-base">03.</span>
              <span>拒絕虛假對等</span>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
              區分威權宣傳與真實證據、區分強勢資本與弱勢群體，避免將未經證實的假訊息與實證紀錄置於同等權重。
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: 免責聲明與開放授權 */}
      <section className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2.5">
          <FileCheck2 className="w-5 h-5 text-neutral-500 shrink-0" />
          <span>免責聲明與開放授權</span>
        </h2>
        <div className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-2.5 font-sans">
          <p>
            本站引用之新聞報導、公開文獻與統計資料，版權均屬原作者或原始機構所有；本站依合理使用原則進行公共研究、歷史存證與教育推廣。
          </p>
          <p>
            文字內容遵循知識共享 署名-相同方式共享 4.0 協議 (CC BY-SA 4.0)，歡迎在遵守事實查證與自由民主規範下引用與交流。
          </p>
        </div>
      </section>
    </div>
  );
}
