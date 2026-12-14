import React from 'react';
import { Scale, ShieldAlert, ShieldCheck, ArrowRight } from 'lucide-react';

interface EditorialStanceSectionProps {
  compact?: boolean;
  onNavigateAbout?: () => void;
}

export function EditorialStanceSection({
  compact = false,
  onNavigateAbout,
}: EditorialStanceSectionProps) {
  return (
    <section
      aria-labelledby="editorial-stance-heading"
      className="bg-white dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-800">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400 tracking-wide">
            編輯核心立場 · 拒絕各打五十大板
          </div>
          <h2
            id="editorial-stance-heading"
            className="font-serif font-bold text-xl sm:text-2xl text-neutral-900 dark:text-neutral-50 tracking-tight"
          >
            根據事實與客觀規範：堅守「真中立」，拒絕「假平衡」
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
            阿卡西百科收錄多元內容與自由民主價值觀。我們不採取「各打五十大板」的機械式平衡，而是依據可查證之客觀事實、權力結構與基本人權規範，明確區分越線施壓者與承受侵害者。
          </p>
        </div>

        {compact && onNavigateAbout && (
          <button
            onClick={onNavigateAbout}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>閱讀完整立場宣言</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Side-by-side comparison + visual diagrams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: 假中立 */}
        <article className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#101418] p-5 sm:p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-serif font-bold text-base sm:text-lg">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <h3>假中立（和稀泥／假平衡）</h3>
              </div>
              <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                錯誤示範
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              把衝突簡化成「A 和 B 都有錯」，只看表面交集或要求雙方各退一步，完全忽略不對等的權力落差與實質侵害，實質上等同於縱容強權或越界者得利。
            </p>
          </div>

          {/* Diagram: False Neutrality */}
          <div className="pt-2">
            <svg
              viewBox="0 0 420 155"
              role="img"
              aria-label="假中立示意圖：忽略底線，要求A與B各退一步"
              className="w-full h-auto rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d]"
            >
              {/* Faint original baseline (ignored) */}
              <line
                x1="210"
                y1="16"
                x2="210"
                y2="138"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="text-neutral-300 dark:text-neutral-700"
              />
              <text
                x="210"
                y="14"
                textAnchor="middle"
                className="fill-neutral-400 dark:fill-neutral-500 text-[10px]"
              >
                被忽略的底線
              </text>

              {/* A crossing deeply into B's zone */}
              <rect
                x="24"
                y="46"
                width="268"
                height="44"
                rx="6"
                className="fill-rose-500/15 stroke-rose-600/60 dark:fill-rose-500/20 dark:stroke-rose-400/60"
                strokeWidth="1.5"
              />
              <text
                x="110"
                y="65"
                textAnchor="middle"
                className="fill-rose-700 dark:fill-rose-300 text-[12px] font-bold"
              >
                A（越線擴張壓迫）
              </text>
              <text
                x="110"
                y="81"
                textAnchor="middle"
                className="fill-rose-600/80 dark:fill-rose-300/80 text-[10px]"
              >
                侵害他方領域
              </text>

              {/* B pushed back */}
              <rect
                x="248"
                y="46"
                width="148"
                height="44"
                rx="6"
                className="fill-sky-500/15 stroke-sky-600/60 dark:fill-sky-500/20 dark:stroke-sky-400/60"
                strokeWidth="1.5"
              />
              <text
                x="336"
                y="65"
                textAnchor="middle"
                className="fill-sky-700 dark:fill-sky-300 text-[12px] font-bold"
              >
                B（受壓迫方）
              </text>
              <text
                x="336"
                y="81"
                textAnchor="middle"
                className="fill-sky-600/80 dark:fill-sky-300/80 text-[10px]"
              >
                被迫讓出空間
              </text>

              {/* Overlap Compromise Line */}
              <line
                x1="270"
                y1="34"
                x2="270"
                y2="104"
                stroke="currentColor"
                strokeWidth="2"
                className="text-amber-600 dark:text-amber-400"
              />
              <text
                x="270"
                y="119"
                textAnchor="middle"
                className="fill-amber-700 dark:fill-amber-400 text-[11px] font-semibold"
              >
                假平衡折衷點：「A 與 B 各退一步」
              </text>
              <text
                x="270"
                y="135"
                textAnchor="middle"
                className="fill-neutral-500 dark:fill-neutral-400 text-[10px]"
              >
                結果：B 的底線持續被侵蝕，A 依然越線獲利
              </text>
            </svg>
          </div>
        </article>

        {/* Card 2: 真中立 */}
        <article className="rounded-xl border border-blue-200 dark:border-blue-900/70 bg-blue-50/40 dark:bg-blue-950/15 p-5 sm:p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-serif font-bold text-base sm:text-lg">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <h3>真中立（守底線／按規範）</h3>
              </div>
              <span className="text-[11px] font-mono text-blue-700 dark:text-blue-400 whitespace-nowrap font-medium">
                本站準則
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              主張存在不可跨越的客觀底線（圖中虛線）；當 A 越線壓迫 B 時，必須明確指出越線事實，要求 A 退回底線之外，才算真正回到正軌。
            </p>
          </div>

          {/* Diagram: True Neutrality */}
          <div className="pt-2">
            <svg
              viewBox="0 0 420 155"
              role="img"
              aria-label="真中立示意圖：堅守不可跨越的虛線底線，要求越線的A退回底線外"
              className="w-full h-auto rounded-lg border border-blue-200/80 dark:border-blue-900/60 bg-white dark:bg-[#14181d]"
            >
              {/* Strict Dashed Baseline */}
              <line
                x1="210"
                y1="20"
                x2="210"
                y2="132"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                className="text-blue-700 dark:text-sky-400"
              />
              <text
                x="210"
                y="14"
                textAnchor="middle"
                className="fill-blue-700 dark:fill-sky-400 text-[11px] font-bold"
              >
                不可跨越的底線（虛線／規範）
              </text>

              {/* A original overreach (faded) */}
              <rect
                x="210"
                y="46"
                width="82"
                height="44"
                rx="4"
                strokeDasharray="3 3"
                className="fill-rose-500/10 stroke-rose-400/60"
                strokeWidth="1.2"
              />

              {/* A pushed back outside dashed line */}
              <rect
                x="24"
                y="46"
                width="178"
                height="44"
                rx="6"
                className="fill-rose-500/15 stroke-rose-600/70 dark:fill-rose-500/20 dark:stroke-rose-400/70"
                strokeWidth="1.5"
              />
              <text
                x="113"
                y="65"
                textAnchor="middle"
                className="fill-rose-700 dark:fill-rose-300 text-[12px] font-bold"
              >
                A 退回底線外
              </text>
              <text
                x="113"
                y="81"
                textAnchor="middle"
                className="fill-rose-600/80 dark:fill-rose-300/80 text-[10px]"
              >
                停止越界侵害
              </text>

              {/* Retreat Arrow for A */}
              <path
                d="M 284 36 L 218 36"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-rose-600 dark:text-rose-400"
              />
              <path
                d="M 224 31 L 216 36 L 224 41"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-rose-600 dark:text-rose-400"
              />
              <text
                x="252"
                y="31"
                textAnchor="middle"
                className="fill-rose-600 dark:fill-rose-400 text-[10px] font-semibold"
              >
                要求 A 退回
              </text>

              {/* B protected inside boundary */}
              <rect
                x="218"
                y="46"
                width="178"
                height="44"
                rx="6"
                className="fill-sky-500/15 stroke-sky-600/70 dark:fill-sky-500/20 dark:stroke-sky-400/70"
                strokeWidth="1.5"
              />
              <text
                x="307"
                y="65"
                textAnchor="middle"
                className="fill-sky-700 dark:fill-sky-300 text-[12px] font-bold"
              >
                B（受保護之權利領域）
              </text>
              <text
                x="307"
                y="81"
                textAnchor="middle"
                className="fill-sky-600/80 dark:fill-sky-300/80 text-[10px]"
              >
                守住合理界線與尊嚴
              </text>

              <text
                x="210"
                y="146"
                textAnchor="middle"
                className="fill-blue-800 dark:fill-sky-300 text-[10px] font-medium"
              >
                正軌：惟有越線者 A 退回虛線之外，衝突才算回歸客觀規範
              </text>
            </svg>
          </div>
        </article>
      </div>

      {/* Role & Boundary Definitions */}
      <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-4">
          <Scale className="w-4 h-4 shrink-0" />
          <span>名詞與權力關係界定</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="space-y-1.5">
            <div className="font-serif font-bold text-sm sm:text-base text-rose-700 dark:text-rose-400">
              A · 掌握強勢權力或越線壓迫方
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              指中共等獨裁政權與其支持者、具結構性優勢的大不良企業等。當其動用國家機器、暴力脅迫或市場壟斷跨越規範底線時，不應被美化為單純「雙方各有立場」。
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="font-serif font-bold text-sm sm:text-base text-sky-700 dark:text-sky-400">
              B · 承受壓迫與捍衛權利方
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              指一般民眾與消費者支持者、社會弱勢群體、台派及反共者等。要求承受侵害的一方「再退一步」來換取表面和諧，並非中立，而是對不正義的二次傷害。
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="font-serif font-bold text-sm sm:text-base text-blue-700 dark:text-blue-400">
              虛線 · 不可跨越的事實與規範底線
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              涵蓋可驗證之客觀事實、自由民主憲政秩序、基本人權、主權與法治準則。所有條目皆依此底線進行事實查證與比例陳述，不和稀泥、不製造虛假對等。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
