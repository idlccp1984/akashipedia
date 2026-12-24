import React from 'react';

interface FooterProps {
  onNavigate: (route: string, param?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#101418] mt-16 py-10 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-neutral-900 dark:text-neutral-100 text-sm whitespace-nowrap shrink-0">
              阿卡西百科<span className="ml-1.5 align-middle rounded-full bg-amber-100 dark:bg-amber-500/15 px-1.5 py-0.5 font-sans text-[10px] font-semibold leading-none text-amber-800 dark:text-amber-300">測試版</span>
            </span>
            <span className="text-xs text-neutral-400">· 收錄多元內容與自由民主價值觀的線上百科</span>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              首頁
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors cursor-pointer font-medium text-blue-700 dark:text-blue-400 whitespace-nowrap shrink-0"
            >
              編輯立場
            </button>
            <button
              onClick={() => onNavigate('categories')}
              className="hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              維基分類索引
            </button>
            <button
              onClick={() => onNavigate('redlinks')}
              className="hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              紅鏈（待建立條目）
            </button>
            <button
              onClick={() => onNavigate('archive')}
              className="hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              事實檔案與時間軸
            </button>
            <button
              onClick={() => onNavigate('guide')}
              className="hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              如何增加條目
            </button>
            <button
              onClick={() => onNavigate('style-guide')}
              className="hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              格式手冊
            </button>
          </nav>
        </div>

        <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-400 space-y-1">
          <p>
            本站目前為測試版本，條目內容持續修訂與查證中。
          </p>
          <p>
            文字內容遵循知識共享 署名-相同方式共享 4.0 協議 (CC BY-SA 4.0)；所有引用之新聞與文獻來源版權歸原機構所有。
          </p>
          <p>
            本站秉持根據事實與客觀立場之真中立原則（守底線／按規範），拒絕忽略權力落差與實質侵害之假平衡。
          </p>
        </div>
      </div>
    </footer>
  );
}
