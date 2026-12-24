import React from 'react';

/**
 * 條目載入骨架屏：先用輕量索引的標題、摘要與分類撐起版面，
 * 全文 chunk 到達後無縫換成條目本體，避免空白與版面跳動。
 */
export function ArticleSkeleton({
  title,
  excerpt,
  categories,
}: {
  title?: string;
  excerpt?: string;
  categories?: string[];
}) {
  const line = (w: string, delay = '0ms') => (
    <div
      className="skeleton-shimmer h-[15px] rounded-[3px]"
      style={{ width: w, animationDelay: delay }}
    />
  );
  return (
    <div className="relative" role="status" aria-busy="true" aria-label="條目載入中">
      {/* 頂部進度光條 */}
      <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-neutral-200/70 dark:bg-neutral-800">
        <div className="skeleton-progress h-full w-1/3 bg-gradient-to-r from-transparent via-[#b08d3e] to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16 animate-[skeleton-fade_0.45s_ease-out]">
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 mb-4">
            <span className="text-xs text-neutral-500 dark:text-neutral-400">分類：</span>
            {categories.map((cat) => (
              <span
                key={cat}
                className="inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/60 px-2.5 py-1 text-xs text-neutral-700 dark:text-neutral-200"
              >
                {cat.split('/').join(' › ')}
              </span>
            ))}
          </div>
        )}

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight">
          {title || '阿卡西百科'}
        </h1>
        <div className="mt-4 h-px bg-gradient-to-r from-[#b08d3e]/70 via-neutral-300 dark:via-neutral-700 to-transparent" />

        {excerpt && (
          <p className="mt-5 text-[15px] leading-7 text-neutral-600 dark:text-neutral-300 font-serif">
            {excerpt}
          </p>
        )}

        <div className="mt-8 flex gap-8">
          <div className="flex-1 min-w-0 space-y-3.5" aria-hidden="true">
            {line('96%')}
            {line('100%', '90ms')}
            {line('88%', '180ms')}
            {line('100%', '270ms')}
            {line('72%', '360ms')}
            <div className="pt-5 space-y-3.5">
              <div className="skeleton-shimmer h-5 w-36 rounded-[3px]" />
              {line('100%', '120ms')}
              {line('94%', '210ms')}
              {line('100%', '300ms')}
              {line('64%', '390ms')}
            </div>
          </div>

          <aside
            aria-hidden="true"
            className="hidden md:block w-60 shrink-0 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#14181d] p-4 space-y-3 self-start"
          >
            <div className="skeleton-shimmer h-36 w-full rounded-[3px]" />
            <div className="skeleton-shimmer h-4 w-1/2 mx-auto rounded-[3px]" style={{ animationDelay: '150ms' }} />
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex justify-between gap-3 pt-1">
                <div className="skeleton-shimmer h-3 w-14 rounded-[3px]" style={{ animationDelay: `${i * 110}ms` }} />
                <div className="skeleton-shimmer h-3 w-24 rounded-[3px]" style={{ animationDelay: `${i * 110 + 60}ms` }} />
              </div>
            ))}
          </aside>
        </div>

        {categories && categories.length > 0 && (
          <nav
            aria-label="本條目所屬分類"
            className="mt-10 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#14181d] px-4 py-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400"
          >
            <span className="font-medium text-neutral-800 dark:text-neutral-200">
              本條目屬於 {categories.length} 個分類：
            </span>
            {categories.map((cat, i) => (
              <span key={cat}>
                {i > 0 && <span className="mx-1 text-neutral-300 dark:text-neutral-600">|</span>}
                <span className="text-[#0645ad] dark:text-[#6b9eff]">{cat.split('/').at(-1)}</span>
              </span>
            ))}
          </nav>
        )}

        <p className="mt-10 flex items-center gap-2 text-xs tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#b08d3e] animate-pulse" />
          正在翻開條目
        </p>
      </div>
    </div>
  );
}

/** 非條目頁面的通用載入骨架 */
export function PageSkeleton() {
  return (
    <div className="relative" role="status" aria-busy="true" aria-label="頁面載入中">
      <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-neutral-200/70 dark:bg-neutral-800">
        <div className="skeleton-progress h-full w-1/3 bg-gradient-to-r from-transparent via-[#b08d3e] to-transparent" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16 space-y-4 animate-[skeleton-fade_0.45s_ease-out]" aria-hidden="true">
        <div className="skeleton-shimmer h-9 w-64 max-w-full rounded-[3px]" />
        <div className="h-px bg-gradient-to-r from-[#b08d3e]/70 via-neutral-300 dark:via-neutral-700 to-transparent" />
        {[100, 94, 100, 86, 100, 70].map((w, i) => (
          <div
            key={i}
            className="skeleton-shimmer h-[15px] rounded-[3px]"
            style={{ width: `${w}%`, animationDelay: `${i * 90}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
