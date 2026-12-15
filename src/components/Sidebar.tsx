import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  X,
  Home,
  Layers,
  FolderTree,
  ChevronRight,
  ChevronDown,
  Info,
  Shuffle,
  Sun,
  Moon,
  Monitor,
  Type,
  ALargeSmall,
  Contrast,
  RotateCcw,
  LogIn,
  LogOut,
  AlignJustify,
  Cloud,
  SlidersHorizontal,
  FilePlus2,
  BookOpen,
  EyeOff,
  Link2Off,
} from 'lucide-react';
import { articles } from '../data/articles';
import {
  getTopLevelCategories,
  getArticlesInCategory,
} from '../data/categories';
import {
  UserSettings,
  ThemeMode,
  FontFamilySetting,
  FontSizeSetting,
  LineHeightSetting,
} from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentRoute: string;
  onNavigate: (route: string, param?: string) => void;
  onSelectArticle: (articleId: string) => void;
  onRandomArticle: () => void;
  settings: UserSettings;
  onUpdateSettings: (partial: Partial<UserSettings>) => void;
  onResetSettings: () => void;
  user: User | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
}

export function Sidebar({
  isOpen,
  onClose,
  currentRoute,
  onNavigate,
  onSelectArticle,
  onRandomArticle,
  settings,
  onUpdateSettings,
  onResetSettings,
  user,
  authReady,
  authLoading,
  authError,
  onSignIn,
  onSignOut,
}: SidebarProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'nav' | 'settings'>('nav');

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
      sublabel: '首頁總覽與維基門戶',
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
      sublabel:
        topCategories.length > 0
          ? `${topCategories.length} 個現存頂層分類`
          : '目前尚無現存分類',
      icon: FolderTree,
    },
    {
      id: 'archive',
      label: '事實檔案與時間軸',
      sublabel: '歷史上的今天 · 你知道嗎 · 關鍵數字檔案',
      icon: Layers,
    },
    {
      id: 'guide',
      label: '如何增加條目',
      sublabel: '新增檔案、資訊框設定與範本文件',
      icon: FilePlus2,
    },
    {
      id: 'style-guide',
      label: '格式手冊',
      sublabel: '條目結構、資訊框與語法編輯規範',
      icon: BookOpen,
    },
  ];

  const themeOptions: {
    id: ThemeMode;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'light', label: '淺色', icon: Sun },
    { id: 'dark', label: '深色', icon: Moon },
    { id: 'system', label: '系統', icon: Monitor },
  ];

  const fontOptions: {
    id: FontFamilySetting;
    label: string;
    sample: string;
    previewClass: string;
  }[] = [
    { id: 'default', label: '預設混排', sample: '思源黑體＋思源宋體', previewClass: 'font-preview-sans' },
    { id: 'sans', label: '中文黑體', sample: '思源黑體清晰閱讀', previewClass: 'font-preview-sans' },
    { id: 'serif', label: '中文明體', sample: '思源宋體典籍排版', previewClass: 'font-preview-serif' },
    { id: 'kai', label: '中文楷體', sample: '霞鶩文楷溫潤筆觸', previewClass: 'font-preview-kai' },
    { id: 'mono', label: '中文等寬', sample: '紀實文獻整齊對齊', previewClass: 'font-preview-mono' },
  ];

  const sizeOptions: { id: FontSizeSetting; label: string; px: string }[] = [
    { id: 'sm', label: '小', px: '14px' },
    { id: 'base', label: '標準', px: '16px' },
    { id: 'lg', label: '大', px: '18px' },
    { id: 'xl', label: '特大', px: '20px' },
  ];

  const lineHeightOptions: { id: LineHeightSetting; label: string }[] = [
    { id: 'compact', label: '緊湊' },
    { id: 'normal', label: '標準' },
    { id: 'relaxed', label: '寬鬆' },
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
              aria-label="關閉側邊欄"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Account Quick Bar (Always accessible in Left Sidebar) */}
          <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-[#151a20]">
            {!authReady ? (
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                正在確認登入狀態...
              </div>
            ) : user ? (
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || '使用者頭像'}
                      className="w-8 h-8 rounded-full border border-neutral-200 dark:border-neutral-700 shrink-0 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center text-xs font-bold shrink-0">
                      {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 truncate flex items-center gap-1.5">
                      <span className="truncate">{user.displayName || '已登入使用者'}</span>
                      <Cloud className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    </div>
                    <div className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                      {user.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onSignOut}
                  disabled={authLoading}
                  title="登出帳號"
                  className="px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-[11px] font-medium text-neutral-700 dark:text-neutral-200 inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                >
                  <LogOut className="w-3 h-3" />
                  <span>{authLoading ? '...' : '登出'}</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2">
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight">
                  登入後可跨裝置同步顯示設定
                </div>
                <button
                  type="button"
                  onClick={onSignIn}
                  disabled={authLoading}
                  className="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-neutral-200 text-white dark:text-neutral-900 text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{authLoading ? '登入中...' : 'Google 登入'}</span>
                </button>
              </div>
            )}
            {authError && (
              <p className="mt-1.5 text-[11px] text-rose-600 dark:text-rose-400 leading-snug">
                {authError}
              </p>
            )}
          </div>

          {/* Sidebar Segmented Switcher: Navigation vs Display Settings */}
          <div className="px-3 sm:px-4 pt-3">
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200/80 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => setActiveTab('nav')}
                className={`py-1.5 px-2.5 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'nav'
                    ? 'bg-white dark:bg-[#12161b] text-neutral-900 dark:text-neutral-100 shadow-2xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                }`}
              >
                <FolderTree className="w-3.5 h-3.5" />
                <span>目錄與分類</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className={`py-1.5 px-2.5 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === 'settings'
                    ? 'bg-white dark:bg-[#12161b] text-neutral-900 dark:text-neutral-100 shadow-2xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>顯示設定</span>
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 space-y-6">
            {activeTab === 'nav' ? (
              <>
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
              </>
            ) : (
              /* Display Settings Tab inside Left Sidebar */
              <div className="space-y-5">
                {/* 1. 黑白 / 深淺色模式 */}
                <section className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    <Sun className="w-3.5 h-3.5" />
                    <span>黑白／深淺色模式</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {themeOptions.map((opt) => {
                      const Icon = opt.icon;
                      const active = settings.themeMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onUpdateSettings({ themeMode: opt.id })}
                          className={`flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-blue-600 bg-blue-50/80 text-blue-700 dark:border-blue-400 dark:bg-blue-950/40 dark:text-blue-300'
                              : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.monochrome}
                    onClick={() => onUpdateSettings({ monochrome: !settings.monochrome })}
                    className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Contrast className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
                          純黑白護眼模式
                        </div>
                        <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                          高對比純黑白顯示全站
                        </div>
                      </div>
                    </div>
                    <span
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                        settings.monochrome
                          ? 'bg-neutral-900 dark:bg-neutral-100'
                          : 'bg-neutral-300 dark:bg-neutral-700'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white dark:bg-neutral-900 transition-transform ${
                          settings.monochrome ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </span>
                  </button>
                </section>

                {/* 2. 字體樣式 */}
                <section className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    <Type className="w-3.5 h-3.5" />
                    <span>字體樣式</span>
                  </div>

                  <div className="space-y-1.5">
                    {fontOptions.map((font) => {
                      const active = settings.fontFamily === font.id;
                      return (
                        <button
                          key={font.id}
                          type="button"
                          onClick={() => onUpdateSettings({ fontFamily: font.id })}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-blue-600 bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/30'
                              : 'border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                          }`}
                        >
                          <span
                            className={`text-xs font-medium ${font.previewClass} ${
                              active
                                ? 'text-blue-700 dark:text-blue-300'
                                : 'text-neutral-800 dark:text-neutral-200'
                            }`}
                          >
                            {font.label}
                          </span>
                          <span className={`text-[11px] text-neutral-500 dark:text-neutral-400 ${font.previewClass}`}>
                            {font.sample}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 3. 文字大小 */}
                <section className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    <ALargeSmall className="w-3.5 h-3.5" />
                    <span>文字大小</span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {sizeOptions.map((sz) => {
                      const active = settings.fontSize === sz.id;
                      return (
                        <button
                          key={sz.id}
                          type="button"
                          onClick={() => onUpdateSettings({ fontSize: sz.id })}
                          className={`py-2 px-1.5 rounded-xl border text-center transition-colors cursor-pointer ${
                            active
                              ? 'border-blue-600 bg-blue-50/80 text-blue-700 dark:border-blue-400 dark:bg-blue-950/40 dark:text-blue-300 font-semibold'
                              : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
                          }`}
                        >
                          <div className="text-xs">{sz.label}</div>
                          <div className="text-[10px] font-mono opacity-75">{sz.px}</div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 4. 行距密度 */}
                <section className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    <AlignJustify className="w-3.5 h-3.5" />
                    <span>行距密度</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {lineHeightOptions.map((lh) => {
                      const active = settings.lineHeight === lh.id;
                      return (
                        <button
                          key={lh.id}
                          type="button"
                          onClick={() => onUpdateSettings({ lineHeight: lh.id })}
                          className={`py-2 px-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-blue-600 bg-blue-50/80 text-blue-700 dark:border-blue-400 dark:bg-blue-950/40 dark:text-blue-300'
                              : 'border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
                          }`}
                        >
                          {lh.label}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 5. 閱讀與連結顯示 */}
                <section className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>閱讀與連結顯示</span>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(settings.hideFootnotes)}
                    onClick={() => onUpdateSettings({ hideFootnotes: !settings.hideFootnotes })}
                    className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <EyeOff className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
                          不顯示腳註
                        </div>
                        <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                          隱藏內文 [1] 引用上標與返回標記
                        </div>
                      </div>
                    </div>
                    <span
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                        settings.hideFootnotes
                          ? 'bg-neutral-900 dark:bg-neutral-100'
                          : 'bg-neutral-300 dark:bg-neutral-700'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white dark:bg-neutral-900 transition-transform ${
                          settings.hideFootnotes ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(settings.plainLinks)}
                    onClick={() => onUpdateSettings({ plainLinks: !settings.plainLinks })}
                    className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Link2Off className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
                          連結不使用藍色
                        </div>
                        <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                          以一般文字色與底線顯示站內外連結
                        </div>
                      </div>
                    </div>
                    <span
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                        settings.plainLinks
                          ? 'bg-neutral-900 dark:bg-neutral-100'
                          : 'bg-neutral-300 dark:bg-neutral-700'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white dark:bg-neutral-900 transition-transform ${
                          settings.plainLinks ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </span>
                  </button>
                </section>

                <button
                  type="button"
                  onClick={onResetSettings}
                  className="w-full py-2 px-3 rounded-xl border border-neutral-200 dark:border-neutral-800 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>恢復預設設定</span>
                </button>
              </div>
            )}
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
