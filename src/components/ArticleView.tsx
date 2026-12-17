import React, { useState, useMemo, useEffect } from 'react';
import { Article } from '../types';
import { articles } from '../data/articles';
import { getDerivedCategories, getArticlesInCategory } from '../data/categories';
import {
  MarkdownRenderer,
  extractTocHeadings,
} from '../utils/markdownParser';
import {
  ExternalLink,
  ChevronRight,
  List,
  ArrowLeft,
  Volume2,
  Play,
  Pause,
  FileText,
  FolderTree,
} from 'lucide-react';

interface ArticleViewProps {
  article?: Article;
  onSelectArticle: (articleId: string) => void;
  onNavigate?: (route: string, param?: string) => void;
}

export function ArticleView({
  article,
  onSelectArticle,
  onNavigate = () => {},
}: ArticleViewProps) {
  const [tocOpen, setTocOpen] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [bannerError, setBannerError] = useState(false);
  const [infoboxImgError, setInfoboxImgError] = useState(false);
  const [highlightedRef, setHighlightedRef] = useState<number | null>(null);

  useEffect(() => {
    setBannerError(false);
    setInfoboxImgError(false);
    setHighlightedRef(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  }, [article?.id]);

  const handleJumpToReference = (refNum: number) => {
    setHighlightedRef(refNum);
    const target = document.getElementById(`cite_note-${refNum}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      setHighlightedRef((prev) => (prev === refNum ? null : prev));
    }, 2200);
  };

  const { numberedHeadings, topLevelHeadingCount } = useMemo(() => {
    const raw = article ? extractTocHeadings(article.markdown, true) : [];
    let major = 0;
    let minor = 0;
    let sub = 0;

    const items = raw.map((h) => {
      if (h.level <= 2) {
        major += 1;
        minor = 0;
        sub = 0;
        return { ...h, number: `${major}` };
      }
      if (h.level === 3) {
        const parentMajor = major || 1;
        minor += 1;
        sub = 0;
        return { ...h, number: `${parentMajor}.${minor}` };
      }
      const parentMajor = major || 1;
      const parentMinor = minor || 1;
      sub += 1;
      return { ...h, number: `${parentMajor}.${parentMinor}.${sub}` };
    });

    return {
      numberedHeadings: items,
      topLevelHeadingCount: major,
    };
  }, [article]);

  const { leadText, bodyText } = useMemo(() => {
    if (!article) return { leadText: '', bodyText: '' };
    const firstSectionIdx = article.markdown.indexOf('\n## ');
    if (firstSectionIdx !== -1) {
      return {
        leadText: article.markdown.substring(0, firstSectionIdx).trim(),
        bodyText: article.markdown.substring(firstSectionIdx).trim(),
      };
    }
    return {
      leadText: article.markdown.trim(),
      bodyText: '',
    };
  }, [article]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const direct = (article.relatedIds || [])
      .map((id) => articles.find((a) => a.id === id))
      .filter((a): a is Article => Boolean(a));
    if (direct.length >= 4) return direct.slice(0, 4);

    const fromSameCategory = articles.filter(
      (a) =>
        a.id !== article.id &&
        a.category === article.category &&
        !direct.some((d) => d.id === a.id)
    );
    const fromOther = articles.filter(
      (a) =>
        a.id !== article.id &&
        !direct.some((d) => d.id === a.id) &&
        !fromSameCategory.some((c) => c.id === a.id)
    );
    return [...direct, ...fromSameCategory, ...fromOther].slice(0, 4);
  }, [article]);

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <FileText className="w-10 h-10 mx-auto text-neutral-300 dark:text-neutral-600" />
        <h1 className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
          目前尚無條目內容
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
          阿卡西百科目前尚未建立任何條目，您可先返回首頁或檢視編輯立場宣言。
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="px-4 py-2 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-medium cursor-pointer"
          >
            返回首頁
          </button>
          <button
            onClick={() => onNavigate('guide')}
            className="px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-xs font-medium cursor-pointer"
          >
            如何增加條目
          </button>
          <button
            onClick={() => onNavigate('style-guide')}
            className="px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-xs font-medium cursor-pointer"
          >
            閱讀格式手冊
          </button>
        </div>
      </div>
    );
  }

  const cleanTextForSpeech = (text: string) => {
    return text
      .replace(/\[\^?\d+\]/g, '')
      .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$2')
      .replace(/::video\[([^\]]*)\]\([^)]+\)/g, '')
      .replace(/@\[([^\]]*)\]\([^)]+\)/g, '')
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*#`_~]/g, '')
      .replace(/>/g, '')
      .replace(/-{3,}/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const toggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    if (isSpeaking) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
      return;
    }

    window.speechSynthesis.cancel();
    const plainText = cleanTextForSpeech(article.markdown);
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = 'zh-TW';
    utterance.rate = 1.0;

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
    setIsPaused(false);
  };

  const hasActiveBanner = Boolean(article.banner?.url) && !bannerError;

  const speechButton = (overlay: boolean) => (
    <button
      onClick={toggleSpeech}
      className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
        isSpeaking
          ? 'bg-emerald-700 text-white'
          : overlay
          ? 'bg-black/45 hover:bg-black/65 text-white backdrop-blur-xs border border-white/20'
          : 'bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 border border-neutral-200/80 dark:border-neutral-700/80'
      }`}
      title={isSpeaking ? (isPaused ? '繼續朗讀條目' : '暫停朗讀條目') : '語音朗讀條目'}
      aria-label={isSpeaking ? (isPaused ? '繼續朗讀條目' : '暫停朗讀條目') : '語音朗讀條目'}
    >
      {isSpeaking ? (
        isPaused ? (
          <Play className="w-3.5 h-3.5" />
        ) : (
          <Pause className="w-3.5 h-3.5" />
        )
      ) : (
        <Volume2 className="w-4 h-4" />
      )}
    </button>
  );

  return (
    <article className="w-full">
      {/* 1. Breadcrumbs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-3 sm:pb-4">
        <nav aria-label="麵包屑導覽" className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>首頁</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
          <button
            onClick={() => onNavigate('categories', article.category.split('/').pop() || article.category)}
            className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {article.category.split('/').pop() || article.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
          <span className="text-neutral-900 dark:text-neutral-100 font-medium truncate max-w-[220px] sm:max-w-sm">
            {article.title}
          </span>
        </nav>
      </div>

      {/* 2. Borderless Full-Width Top Banner (when available) OR Standard Title Header */}
      {hasActiveBanner ? (
        <header className="relative w-full overflow-hidden bg-neutral-950 mb-1 sm:mb-2">
          {/* Blurred backdrop fills the space around the uncropped banner image */}
          <img
            src={article.banner!.url}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-50 pointer-events-none"
          />
          {/* Full banner image, never cropped */}
          <img
            src={article.banner!.url}
            alt={article.banner!.alt || article.title}
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="relative mx-auto block w-full h-44 sm:w-auto sm:h-auto max-w-full max-h-[75vh] object-contain"
          />
          {/* Legibility dark scrim behind title area */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 bg-gradient-to-tr from-black/55 via-black/15 to-transparent pointer-events-none"
          />
          {/* Smooth gradient transition from banner into article background */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#fcfcfd] via-[#fcfcfd]/80 to-transparent dark:from-[#101418] dark:via-[#101418]/80 pointer-events-none"
          />
          <div className="relative sm:absolute sm:inset-x-0 sm:bottom-0 z-10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-3 sm:pb-20 pt-3 sm:pt-10 flex items-end justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight leading-tight drop-shadow-sm text-balance">
                {article.title}
              </h1>
              {speechButton(true)}
            </div>
          </div>
          {article.banner?.caption && (
            <div className="relative px-4 pb-2 sm:pb-0 sm:absolute sm:top-2 sm:right-3 sm:px-0 z-10 text-[10px] text-white/80 drop-shadow-sm text-right sm:max-w-[70%]">
              {article.banner.caption}
            </div>
          )}
        </header>
      ) : (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-2">
          <header className="border-b border-neutral-200 dark:border-neutral-800 pb-5 mb-6">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight text-balance">
                {article.title}
              </h1>
              {speechButton(false)}
            </div>
          </header>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-8 sm:pb-10">

      {/* Draft notice: 這是草稿 */}
      {article.isDraft && (
        <div role="note" aria-label="草稿標示" className="mb-6 p-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-sm text-amber-900 dark:text-amber-100">
          <div className="font-serif font-bold">這是草稿</div>
          <p className="mt-1 leading-relaxed">
            本條目目前是草稿，內容尚未完成查證和擴充，事實、來源和章節仍在修訂中，引用前請先核對參考資料。
            {article.draftNote ? `尚缺事項：${article.draftNote}` : ''}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('style-guide')}
            className="mt-2 text-xs font-medium text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer"
          >
            查看格式手冊「這是草稿」規範
          </button>
        </div>
      )}

      {/* 3. Lead Section */}
      <div className="font-serif text-base text-neutral-800 dark:text-neutral-200 leading-relaxed space-y-4">
        <MarkdownRenderer
          content={leadText}
          onNavigateInternalLink={(slug) => onSelectArticle(slug)}
          sources={article.sources}
          onClickFootnote={handleJumpToReference}
        />
      </div>

      {/* 4. Infobox (Original Clean Two-Column Layout with Chinese Header Above TOC) */}
      {((article.infobox?.rows?.length ?? 0) > 0 || Boolean(article.infobox?.image)) && (() => {
        const boxTitle =
          article.infobox?.title && article.infobox.title !== '基本資訊'
            ? article.infobox.title
            : article.title;
        const subtitle = article.infobox?.subtitle;
        return (
          <aside aria-label="條目資訊框" className="my-6 font-sans">
            <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h2 className="font-serif font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100">
                {boxTitle}
              </h2>
              {subtitle && (
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  · {subtitle}
                </span>
              )}
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
              {(article.infobox?.rows?.length ?? 0) > 0 && (
                <dl className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 gap-x-8">
                  {article.infobox?.rows.map((row, idx) => (
                    <div
                      key={`${row.label}-${idx}`}
                      className="flex items-baseline gap-3 py-2 border-b border-dotted border-neutral-200 dark:border-neutral-800 text-[13px] leading-snug"
                    >
                      <dt className="w-24 sm:w-28 shrink-0 text-neutral-500 dark:text-neutral-400 truncate">
                        {row.label}
                      </dt>
                      <dd className="flex-1 min-w-0 text-neutral-800 dark:text-neutral-200 break-words">
                        {row.articleId ? (
                          <button
                            onClick={() => onSelectArticle(row.articleId!)}
                            className="text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer text-left"
                          >
                            {row.value}
                          </button>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {article.infobox?.image && !infoboxImgError && (
                <figure className="order-first sm:order-none sm:w-44 shrink-0 pt-2 text-center space-y-1.5">
                  <a
                    href={article.infobox.image.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="點擊查看原圖"
                    className="block"
                  >
                    <img
                      src={article.infobox.image.url}
                      alt={article.infobox.image.alt || boxTitle}
                      referrerPolicy="no-referrer"
                      onError={() => setInfoboxImgError(true)}
                      className="mx-auto block h-auto w-auto max-w-full max-h-80 object-contain"
                    />
                  </a>
                  {article.infobox.image.caption && (
                    <figcaption className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-tight">
                      {article.infobox.image.caption}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>

            {getDerivedCategories(article).length > 0 && (
              <ul aria-label="資訊框分類按鈕" className="mt-4 flex flex-wrap gap-2 m-0 p-0 list-none">
                {getDerivedCategories(article).map((path) => {
                  const leaf = path.split('/').pop() || path;
                  return (
                    <li key={path}>
                      <button
                        onClick={() => onNavigate('categories', leaf)}
                        title={`檢視分類：${path.replace('/', ' / ')}`}
                        className="group inline-flex items-center gap-1 rounded-full bg-neutral-100 dark:bg-neutral-800/80 hover:bg-neutral-900 dark:hover:bg-neutral-100 px-3.5 py-1.5 text-[13px] leading-none shadow-xs hover:shadow-sm hover:-translate-y-px active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 transition-all cursor-pointer"
                      >
                        <span className="font-medium text-neutral-800 dark:text-neutral-100 group-hover:text-white dark:group-hover:text-neutral-900">
                          {leaf}
                        </span>
                        <span className="ml-1 rounded-full bg-neutral-200/80 dark:bg-neutral-700/80 group-hover:bg-neutral-700 dark:group-hover:bg-neutral-200 px-1.5 py-px text-[10px] font-mono tabular-nums text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-200 dark:group-hover:text-neutral-600 transition-colors">
                          {getArticlesInCategory(leaf, articles, true).length}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </aside>
        );
      })()}

      {/* 5. Table of Contents */}
      {numberedHeadings.length > 0 && (
        <nav className="my-6 p-4 rounded-xl bg-neutral-50 dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setTocOpen(!tocOpen)}
              className="flex items-center gap-2 font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100 cursor-pointer"
            >
              <List className="w-4 h-4 text-neutral-400" />
              <span>目錄</span>
              <span className="text-[11px] font-sans text-neutral-400 font-normal">
                [{tocOpen ? '隱藏' : '顯示'}]
              </span>
            </button>
          </div>

          {tocOpen && (
            <ol className="mt-3 space-y-1.5 text-xs font-sans text-neutral-600 dark:text-neutral-300 tabular-nums">
              {numberedHeadings.map((h, i) => (
                <li
                  key={i}
                  className={`leading-snug ${
                    h.level <= 2 ? '' : h.level === 3 ? 'pl-4' : 'pl-8'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      const target = document.getElementById(h.id);
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline transition-colors inline-flex items-baseline gap-1.5 text-left cursor-pointer"
                  >
                    <span className="font-mono text-neutral-400 text-[11px] shrink-0">
                      {h.number}
                    </span>
                    <span>{h.text}</span>
                  </button>
                </li>
              ))}
              {article.sources && article.sources.length > 0 && (
                <li className="pt-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      const target = document.getElementById('references');
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline transition-colors inline-flex items-baseline gap-1.5 text-left cursor-pointer"
                  >
                    <span className="font-mono text-neutral-400 text-[11px] shrink-0">
                      {topLevelHeadingCount + 1}
                    </span>
                    <span>參考資料</span>
                  </button>
                </li>
              )}
            </ol>
          )}
        </nav>
      )}

      {/* 5. Article Body Content */}
      {bodyText && (
        <section className="font-serif text-base text-neutral-800 dark:text-neutral-200 leading-relaxed space-y-6">
          <MarkdownRenderer
            content={bodyText}
            onNavigateInternalLink={(slug) => onSelectArticle(slug)}
            sources={article.sources}
            onClickFootnote={handleJumpToReference}
            autoLink
            currentArticleId={article.id}
          />
        </section>
      )}

      {/* 6. References & Sources (With Wikipedia-style footnote anchors and back-links) */}
      {article.sources && article.sources.length > 0 && (
        <section id="references" className="mt-12 pt-6 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-3 tabular-nums">
            參考資料 ({article.sources.length})
          </h2>
          <ol className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400 font-sans list-decimal list-inside leading-relaxed">
            {article.sources.map((src, idx) => {
              const refNum = idx + 1;
              const isHighlighted = highlightedRef === refNum;
              const isInternalRoute = src.url.startsWith('#');
              return (
                <li
                  key={idx}
                  id={`cite_note-${refNum}`}
                  className={`scroll-mt-24 px-2 py-1 -mx-2 rounded transition-colors hover:text-neutral-900 dark:hover:text-neutral-200 ${
                    isHighlighted ? 'bg-sky-50 dark:bg-sky-950/40 ring-1 ring-sky-300/60 dark:ring-sky-700/60' : ''
                  }`}
                >
                  {(() => {
                    const occurrences = (article.markdown.match(new RegExp(`\\[\\^${refNum}\\]`, 'g')) || []).length;
                    const jumpTo = (nth: number) => {
                      const targets = document.querySelectorAll(`[data-cite-ref="${refNum}"]`);
                      const backTarget = targets[Math.min(nth, targets.length - 1)];
                      if (backTarget) {
                        backTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    };
                    if (occurrences <= 1) {
                      return (
                        <button type="button" data-cite-backlink="true" onClick={() => jumpTo(0)}
                          className="text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100 hover:underline font-bold mx-1 cursor-pointer transition-colors"
                          title="回到正文引用處" aria-label="回到正文引用處">^</button>
                      );
                    }
                    return (
                      <span className="mx-1 font-bold">
                        <button type="button" onClick={() => jumpTo(0)} className="hover:underline cursor-pointer" title="回到第一處引用" aria-label="回到第一處引用">^</button>
                        {Array.from({ length: occurrences }, (_, i) => (
                          <button key={i} type="button" onClick={() => jumpTo(i)}
                            className="text-[#0645ad] dark:text-[#6b9eff] hover:underline cursor-pointer mx-0.5"
                            title={`回到第 ${i + 1} 處引用`} aria-label={`回到第 ${i + 1} 處引用`}>
                            {String.fromCharCode(97 + i)}
                          </button>
                        ))}
                      </span>
                    );
                  })()}
                  {isInternalRoute ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(src.url.replace(/^#\/?/, ''))}
                      className="text-[#0645ad] dark:text-[#6b9eff] hover:underline inline-flex items-center gap-1 cursor-pointer text-left"
                    >
                      <span>{src.author ? `${src.author}. ` : ''}{src.title}{src.publisher ? `. ${src.publisher}` : ''}{src.date ? `, ${src.date}` : ''}{src.accessDate ? `. 查閱日期 ${src.accessDate}` : ''}</span>
                    </button>
                  ) : (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0645ad] dark:text-[#6b9eff] hover:underline inline-flex items-center gap-1"
                    >
                      <span>{src.author ? `${src.author}. ` : ''}{src.title}{src.publisher ? `. ${src.publisher}` : ''}{src.date ? `, ${src.date}` : ''}{src.accessDate ? `. 查閱日期 ${src.accessDate}` : ''}</span>
                      <ExternalLink className="w-3 h-3 text-neutral-400 shrink-0" />
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* 7. External Links */}
      {article.externalLinks && article.externalLinks.length > 0 && (
        <section className="mt-8 pt-5 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-2.5">
            外部連結
          </h2>
          <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
            {article.externalLinks.map((link, idx) => (
              <li key={idx} className="flex items-center gap-1.5">
                <ExternalLink className="w-3 h-3 text-neutral-400 shrink-0" />
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 dark:text-blue-400 hover:underline"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 8. Categories (modern chips with full hierarchy path) */}
      <div aria-label="條目分類" className="mt-10 font-sans">
        <div className="flex items-center gap-2 mb-3">
          <FolderTree className="w-4 h-4 text-neutral-400 dark:text-neutral-500 shrink-0" />
          <button
            onClick={() => onNavigate('categories')}
            className="text-xs font-semibold tracking-wide text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
            title="檢視全站分類索引"
          >
            分類
          </button>
          <span aria-hidden="true" className="flex-1 border-t border-neutral-200 dark:border-neutral-800" />
        </div>
        <ul className="flex flex-wrap gap-2 m-0 p-0 list-none">
          {[article.category, ...(article.categories || [])]
            .map((raw) => raw.split('/').map((part) => part.trim()).filter(Boolean))
            .filter((parts, idx, arr) => parts.length > 0 && arr.findIndex((other) => other.join('/') === parts.join('/')) === idx)
            .map((parts) => {
              const leaf = parts[parts.length - 1];
              return (
                <li key={parts.join('/')}>
                  <button
                    onClick={() => onNavigate('categories', leaf)}
                    title={`檢視分類：${parts.join(' / ')}`}
                    className="group inline-flex items-center gap-1 rounded-full bg-neutral-100 dark:bg-neutral-800/80 hover:bg-neutral-900 dark:hover:bg-neutral-100 px-3.5 py-1.5 text-[13px] leading-none shadow-xs hover:shadow-sm hover:-translate-y-px active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 transition-all cursor-pointer"
                  >
                    {parts.map((part, partIdx) => (
                      <span key={partIdx} className="inline-flex items-center gap-1">
                        {partIdx > 0 && (
                          <ChevronRight className="w-3 h-3 text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-500 dark:group-hover:text-neutral-400" />
                        )}
                        <span
                          className={
                            partIdx === parts.length - 1
                              ? 'font-medium text-neutral-800 dark:text-neutral-100 group-hover:text-white dark:group-hover:text-neutral-900'
                              : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-300 dark:group-hover:text-neutral-600'
                          }
                        >
                          {part}
                        </span>
                      </span>
                    ))}
                    <span className="ml-1 rounded-full bg-neutral-200/80 dark:bg-neutral-700/80 group-hover:bg-neutral-700 dark:group-hover:bg-neutral-200 px-1.5 py-px text-[10px] font-mono tabular-nums text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-200 dark:group-hover:text-neutral-600 transition-colors">
                      {getArticlesInCategory(leaf, articles, true).length}
                    </span>
                  </button>
                </li>
              );
            })}
        </ul>
      </div>

      {/* 9. Related Articles (Placed below Categories) */}
      {relatedArticles.length > 0 && (
        <section className="mt-8 pt-5 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="text-base font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-3">
            相關條目
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedArticles.map((rel) => (
              <button
                key={rel.id}
                onClick={() => onSelectArticle(rel.id)}
                className="text-left p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 bg-white dark:bg-[#14181d] transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base shrink-0">{rel.icon}</span>
                  <span className="font-serif font-bold text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors truncate">
                    {rel.title}
                  </span>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">
                  {rel.excerpt}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}
      </div>
    </article>
  );
}

