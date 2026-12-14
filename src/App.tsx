import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { PortalHome } from './components/PortalHome';
import { ArticleView } from './components/ArticleView';
import { CategoriesView } from './components/CategoriesView';
import { ColumnsView } from './components/ColumnsView';
import { FactsAndTimelineView, ArchiveTab } from './components/FactsAndTimelineView';
import { SearchResultsView } from './components/SearchResultsView';
import { AboutView } from './components/AboutView';
import { Footer } from './components/Footer';
import { articles } from './data/articles';
import { ROOT_CATEGORY_NAME } from './data/categories';
import { updateDocumentSeo } from './utils/seo';

export const ARTICLE_ALIASES: Record<string, string> = {};

function resolveArticleId(id: string): string {
  const key = id.trim();
  const lower = key.toLowerCase();
  return ARTICLE_ALIASES[lower] || key;
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [archiveInitialTab, setArchiveInitialTab] = useState<ArchiveTab>('all');
  const [selectedArticleId, setSelectedArticleId] = useState<string>('');
  const [selectedColumnId, setSelectedColumnId] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>(ROOT_CATEGORY_NAME);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('akashic-theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Dark mode effect on <html> element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('akashic-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('akashic-theme', 'light');
    }
  }, [darkMode]);

  // Hash-based client router
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').trim();
      window.scrollTo(0, 0);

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
          title: cat && cat !== ROOT_CATEGORY_NAME ? `Category:${cat} – 百科分類` : '維基式分類索引',
          description: '參考維基百科階層式分類體系建置之阿卡西百科分類樹與條目索引。',
          type: 'website',
        });
        return;
      }

      // Columns route
      if (hash === 'columns' || hash.startsWith('columns?') || hash.startsWith('columns/')) {
        let colId = '';
        if (hash.includes('?')) {
          const params = new URLSearchParams(hash.substring(hash.indexOf('?') + 1));
          colId = params.get('id') || params.get('column') || '';
        } else if (hash.includes('/')) {
          colId = hash.split('/')[1] || '';
        }
        setSelectedColumnId(colId);
        setCurrentRoute('columns');
        updateDocumentSeo({
          title: '議題專欄特刊',
          description: '以主題專欄模式彙整核心議題脈絡與關聯條目閱讀動線。',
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
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectArticle = (articleId: string) => {
    const resolved = resolveArticleId(articleId);
    setSelectedArticleId(resolved);
    setCurrentRoute('article');
    window.location.hash = `#article?id=${resolved}`;
  };

  const handleNavigate = (route: string, param?: string) => {
    if (route === 'home') {
      setCurrentRoute('home');
      window.location.hash = '#/';
    } else if (route === 'categories') {
      const cat = param || ROOT_CATEGORY_NAME;
      setSelectedCategory(cat);
      setCurrentRoute('categories');
      window.location.hash =
        cat && cat !== ROOT_CATEGORY_NAME
          ? `#categories?cat=${encodeURIComponent(cat)}`
          : '#categories';
    } else if (route === 'columns') {
      setCurrentRoute('columns');
      window.location.hash = param ? `#columns?id=${param}` : '#columns';
    } else if (route === 'archive' || route === 'history' || route === 'dyk' || route === 'numbers') {
      const tab: ArchiveTab =
        route === 'dyk' ? 'dyk' : route === 'numbers' ? 'numbers' : (param as ArchiveTab) || 'all';
      setArchiveInitialTab(tab);
      setCurrentRoute('archive');
      window.location.hash = tab === 'all' ? '#archive' : `#archive?tab=${tab}`;
    } else if (route === 'search') {
      setCurrentRoute('search');
      window.location.hash = param ? `#search?q=${encodeURIComponent(param)}` : '#search';
    } else if (route === 'about') {
      setCurrentRoute('about');
      window.location.hash = '#about';
    } else {
      setCurrentRoute('home');
      window.location.hash = '#/';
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
    window.location.hash = `#search?q=${encodeURIComponent(query)}`;
  };

  const selectedArticle = articles.find((a) => a.id === selectedArticleId) || articles[0];

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-[#101418] text-[#202122] dark:text-[#eaecf0] flex flex-col font-sans transition-colors">
      {/* Header */}
      <Header
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onSelectArticle={handleSelectArticle}
        onOpenSidebar={() => setIsSidebarOpen(true)}
        onRandomArticle={handleRandomArticle}
        onSearch={handleSearch}
      />

      {/* Sidebar Navigation Drawer */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onSelectArticle={handleSelectArticle}
        onRandomArticle={handleRandomArticle}
      />

      {/* Main Content Router */}
      <main className="flex-1 w-full">
        {currentRoute === 'home' && (
          <PortalHome
            onSelectArticle={handleSelectArticle}
            onNavigateCategories={(cat) => handleNavigate('categories', cat)}
            onNavigateArchive={(tab) => handleNavigate('archive', tab)}
            onNavigateColumns={(colId) => handleNavigate('columns', colId)}
            onNavigateAbout={() => handleNavigate('about')}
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

        {currentRoute === 'article' && (
          <ArticleView
            article={selectedArticle}
            onSelectArticle={handleSelectArticle}
            onNavigate={handleNavigate}
          />
        )}

        {currentRoute === 'columns' && (
          <ColumnsView
            onSelectArticle={handleSelectArticle}
            onNavigateHome={() => handleNavigate('home')}
            initialColumnId={selectedColumnId}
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
            onNavigateColumns={(colId) => handleNavigate('columns', colId)}
            onRandomArticle={handleRandomArticle}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
