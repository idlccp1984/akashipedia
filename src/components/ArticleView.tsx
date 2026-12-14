import React, { useState, useMemo, useEffect } from 'react';
import { Article } from '../types';
import { articles } from '../data/articles';
import { topicColumns } from '../data/columns';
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

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  }, [article?.id]);

  const headings = useMemo(
    () => (article ? extractTocHeadings(article.markdown, true) : []),
    [article]
  );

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

  const matchingColumn = useMemo(
    () =>
      article
        ? topicColumns.find(
            (col) => col.id === article.columnId || col.articleIds.includes(article.id)
          )
        : undefined,
    [article]
  );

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
        <div className="pt-2 flex justify-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="px-4 py-2 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-medium cursor-pointer"
          >
            返回首頁
          </button>
          <button
            onClick={() => onNavigate('about')}
            className="px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 text-xs font-medium cursor-pointer"
          >
            閱讀編輯立場
          </button>
        </div>
      </div>
    );
  }

  const cleanTextForSpeech = (text: string) => {
    return text
      .replace(/\[\^?\d+\]/g, '')
      .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$2')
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

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* 1. Breadcrumbs */}
      <nav aria-label="麵包屑導覽" className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 mb-5">
        <button
          onClick={() => onNavigate('home')}
          className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>首頁</span>
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
        <button
          onClick={() => onNavigate('categories', article.category)}
          className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {article.category}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
        <span className="text-neutral-900 dark:text-neutral-100 font-medium truncate max-w-[220px] sm:max-w-sm">
          {article.title}
        </span>
      </nav>

      {/* 2. Article Title Header */}
      <header className="border-b border-neutral-200 dark:border-neutral-800 pb-5 mb-6 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            {article.isMainBiography && (
              <span className="text-amber-700 dark:text-amber-400 font-medium">核心主條目</span>
            )}
          </div>

          <button
            onClick={toggleSpeech}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              isSpeaking
                ? 'bg-emerald-700 text-white'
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
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight leading-tight">
          {article.title}
        </h1>
      </header>

      {/* 3. Lead Section */}
      <div className="font-serif text-base text-neutral-800 dark:text-neutral-200 leading-relaxed space-y-4">
        <MarkdownRenderer
          content={leadText}
          onNavigateInternalLink={(slug) => onSelectArticle(slug)}
        />
      </div>

      {/* 4. Table of Contents */}
      {headings.length > 0 && (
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
              {headings.map((h, i) => (
                <li
                  key={i}
                  style={{ paddingLeft: `${(h.level - 2) * 16}px` }}
                  className="leading-snug"
                >
                  <a
                    href={`#${h.id}`}
                    className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="font-mono text-neutral-400 text-[11px]">{i + 1}.</span>
                    <span>{h.text}</span>
                  </a>
                </li>
              ))}
              {article.sources && article.sources.length > 0 && (
                <li className="pt-1">
                  <a
                    href="#references"
                    className="hover:text-blue-700 dark:hover:text-blue-400 hover:underline transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="font-mono text-neutral-400 text-[11px]">{headings.length + 1}.</span>
                    <span>參考文獻與查證來源</span>
                  </a>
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
          />
        </section>
      )}

      {/* 6. References & Sources */}
      {article.sources && article.sources.length > 0 && (
        <section id="references" className="mt-12 pt-6 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="text-lg font-serif font-bold text-neutral-900 dark:text-neutral-100 mb-3 tabular-nums">
            參考文獻與查證來源 ({article.sources.length})
          </h2>
          <ol className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400 font-sans list-decimal list-inside leading-relaxed">
            {article.sources.map((src, idx) => (
              <li key={idx} className="hover:text-neutral-900 dark:hover:text-neutral-200">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 dark:text-blue-400 hover:underline inline-flex items-center gap-1 ml-1"
                >
                  <span>{src.title}</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400 shrink-0" />
                </a>
              </li>
            ))}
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

      {/* 8. Related Articles */}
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

      {/* 9. Category Footer Box */}
      <footer
        aria-label="條目分類"
        className="mt-10 px-3.5 py-2.5 border border-[#a2a9b1] dark:border-neutral-700 bg-[#f8f9fa] dark:bg-[#14181d] rounded-[2px] text-[13px] font-sans flex flex-wrap items-center gap-y-1 text-[#202122] dark:text-neutral-300"
      >
        <button
          onClick={() => onNavigate('categories')}
          className="text-[#3366cc] dark:text-[#6b9eff] hover:underline cursor-pointer"
          title="檢視全站分類索引"
        >
          分類
        </button>
        <span className="mr-1.5">：</span>
        <ul className="inline-flex flex-wrap items-center m-0 p-0 list-none">
          {[article.category, ...(article.categories || [])]
            .filter((cat, idx, arr) => cat && arr.indexOf(cat) === idx)
            .map((cat, idx) => (
              <li
                key={cat}
                className={`inline-flex items-center ${
                  idx > 0
                    ? "before:content-['|'] before:mx-2 before:text-[#a2a9b1] dark:before:text-neutral-600"
                    : ''
                }`}
              >
                <button
                  onClick={() => onNavigate('categories', cat)}
                  className="text-[#3366cc] dark:text-[#6b9eff] hover:underline cursor-pointer"
                >
                  {cat}
                </button>
              </li>
            ))}
          {matchingColumn && (
            <li className="inline-flex items-center before:content-['|'] before:mx-2 before:text-[#a2a9b1] dark:before:text-neutral-600">
              <button
                onClick={() => onNavigate('columns', matchingColumn.id)}
                className="text-[#3366cc] dark:text-[#6b9eff] hover:underline cursor-pointer"
              >
                {matchingColumn.title}
              </button>
            </li>
          )}
          {article.isMainBiography && (
            <li className="inline-flex items-center before:content-['|'] before:mx-2 before:text-[#a2a9b1] dark:before:text-neutral-600">
              <span className="text-neutral-600 dark:text-neutral-400">核心主條目</span>
            </li>
          )}
        </ul>
      </footer>
    </article>
  );
}
