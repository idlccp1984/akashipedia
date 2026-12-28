import React from 'react';

/**
 * 條目載入骨架屏：版面與一般條目頁面相同
 * （標題、導言、資訊框與分類膠囊、目錄、正文、參考資料），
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
  const categoryLeaves = (categories || []).map(
    (cat) => cat.split('/').at(-1) || cat
  );
  return (
    <article className="w-full relative" role="status" aria-busy="true" aria-label="條目載入中">
      <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-neutral-200/70 dark:bg-neutral-800">
        <div className="skeleton-progress h-full w-1/3 bg-gradient-to-r from-transparent via-[#b08d3e] to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 animate-[skeleton-fade_0.45s_ease-out]">
        <header className="border-b border-neutral-200 dark:border-neutral-800 pb-5 mb-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight text-balance">
            {title || '阿卡西百科'}
          </h1>
        </header>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-8 sm:pb-10 animate-[skeleton-fade_0.45s_ease-out]">
        {excerpt ? (
          <p className="font-serif text-base text-neutral-800 dark:text-neutral-200 leading-relaxed">
            {excerpt}
          </p>
        ) : (
          <div className="space-y-3.5" aria-hidden="true">
            {line('100%')}
            {line('96%', '90ms')}
            {line('88%', '180ms')}
          </div>
        )}

        <aside aria-hidden="true" className="infobox-box my-6 font-sans">
          <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800">
            <div className="skeleton-shimmer h-4 w-32 rounded-[3px]" />
          </div>
          <div className="pt-1 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
            <dl className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-x-8">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="flex items-baseline gap-3 py-2 border-b border-dotted border-neutral-200 dark:border-neutral-800"
                >
                  <div
                    className="skeleton-shimmer h-3 w-16 shrink-0 rounded-[3px]"
                    style={{ animationDelay: `${i * 110}ms` }}
                  />
                  <div
                    className="skeleton-shimmer h-3 flex-1 rounded-[3px]"
                    style={{ animationDelay: `${i * 110 + 60}ms` }}
                  />
                </div>
              ))}
            </dl>
            <figure className="order-first sm:order-none sm:w-44 shrink-0 pt-2 text-center space-y-1.5">
              <div className="skeleton-shimmer h-36 w-full rounded-[3px]" />
              <div
                className="skeleton-shimmer h-3 w-1/2 mx-auto rounded-[3px]"
                style={{ animationDelay: '150ms' }}
              />
            </figure>
          </div>
          {categoryLeaves.length > 0 && (
            <ul aria-label="條目分類" className="mt-4 flex flex-wrap gap-2 m-0 p-0 list-none">
              {categoryLeaves.map((leaf) => (
                <li
                  key={leaf}
                  className="inline-flex items-center gap-1 rounded-full bg-neutral-100 dark:bg-neutral-800/80 px-3.5 py-1.5 text-[13px] leading-none"
                >
                  <span className="font-medium text-neutral-800 dark:text-neutral-100">
                    {leaf}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </aside>

        <nav
          aria-hidden="true"
          className="my-6 p-4 rounded-xl bg-neutral-50 dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800"
        >
          <div className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100">
            目錄
          </div>
          <div className="mt-3 space-y-2.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-baseline gap-2">
                <div
                  className="skeleton-shimmer h-3 w-4 rounded-[3px]"
                  style={{ animationDelay: `${i * 110}ms` }}
                />
                <div
                  className="skeleton-shimmer h-3 rounded-[3px]"
                  style={{ width: `${38 - i * 5}%`, animationDelay: `${i * 110 + 60}ms` }}
                />
              </div>
            ))}
          </div>
        </nav>

        <div aria-hidden="true" className="space-y-3.5">
          <div className="skeleton-shimmer h-6 w-36 rounded-[3px]" />
          {line('100%', '90ms')}
          {line('94%', '180ms')}
          {line('100%', '270ms')}
          {line('72%', '360ms')}
          <div className="pt-5 space-y-3.5">
            <div className="skeleton-shimmer h-6 w-28 rounded-[3px]" />
            {line('100%', '120ms')}
            {line('88%', '210ms')}
            {line('64%', '300ms')}
          </div>
        </div>

        <section aria-hidden="true" className="mt-12 pt-6 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-3">
            參考資料
          </h2>
          <div className="space-y-2.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="skeleton-shimmer h-3 rounded-[3px]"
                style={{ width: `${82 - i * 12}%`, animationDelay: `${i * 110}ms` }}
              />
            ))}
          </div>
        </section>

        <p className="mt-10 flex items-center gap-2 text-xs tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#b08d3e] animate-pulse" />
          正在翻開條目
        </p>
      </div>
    </article>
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
