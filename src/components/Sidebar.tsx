import React, { useEffect, useState } from 'react';
import {
  X,
  Home,
  Layers,
  FolderTree,
  ChevronRight,
  ChevronDown,
  Info,
  Shuffle,
  BookMarked,
} from 'lucide-react';
import { articles } from '../data/articles';
import {
  getTopLevelCategories,
  getArticlesInCategory,
} from '../data/categories';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentRoute: string;
  onNavigate: (route: string, param?: string) => void;
  onSelectArticle: (articleId: string) => void;
  onRandomArticle: () => void;
}

export function Sidebar({
  isOpen,
  onClose,
  currentRoute,
  onNavigate,
  onSelectArticle,
  onRandomArticle,
}: SidebarProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const topCategories = React.useMemo(() => getTopLevelCategories(), []);

  const navItems = [
    {
      id: 'home',
      label: '百科首頁',
      sublabel: '首頁總覽與核心立場宣言',
      icon: Home,
    },
    {
      id: 'about',
      label: '編輯立場與關於',
      sublabel: '真中立（守底線／按規範）核心準則',
      icon: Info,
    },
    {
      id: 'categories',
      label: '維基式分類索引',
      sublabel: topCategories.length > 0 ? `${topCategories.length} 個現存頂層分類` : '目前尚無現存分類',
      icon: FolderTree,
    },
    {
      id: 'columns',
      label: '議題專欄特刊',
      sublabel: '主題專欄深度閱讀動線',
      icon: BookMarked,
    },
    {
      id: 'archive',
      label: '事實檔案與時間軸',
      sublabel: '歷史上的今天 · 你知道嗎 · 關鍵數字檔案',
      icon: Layers,
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 left-0 max-w-full flex">
        <aside className="w-80 sm:w-96 bg-white dark:bg-[#12161b] text-neutral-900 dark:text-neutral-100 shadow-2xl flex flex-col border-r border-neutral-200 dark:border-neutral-800">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
            <div>
              <div className="font-serif font-bold text-base tracking-tight leading-none text-neutral-900 dark:text-neutral-50">
                阿卡西百科
              </div>
              <div className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 tabular-nums">
                自由民主價值與事實考證百科 · {articles.length} 篇條目
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="關閉目錄"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 space-y-6">
            {articles.length > 0 && (
              <button
                onClick={() => {
                  onRandomArticle();
                  onClose();
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-100 text-xs font-medium flex items-center justify-between transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Shuffle className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
                  <span>隨機漫遊一篇條目</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
              </button>
            )}

            <div>
              <div className="text-[11px] font-semibold text-neutral-400 px-2 mb-1.5">
                導覽目錄
              </div>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentRoute === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        onClose();
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between group cursor-pointer ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-semibold border border-blue-200 dark:border-blue-900'
                          : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/80'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 text-neutral-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="font-medium truncate">{item.label}</div>
                          <div className="text-[10px] text-neutral-400 font-normal truncate">
                            {item.sublabel}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-neutral-300 shrink-0" />
                    </button>
                  );
                })}
              </nav>
            </div>

            <div>
              <div className="text-[11px] font-semibold text-neutral-400 px-2 mb-2 flex items-center justify-between tabular-nums">
                <span>現存分類速覽 ({topCategories.length})</span>
                <button
                  onClick={() => {
                    onNavigate('categories');
                    onClose();
                  }}
                  className="text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  總分類 →
                </button>
              </div>

              {topCategories.length === 0 ? (
                <div className="px-3 py-3 rounded-xl border border-neutral-200 dark:border-neutral-800/80 text-[11px] text-neutral-500 dark:text-neutral-400">
                  目前尚無任何現存分類（新增條目並標註分類後即會自動索引顯示）。
                </div>
              ) : (
                <div className="space-y-1.5">
                  {topCategories.map((catNode) => {
                    const isExpanded = expandedCategory === catNode.name;
                    const catArticles = getArticlesInCategory(catNode.name, articles, true);
                    return (
                      <div
                        key={catNode.id}
                        className="rounded-xl border border-neutral-200 dark:border-neutral-800/80 overflow-hidden"
                      >
                        <button
                          onClick={() =>
                            setExpandedCategory(isExpanded ? null : catNode.name)
                          }
                          className="w-full text-left px-3 py-2 text-xs flex items-center justify-between bg-neutral-50 dark:bg-neutral-800/40 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2 font-medium text-neutral-800 dark:text-neutral-200">
                            <span>{catNode.name}</span>
                            <span className="text-[11px] text-neutral-400 font-mono tabular-nums">
                              ({catArticles.length})
                            </span>
                          </div>
                          {isExpanded ? (
                            <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="px-2 py-1.5 bg-white dark:bg-[#12161b] space-y-0.5 max-h-56 overflow-y-auto">
                            <button
                              onClick={() => {
                                onNavigate('categories', catNode.name);
                                onClose();
                              }}
                              className="w-full text-left px-2 py-1.5 rounded text-[11px] font-medium text-blue-700 dark:text-blue-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                            >
                              瀏覽「{catNode.name}」分類頁 →
                            </button>

                            {catNode.subcategories.map((subName) => (
                              <button
                                key={subName}
                                onClick={() => {
                                  onNavigate('categories', subName);
                                  onClose();
                                }}
                                className="w-full text-left px-2 py-1 rounded text-xs text-neutral-600 dark:text-neutral-300 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center justify-between cursor-pointer"
                              >
                                <span className="truncate">└ {subName}</span>
                                <span className="text-[10px] font-mono tabular-nums text-neutral-400">
                                  {getArticlesInCategory(subName, articles, true).length}
                                </span>
                              </button>
                            ))}

                            {catArticles.map((art) => (
                              <button
                                key={art.id}
                                onClick={() => {
                                  onSelectArticle(art.id);
                                  onClose();
                                }}
                                className="w-full text-left px-2 py-1.5 rounded text-xs text-neutral-600 dark:text-neutral-300 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center gap-2 cursor-pointer"
                              >
                                <span className="text-xs shrink-0">{art.icon}</span>
                                <span className="truncate">{art.title}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Footer Editorial Principles */}
          <div className="p-3.5 sm:p-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 text-[11px] text-neutral-500 dark:text-neutral-400 space-y-1">
            <div className="font-semibold text-neutral-700 dark:text-neutral-300">
              阿卡西百科編輯立場
            </div>
            <p className="text-[10px] leading-relaxed">
              根據事實與客觀規範 · 拒絕假平衡 · 堅守真中立底線
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
