import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** 回到頂部：捲動超過一屏後出現在右下角。 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="回到頂部"
      title="回到頂部"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 rounded-full bg-neutral-900/90 dark:bg-neutral-100/90 text-white dark:text-neutral-900 pl-3 pr-3.5 py-2.5 text-xs font-medium shadow-lg backdrop-blur hover:bg-neutral-900 dark:hover:bg-neutral-100 active:scale-95 transition-all cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" />
      <span>頂部</span>
    </button>
  );
}
