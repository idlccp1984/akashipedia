import { articlePath, categoryPath, currentRouteString, navigate, ROUTE_EVENT, sitePath, syncCleanUrl } from './utils/router';
import React, { useState, useEffect, Component, ReactNode, Suspense, lazy } from 'react';
import type { User } from 'firebase/auth';
import { Header } from './components/Header';
import { ArticleSkeleton, PageSkeleton } from './components/ArticleSkeleton';
import { PortalHome } from './components/PortalHome';
import type { ArchiveTab } from './components/FactsAndTimelineView';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

// 非首頁畫面延遲載入，首頁不必先下載全部頁面的程式碼
const Sidebar = lazy(() =>
  import('./components/Sidebar').then((m) => ({ default: m.Sidebar }))
);
const ArticleView = lazy(() =>
  import('./components/ArticleView').then((m) => ({ default: m.ArticleView }))
);
const CategoriesView = lazy(() =>
  import('./components/CategoriesView').then((m) => ({ default: m.CategoriesView }))
);
const FactsAndTimelineView = lazy(() =>
  import('./components/FactsAndTimelineView').then((m) => ({
    default: m.FactsAndTimelineView,
  }))
);
const SearchResultsView = lazy(() =>
  import('./components/SearchResultsView').then((m) => ({ default: m.SearchResultsView }))
);
const AboutView = lazy(() =>
  import('./components/AboutView').then((m) => ({ default: m.AboutView }))
);
const DocsGuideView = lazy(() =>
  import('./components/DocsGuideView').then((m) => ({ default: m.DocsGuideView }))
);
const RedLinksView = lazy(() =>
  import('./components/RedLinksView').then((m) => ({ default: m.RedLinksView }))
);
import { articleMeta as articles } from './data/articleMeta.generated';
import { ROOT_CATEGORY_NAME } from './data/categories';
import { updateDocumentSeo } from './utils/seo';
import { Article, UserSettings, FontSizeSetting } from './types';

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#fcfcfd] dark:bg-[#101418] text-neutral-900 dark:text-neutral-100">
          <div className="max-w-md w-full p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d] space-y-3 text-center">
            <h1 className="font-serif font-bold text-lg">頁面載入發生錯誤</h1>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 break-words">
              {this.state.message || '請重新整理頁面再試一次。'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-medium cursor-pointer"
            >
              重新整理
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const DEFAULT_SETTINGS: UserSettings = {
  themeMode: 'system',
  monochrome: false,
  fontFamily: 'default',
  fontSize: 'base',
  lineHeight: 'normal',
  hideFootnotes: false,
  plainLinks: false,
  infoboxStyle: 'classic',
};

const FONT_SIZE_MAP: Record<FontSizeSetting, string> = {
  sm: '14px',
  base: '16px',
  lg: '18px',
  xl: '20px',
};

export const ARTICLE_ALIASES: Record<string, string> = {};

function resolveArticleId(id: string): string {
  const key = id.trim();
  const lower = key.toLowerCase();
  if (ARTICLE_ALIASES[lower]) return ARTICLE_ALIASES[lower];
  // 支援中文標題或別名直接當 id：#article?id=台灣、#article?id=VTuber
  const byTitle = articles.find(
    (a) => a.title === key || (a.aliases || []).some((alias) => alias.toLowerCase() === lower)
  );
  if (byTitle) return byTitle.id;
  return key;
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [archiveInitialTab, setArchiveInitialTab] = useState<ArchiveTab>('all');
  const [selectedArticleId, setSelectedArticleId] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>(ROOT_CATEGORY_NAME);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [settings, setSettings] = useState<UserSettings>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('akashic-settings');
        if (raw) {
          return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
        }
        const legacyTheme = localStorage.getItem('akashic-theme');
        if (legacyTheme === 'dark' || legacyTheme === 'light') {
          return { ...DEFAULT_SETTINGS, themeMode: legacyTheme };
        }
      } catch {
        // ignore storage parse error
      }
    }
    return DEFAULT_SETTINGS;
  });

  // Firebase（登入與設定同步）延遲到閒置時才載入，不擋首頁顯示
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      import('./firebase')
        .then(async (fb) => {
          const { onAuthStateChanged } = await import('firebase/auth');
          if (cancelled) return;
          unsubscribe = onAuthStateChanged(fb.auth, async (firebaseUser) => {
            setUser(firebaseUser);
            setAuthReady(true);
            if (firebaseUser && firebaseUser.emailVerified) {
              try {
                await fb.syncUserProfile(firebaseUser);
                const remote = await fb.fetchUserDisplaySettings(firebaseUser.uid);
                if (remote) {
                  setSettings((prev) => ({ ...prev, ...remote }));
                }
              } catch (err) {
                console.error('Failed to sync user settings:', err);
              }
            }
          });
        })
        .catch(() => setAuthReady(true));
    };
    const idleId =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(start, { timeout: 3000 })
        : window.setTimeout(start, 1500);
    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId as number);
      } else {
        window.clearTimeout(idleId as number);
      }
      unsubscribe?.();
    };
  }, []);

  // Apply theme, monochrome, font family, font size, and line height to <html>
  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('akashic-settings', JSON.stringify(settings));

    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const shouldBeDark =
        settings.themeMode === 'dark' ||
        (settings.themeMode === 'system' && mediaQuery.matches);
      if (shouldBeDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    applyTheme();
    root.dataset.font = settings.fontFamily;
    root.dataset.monochrome = String(settings.monochrome);
    root.dataset.lineHeight = settings.lineHeight;
    root.dataset.hideFootnotes = String(Boolean(settings.hideFootnotes));
    root.dataset.plainLinks = String(Boolean(settings.plainLinks));
    root.dataset.infoboxStyle = settings.infoboxStyle || 'classic';
    root.style.fontSize = FONT_SIZE_MAP[settings.fontSize] || '16px';

    if (settings.themeMode === 'system') {
      mediaQuery.addEventListener('change', applyTheme);
      return () => mediaQuery.removeEventListener('change', applyTheme);
    }
  }, [settings]);

  const handleUpdateSettings = (partial: Partial<UserSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      if (authReady && user?.uid && user.emailVerified) {
        void import('./firebase')
          .then((fb) => fb.saveUserDisplaySettings(user.uid, next))
          .catch((err) => {
          console.error('Failed to save display preferences:', err);
        });
      }
      return next;
    });
  };

  const handleResetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    if (authReady && user?.uid && user.emailVerified) {
      void import('./firebase')
        .then((fb) => fb.saveUserDisplaySettings(user.uid, DEFAULT_SETTINGS))
        .catch((err) => {
        console.error('Failed to reset display preferences:', err);
      });
    }
  };

  const handleSignIn = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      const fb = await import('./firebase');
      await fb.signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('登入失敗，請稍後再試或檢查彈出視窗權限。');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      const fb = await import('./firebase');
      await fb.signOutAccount();
    } catch {
      setAuthError('登出失敗，請稍後再試。');
    } finally {
      setAuthLoading(false);
    }
  };

  // Hash-based client router
  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = currentRouteString();
      syncCleanUrl(rawHash);
      // 章節錨點：#article?id=<條目>#<章節名>（比照維基百科 #生平）
      const sectionSplit = rawHash.indexOf('#');
      const hash = sectionSplit >= 0 ? rawHash.slice(0, sectionSplit) : rawHash;
      const section =
        sectionSplit >= 0 ? decodeURIComponent(rawHash.slice(sectionSplit + 1)) : '';
      if (section) {
        const scrollToSection = () => {
          const targetId =
            section === '參考資料'
              ? 'references'
              : section === '圖片來源'
                ? 'image-sources'
              : section
                  .toLowerCase()
                  .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
                  .replace(/^-+|-+$/g, '');
          const target = document.getElementById(targetId);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return true;
          }
          return false;
        };
        if (!scrollToSection()) {
          window.setTimeout(scrollToSection, 120);
          window.setTimeout(scrollToSection, 400);
        }
      } else {
        window.scrollTo(0, 0);
      }

      if (!hash || hash === '') {
        const queryParams = new URLSearchParams(window.location.search);
        const queryArtId = queryParams.get('article') || queryParams.get('id');
        if (queryArtId) {
          const resolvedId = resolveArticleId(queryArtId);
          const target = articles.find((a) => a.id === resolvedId);
          if (target) {
            setSelectedArticleId(target.id);
            setCurrentRoute('article');
            updateDocumentSeo({
              title: target.title,
              description: target.excerpt,
              type: 'article',
            });
            return;
          }
        }

        setCurrentRoute('home');
        updateDocumentSeo({
          title: '首頁',
          description:
            '收錄各種內容、自由民主價值觀的線上百科全書，堅持根據事實與客觀規範之真中立立場。',
          type: 'website',
        });
        return;
      }

      // Categories route (#categories or #categories?cat=...)
      if (hash === 'categories' || hash.startsWith('categories?') || hash.startsWith('categories/')) {
        let cat = ROOT_CATEGORY_NAME;
        if (hash.includes('?')) {
          const params = new URLSearchParams(hash.substring(hash.indexOf('?') + 1));
          cat = params.get('cat') || params.get('category') || ROOT_CATEGORY_NAME;
        } else if (hash.includes('/')) {
          cat = decodeURIComponent(hash.split('/')[1] || ROOT_CATEGORY_NAME);
        }
        setSelectedCategory(cat);
        setCurrentRoute('categories');
        updateDocumentSeo({
          title: cat && cat !== ROOT_CATEGORY_NAME ? `分類：${cat} – 百科分類` : '維基式分類索引',
          description: '參考維基百科階層式分類體系建置之阿卡西百科分類樹與條目索引。',
          type: 'website',
        });
        return;
      }

      // Red links page (#redlinks)
      if (hash === 'redlinks') {
        setCurrentRoute('redlinks');
        updateDocumentSeo({
          title: '紅鏈（待建立條目）',
          description: '內文連到尚不存在條目的紅鏈彙整，依被連次數排序。',
          type: 'website',
        });
        return;
      }

      // About & Stance page
      if (
        hash === 'about' ||
        hash === 'about-us' ||
        hash === 'intro' ||
        hash === 'stance' ||
        hash === 'statement' ||
        hash.startsWith('about?')
      ) {
        setCurrentRoute('about');
        updateDocumentSeo({
          title: '編輯立場與關於',
          description:
            '認識阿卡西百科的核心立場：拒絕各打五十大板的假中立，堅持基於事實、客觀規範與不可跨越底線的真中立原則。',
          type: 'website',
        });
        return;
      }

      // How to Add Article Guide
      if (hash === 'guide' || hash === 'how-to-add' || hash.startsWith('guide?')) {
        setCurrentRoute('guide');
        updateDocumentSeo({
          title: '如何增加條目',
          description: '阿卡西百科條目撰寫、資訊框設定、階層分類標註與註冊教學指南。',
          type: 'website',
        });
        return;
      }

      // Format Manual / Style Guide
      if (
        hash === 'style-guide' ||
        hash === 'manual-of-style' ||
        hash === 'style' ||
        hash.startsWith('style-guide?')
      ) {
        setCurrentRoute('style-guide');
        updateDocumentSeo({
          title: '格式手冊',
          description: '阿卡西百科格式手冊：真中立編寫原則、頁面結構、資訊框與 Markdown 語法規範。',
          type: 'website',
        });
        return;
      }

      // Unified Facts & Timeline Archive (#archive, #facts, #history, #dyk, #numbers)
      if (
        hash === 'archive' ||
        hash === 'facts' ||
        hash === 'history' ||
        hash === 'dyk' ||
        hash === 'numbers' ||
        hash.startsWith('archive?') ||
        hash.startsWith('history')
      ) {
        let tab: ArchiveTab = 'all';
        if (hash === 'dyk') tab = 'dyk';
        else if (hash === 'numbers') tab = 'numbers';
        else if (hash.startsWith('archive?')) {
          const params = new URLSearchParams(hash.substring(hash.indexOf('?') + 1));
          const t = params.get('tab');
          if (t === 'history' || t === 'dyk' || t === 'numbers' || t === 'all') {
            tab = t;
          }
        }
        setArchiveInitialTab(tab);
        setCurrentRoute('archive');
        updateDocumentSeo({
          title: '事實檔案與時間軸總覽',
          description:
            '整合歷史上的今天（全年事件時間軸）、你知道嗎（精選事實考證）與關鍵數字檔案（量化指標與文獻數據）。',
          type: 'website',
        });
        return;
      }

      // Search results
      if (hash.startsWith('search')) {
        let q = '';
        if (hash.includes('?')) {
          const params = new URLSearchParams(hash.substring(hash.indexOf('?') + 1));
          q = params.get('q') || '';
        }
        setSearchQuery(q);
        setCurrentRoute('search');
        updateDocumentSeo({
          title: q ? `搜尋「${q}」結果` : '條目檢索',
          description: `檢索包含「${q}」之阿卡西百科條目與內文。`,
          type: 'website',
        });
        return;
      }

      // Explicit Article Route (#article?id=... or #?id=...)
      if (hash.startsWith('article?') || hash.startsWith('?id=') || hash.startsWith('article/')) {
        let targetId = '';
        if (hash.includes('?')) {
          const params = new URLSearchParams(hash.substring(hash.indexOf('?') + 1));
          targetId = params.get('id') || params.get('article') || '';
        } else if (hash.includes('/')) {
          targetId = hash.split('/')[1] || '';
        }

        const resolvedId = resolveArticleId(targetId);
        const target = articles.find((a) => a.id === resolvedId);
        if (target) {
          setSelectedArticleId(target.id);
          setCurrentRoute('article');
          updateDocumentSeo({
            title: target.title,
            description: target.excerpt,
            type: 'article',
          });
          return;
        }
      }

      // Direct Article slug
      const resolvedDirect = resolveArticleId(hash);
      const directTarget = articles.find((a) => a.id.toLowerCase() === resolvedDirect.toLowerCase());
      if (directTarget) {
        setSelectedArticleId(directTarget.id);
        setCurrentRoute('article');
        updateDocumentSeo({
          title: directTarget.title,
          description: directTarget.excerpt,
          type: 'article',
        });
        return;
      }

      // Default fallback: Home
      setCurrentRoute('home');
      updateDocumentSeo({
        title: '首頁',
        description:
          '收錄各種內容、自由民主價值觀的線上百科全書，堅持根據事實與客觀規範之真中立立場。',
        type: 'website',
      });
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    window.addEventListener(ROUTE_EVENT, handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
      window.removeEventListener(ROUTE_EVENT, handleHashChange);
    };
  }, []);

  const handleSelectArticle = (articleId: string) => {
    const resolved = resolveArticleId(articleId);
    setSelectedArticleId(resolved);
    setCurrentRoute('article');
    navigate(articlePath(resolved));
  };

  const handleNavigate = (route: string, param?: string) => {
    if (route === 'home') {
      setCurrentRoute('home');
      navigate(sitePath(''));
    } else if (route === 'categories') {
      const cat = param || ROOT_CATEGORY_NAME;
      setSelectedCategory(cat);
      setCurrentRoute('categories');
      navigate(
        cat && cat !== ROOT_CATEGORY_NAME
          ? categoryPath(cat)
          : sitePath('categories/')
      );
    } else if (route === 'archive' || route === 'history' || route === 'dyk' || route === 'numbers') {
      const tab: ArchiveTab =
        route === 'dyk' ? 'dyk' : route === 'numbers' ? 'numbers' : (param as ArchiveTab) || 'all';
      setArchiveInitialTab(tab);
      setCurrentRoute('archive');
      navigate(sitePath(tab === 'all' ? 'archive/' : `archive/?tab=${tab}`));
    } else if (route === 'redlinks') {
      setCurrentRoute('redlinks');
      navigate(sitePath('redlinks/'));
    } else if (route === 'search') {
      setCurrentRoute('search');
      navigate(sitePath(param ? `search/?q=${encodeURIComponent(param)}` : 'search/'));
    } else if (route === 'about') {
      setCurrentRoute('about');
      navigate(sitePath('about/'));
    } else if (route === 'guide' || route === 'how-to-add') {
      setCurrentRoute('guide');
      navigate(sitePath('guide/'));
    } else if (route === 'style-guide' || route === 'manual-of-style') {
      setCurrentRoute('style-guide');
      navigate(sitePath('style-guide/'));
    } else {
      setCurrentRoute('home');
      navigate(sitePath(''));
    }
  };

  const handleRandomArticle = () => {
    if (articles.length === 0) {
      handleNavigate('categories');
      return;
    }
    const randomIndex = Math.floor(Math.random() * articles.length);
    const randomArt = articles[randomIndex] || articles[0];
    handleSelectArticle(randomArt.id);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentRoute('search');
    navigate(sitePath(`search/?q=${encodeURIComponent(query)}`));
  };

  const selectedArticleMeta =
    articles.find((a) => a.id === selectedArticleId) || articles[0];
  const [fullArticle, setFullArticle] = useState<Article | undefined>(undefined);
  useEffect(() => {
    if (currentRoute !== 'article' || !selectedArticleMeta) return;
    if (fullArticle?.id === selectedArticleMeta.id) return;
    let cancelled = false;
    import('./data/loadArticle')
      .then(({ loadArticle }) => loadArticle(selectedArticleMeta.id))
      .then((full) => {
        if (!cancelled) setFullArticle(full);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [currentRoute, selectedArticleMeta?.id, fullArticle?.id]);
  const selectedArticle =
    fullArticle?.id === selectedArticleMeta?.id ? fullArticle : undefined;

  return (
    <AppErrorBoundary>
      <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#101418] text-[#202122] dark:text-[#eaecf0] flex flex-col font-sans transition-colors">
        {/* Header */}
        <Header
          currentRoute={currentRoute}
          onNavigate={handleNavigate}
          onSelectArticle={handleSelectArticle}
          onOpenSidebar={() => setIsSidebarOpen(true)}
          onRandomArticle={handleRandomArticle}
          onSearch={handleSearch}
        />

        {/* Left Sidebar Navigation, Settings & Login Drawer */}
        {isSidebarOpen && (
        <Suspense fallback={null}>
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          currentRoute={currentRoute}
          onNavigate={handleNavigate}
          onSelectArticle={handleSelectArticle}
          onRandomArticle={handleRandomArticle}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          onResetSettings={handleResetSettings}
          user={user}
          authReady={authReady}
          authLoading={authLoading}
          authError={authError}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
        />
        </Suspense>
        )}

        {/* Main Content Router */}
        <main className="flex-1 w-full">
          <Suspense
            fallback={
              currentRoute === 'article' ? (
                <ArticleSkeleton
                  title={selectedArticleMeta?.title}
                  excerpt={selectedArticleMeta?.excerpt}
                  categories={
                    selectedArticleMeta?.categories?.length
                      ? selectedArticleMeta.categories
                      : selectedArticleMeta?.category
                        ? [selectedArticleMeta.category]
                        : undefined
                  }
                />
              ) : (
                <PageSkeleton />
              )
            }
          >
          {currentRoute === 'home' && (
            <PortalHome
              onSelectArticle={handleSelectArticle}
              onNavigateCategories={(cat) => handleNavigate('categories', cat)}
              onNavigateArchive={(tab) => handleNavigate('archive', tab)}
              onNavigateAbout={() => handleNavigate('about')}
              onNavigateGuide={() => handleNavigate('guide')}
              onNavigateStyleGuide={() => handleNavigate('style-guide')}
              onRandomArticle={handleRandomArticle}
              onSearch={handleSearch}
            />
          )}

          {currentRoute === 'categories' && (
            <CategoriesView
              initialCategory={selectedCategory}
              onSelectArticle={handleSelectArticle}
              onSelectCategory={(cat) => handleNavigate('categories', cat)}
              onNavigateHome={() => handleNavigate('home')}
            />
          )}

          {currentRoute === 'article' &&
            (selectedArticle ? (
              <ArticleView
                article={selectedArticle}
                onSelectArticle={handleSelectArticle}
                onNavigate={handleNavigate}
              />
            ) : (
              <ArticleSkeleton
                title={selectedArticleMeta?.title}
                excerpt={selectedArticleMeta?.excerpt}
                categories={selectedArticleMeta?.categories?.length ? selectedArticleMeta.categories : selectedArticleMeta?.category ? [selectedArticleMeta.category] : undefined}
              />
            ))}

          {currentRoute === 'redlinks' && (
            <RedLinksView
              onSelectArticle={handleSelectArticle}
              onNavigateHome={() => handleNavigate('home')}
              onNavigateGuide={() => handleNavigate('guide')}
            />
          )}

          {currentRoute === 'archive' && (
            <FactsAndTimelineView
              initialTab={archiveInitialTab}
              onSelectArticle={handleSelectArticle}
              onNavigateHome={() => handleNavigate('home')}
            />
          )}

          {currentRoute === 'search' && (
            <SearchResultsView
              initialQuery={searchQuery}
              onSelectArticle={handleSelectArticle}
              onNavigateHome={() => handleNavigate('home')}
            />
          )}

          {currentRoute === 'about' && (
            <AboutView
              onNavigateHome={() => handleNavigate('home')}
              onRandomArticle={handleRandomArticle}
            />
          )}

          {currentRoute === 'guide' && (
            <DocsGuideView mode="how-to-add" onNavigate={handleNavigate} />
          )}

          {currentRoute === 'style-guide' && (
            <DocsGuideView mode="style-guide" onNavigate={handleNavigate} />
          )}
          </Suspense>
        </main>

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />
        <BackToTop />
      </div>
    </AppErrorBoundary>
  );
}

