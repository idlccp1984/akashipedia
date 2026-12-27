import { articlePath, navigate } from './router';
import React, { useMemo, useState } from 'react';
import { Volume2, Play, Pause, Film, ExternalLink, ImageOff } from 'lucide-react';
import { NewsSource } from '../types';
import { articleMeta as articles } from '../data/articleMeta.generated';
import { plannedArticleLinks, articleAliases } from '../data/redLinks';

const EXISTING_ARTICLE_IDS = new Set(articles.map((a) => a.id));

// 中文標題連結：[[條目標題]] 或 [[中文標題|顯示文字]] 自動對應到該條目，
// 避免條目已存在卻因 id 寫法不同變成紅色連結。
const TITLE_TO_ID: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const a of articles) map[a.title] = a.id;
  for (const [term, slug] of Object.entries(articleAliases)) {
    if (!(term in map)) map[term] = slug;
  }
  for (const [term, slug] of Object.entries(plannedArticleLinks)) {
    if (!(term in map)) map[term] = slug;
  }
  return map;
})();

export function resolveWikilinkSlug(raw: string, displayTitle?: string): string {
  if (EXISTING_ARTICLE_IDS.has(raw)) return raw;
  if (TITLE_TO_ID[raw]) return TITLE_TO_ID[raw];
  if (displayTitle && TITLE_TO_ID[displayTitle]) return TITLE_TO_ID[displayTitle];
  return raw;
}

const WIKILINK_ALIASES: Record<string, string> = {};

// 自動內部連結：正文首次出現的條目名稱、別稱、即將製作條目（紅鏈）自動加上連結。
// 只套用在條目正文（MarkdownRenderer autoLink），不套用導言、章節標題、參考資料。
const AUTO_LINK_TERMS: { term: string; slug: string }[] = (() => {
  const map = new Map<string, string>();
  for (const a of articles) {
    if (a.title.length >= 2) map.set(a.title, a.id);
  }
  for (const [term, slug] of Object.entries(articleAliases)) map.set(term, slug);
  for (const [term, slug] of Object.entries(plannedArticleLinks)) {
    if (!map.has(term)) map.set(term, slug);
  }
  return [...map.entries()]
    .map(([term, slug]) => ({ term, slug }))
    .sort((a, b) => b.term.length - a.term.length);
})();

interface AutoLinkContext {
  seen: Set<string>;
  currentArticleId?: string;
}

function renderPlainWithAutoLinks(
  text: string,
  ctx: AutoLinkContext,
  onNavigateInternalLink: ((slug: string) => void) | undefined,
  keyPrefix: string
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let rest = text;
  let n = 0;
  while (rest.length > 0) {
    let best: { index: number; term: string; slug: string } | null = null;
    for (const { term, slug } of AUTO_LINK_TERMS) {
      if (slug === ctx.currentArticleId || ctx.seen.has(slug)) continue;
      const idx = rest.indexOf(term);
      if (idx === -1) continue;
      if (
        !best ||
        idx < best.index ||
        (idx === best.index && term.length > best.term.length)
      ) {
        best = { index: idx, term, slug };
        if (idx === 0) break;
      }
    }
    if (!best) {
      nodes.push(rest);
      break;
    }
    if (best.index > 0) nodes.push(rest.substring(0, best.index));
    ctx.seen.add(best.slug);
    const { term, slug } = best;
    const isRedLink = !EXISTING_ARTICLE_IDS.has(slug);
    nodes.push(
      <a
        key={`${keyPrefix}-auto-${n++}`}
        href={articlePath(slug)}
        onClick={(e) => {
          e.preventDefault();
          if (onNavigateInternalLink) {
            onNavigateInternalLink(slug);
          } else {
            navigate(articlePath(slug));
          }
        }}
        className={isRedLink ? "inline-block text-red-600 dark:text-red-400 border-b border-dashed border-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium transition-colors cursor-pointer" : "inline-block text-sky-700 dark:text-sky-300 border-b border-dashed border-sky-500 hover:border-sky-700 hover:text-sky-900 dark:hover:text-sky-100 font-medium transition-colors cursor-pointer"}
        title={isRedLink ? `條目尚未建立：${term}` : `前往內部條目：${term} (${slug})`}
      >
        {term}
      </a>
    );
    rest = rest.substring(best.index + term.length);
  }
  return nodes;
}

type ParsedVideoSource =
  | { kind: 'iframe'; embedUrl: string; provider: 'YouTube' | 'Vimeo' }
  | { kind: 'video'; srcUrl: string }
  | { kind: 'external'; href: string }
  | { kind: 'invalid' };

function parseVideoSource(rawUrl: string): ParsedVideoSource {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { kind: 'invalid' };

  // Local bundled asset path or relative video file
  if (trimmed.startsWith('/') && /\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { kind: 'video', srcUrl: trimmed };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { kind: 'invalid' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { kind: 'invalid' };
  }

  const host = parsed.hostname.toLowerCase();

  // YouTube (watch, youtu.be, shorts, embed)
  let youtubeId: string | null = null;
  if (host === 'youtu.be') {
    youtubeId = parsed.pathname.replace(/^\/+/, '').split('/')[0] || null;
  } else if (
    host === 'youtube.com' ||
    host === 'www.youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'www.youtube-nocookie.com'
  ) {
    if (parsed.pathname === '/watch') {
      youtubeId = parsed.searchParams.get('v');
    } else if (
      parsed.pathname.startsWith('/embed/') ||
      parsed.pathname.startsWith('/shorts/') ||
      parsed.pathname.startsWith('/live/')
    ) {
      youtubeId = parsed.pathname.split('/')[2] || null;
    }
  }

  if (youtubeId && /^[a-zA-Z0-9_-]{6,20}$/.test(youtubeId)) {
    return {
      kind: 'iframe',
      embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}`,
      provider: 'YouTube',
    };
  }

  // Vimeo
  if (host === 'vimeo.com' || host === 'www.vimeo.com' || host === 'player.vimeo.com') {
    const segments = parsed.pathname.split('/').filter(Boolean);
    const vimeoId = segments[segments.length - 1];
    if (vimeoId && /^\d{5,15}$/.test(vimeoId)) {
      return {
        kind: 'iframe',
        embedUrl: `https://player.vimeo.com/video/${vimeoId}`,
        provider: 'Vimeo',
      };
    }
  }

  // Direct HTML5 video file
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
    return { kind: 'video', srcUrl: parsed.toString() };
  }

  return { kind: 'external', href: parsed.toString() };
}

function EmbeddedVideoFigure({ caption, url }: { caption: string; url: string }) {
  const source = useMemo(() => parseVideoSource(url), [url]);

  if (source.kind === 'invalid') {
    return null;
  }

  if (source.kind === 'external') {
    return (
      <div className="my-6 p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#14181d] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Film className="w-4 h-4 text-neutral-500 shrink-0" />
          <span className="text-xs sm:text-sm font-sans text-neutral-700 dark:text-neutral-300 truncate">
            {caption || '相關影音紀錄'}
          </span>
        </div>
        <a
          href={source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs font-sans text-[#0645ad] dark:text-[#6b9eff] hover:underline inline-flex items-center gap-1 shrink-0"
        >
          <span>開啟外部影片</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    );
  }

  return (
    <figure className="my-6 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d] shadow-xs">
      <div className="relative w-full aspect-video bg-neutral-950">
        {source.kind === 'iframe' ? (
          <iframe
            src={source.embedUrl}
            title={caption || `${source.provider} 嵌入影片`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <video
            controls
            preload="metadata"
            playsInline
            className="w-full h-full object-contain bg-black"
          >
            <source src={source.srcUrl} />
            您的瀏覽器不支援內嵌影片播放。
          </video>
        )}
      </div>
      {caption && (
        <figcaption className="px-3.5 py-2.5 text-center text-xs text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-[#14181d] border-t border-neutral-200 dark:border-neutral-800 font-sans flex items-center justify-center gap-1.5">
          <Film className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}

function MarkdownImageFigure({ alt, src }: { alt: string; src: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="my-6">
      {failed ? (
        <div className="py-10 px-4 flex flex-col items-center justify-center gap-2 text-neutral-400 dark:text-neutral-500 text-xs font-sans">
          <ImageOff className="w-6 h-6" />
          <span>圖片暫時無法載入</span>
        </div>
      ) : (
        <a href={src} target="_blank" rel="noopener noreferrer" title="點擊查看原圖" className="block">
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFailed(true)}
            className="mx-auto block h-auto w-auto max-w-full max-h-[85vh] object-contain"
          />
        </a>
      )}
      {alt && (
        <figcaption className="pt-2 text-center text-xs text-neutral-500 dark:text-neutral-400 font-sans">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export interface ChapterSectionData {
  id: string;
  title: string;
  level: number;
  content: string;
}

export function extractChapterSections(markdown: string): ChapterSectionData[] {
  if (!markdown) return [];
  const lines = markdown.split('\n');
  const sections: ChapterSectionData[] = [];
  let currentSection: { id: string; title: string; level: number; lines: string[] } | null = null;
  let isFirstH1 = true;

  for (const line of lines) {
    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      if (level === 1 && isFirstH1) {
        isFirstH1 = false;
        continue;
      }
      isFirstH1 = false;

      if (currentSection) {
        sections.push({
          id: currentSection.id,
          title: currentSection.title,
          level: currentSection.level,
          content: currentSection.lines.join('\n').trim(),
        });
      }

      const rawText = headingMatch[2].trim();
      const cleanText = rawText.replace(/[*_`]/g, '');
      const id = cleanText
        .toLowerCase()
        .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
        .replace(/^-+|-+$/g, '') || `sec-${sections.length}`;

      currentSection = {
        id,
        title: cleanText,
        level,
        lines: [],
      };
    } else if (currentSection) {
      currentSection.lines.push(line);
    }
  }

  if (currentSection) {
    sections.push({
      id: currentSection.id,
      title: currentSection.title,
      level: currentSection.level,
      content: currentSection.lines.join('\n').trim(),
    });
  }

  return sections;
}

export function extractTocHeadings(markdown: string, skipFirstH1 = true): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = markdown.split('\n');
  let isFirstH1 = true;

  for (const line of lines) {
    const match = line.match(/^(#{1,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      if (level === 1 && skipFirstH1 && isFirstH1) {
        isFirstH1 = false;
        continue;
      }
      isFirstH1 = false;

      const rawText = match[2].trim();
      const cleanText = rawText.replace(/[*_`]/g, '');
      const id = cleanText
        .toLowerCase()
        .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
        .replace(/^-+|-+$/g, '');

      headings.push({
        id: id || `heading-${headings.length}`,
        text: cleanText,
        level,
      });
    }
  }

  return headings;
}

function renderInlineFormatting(
  text: string,
  onNavigateInternalLink?: (slug: string) => void,
  sources?: NewsSource[],
  onClickFootnote?: (refNum: number) => void,
  autoCtx?: AutoLinkContext | null
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let remaining = text;
  let keyIndex = 0;

  // Supports [^1] footnotes, [[slug|title]], standard [text](url), **bold**, `code`, *italic*
  const tokenRegex =
    /(\[\^(\d+)\]|\[\[([^|\]]+)(?:\|([^\]]+))?\]\]|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*)/;

  while (remaining.length > 0) {
    const match = remaining.match(tokenRegex);
    if (!match || match.index === undefined) {
      if (autoCtx) {
        nodes.push(...renderPlainWithAutoLinks(remaining, autoCtx, onNavigateInternalLink, `plain-${keyIndex++}`));
      } else {
        nodes.push(remaining);
      }
      break;
    }

    if (match.index > 0) {
      const plain = remaining.substring(0, match.index);
      if (autoCtx) {
        nodes.push(...renderPlainWithAutoLinks(plain, autoCtx, onNavigateInternalLink, `plain-${keyIndex++}`));
      } else {
        nodes.push(plain);
      }
    }

    const matchedStr = match[0];
    if (matchedStr.startsWith('[^')) {
      const refNum = parseInt(match[2], 10);
      const sourceTitle = sources?.[refNum - 1]?.title;
      nodes.push(
        <sup
          key={`footnote-${refNum}-${keyIndex++}`}
          data-cite-ref={refNum}
          className="ml-0.5 font-sans text-[11px] font-medium leading-none scroll-mt-24"
        >
          <button
            type="button"
            onClick={() => {
              if (onClickFootnote) {
                onClickFootnote(refNum);
              } else {
                const target = document.getElementById(`cite_note-${refNum}`);
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }
            }}
            className="text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100 hover:underline cursor-pointer px-[1px] transition-colors"
            title={sourceTitle ? `參考資料 [${refNum}]：${sourceTitle}` : `跳至參考資料 [${refNum}]`}
            aria-label={sourceTitle ? `參考資料 ${refNum}：${sourceTitle}` : `跳至參考資料 ${refNum}`}
          >
            [{refNum}]
          </button>
        </sup>
      );
    } else if (matchedStr.startsWith('[[')) {
      const rawSlug = match[3].trim();
      const title = (match[4] || match[3]).trim();
      const slug = resolveWikilinkSlug(
        WIKILINK_ALIASES[rawSlug.toLowerCase()] || rawSlug,
        title
      );
      if (autoCtx) autoCtx.seen.add(slug);
      const isRedLink = !EXISTING_ARTICLE_IDS.has(slug);
      nodes.push(
        <a
          key={`internal-wiki-link-${keyIndex++}`}
          href={articlePath(slug)}
          onClick={(e) => {
            e.preventDefault();
            if (onNavigateInternalLink) {
              onNavigateInternalLink(slug);
            } else {
              navigate(articlePath(slug));
            }
          }}
          className={isRedLink ? "inline-block text-red-600 dark:text-red-400 border-b border-dashed border-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium transition-colors cursor-pointer" : "inline-block text-sky-700 dark:text-sky-300 border-b border-dashed border-sky-500 hover:border-sky-700 hover:text-sky-900 dark:hover:text-sky-100 font-medium transition-colors cursor-pointer"}
          title={isRedLink ? `條目尚未建立：${title}` : `前往內部條目：${title} (${slug})`}
        >
          {title}
        </a>
      );
    } else if (matchedStr.startsWith('[')) {
      const linkText = match[5];
      const linkUrl = match[6];
      const isExternal = linkUrl.startsWith('http') || linkUrl.startsWith('//');
      nodes.push(
        <a
          key={`inline-link-${keyIndex++}`}
          href={linkUrl}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
        >
          {linkText}
        </a>
      );
    } else if (matchedStr.startsWith('**')) {
      nodes.push(
        <strong key={`inline-bold-${keyIndex++}`} className="font-semibold text-neutral-900 dark:text-neutral-100">
          {renderInlineFormatting(match[7], onNavigateInternalLink, sources, onClickFootnote, autoCtx)}
        </strong>
      );
    } else if (matchedStr.startsWith('`')) {
      nodes.push(
        <code
          key={`inline-code-${keyIndex++}`}
          className="px-1.5 py-0.5 text-xs font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded border border-neutral-200 dark:border-neutral-700"
        >
          {match[8]}
        </code>
      );
    } else if (matchedStr.startsWith('*')) {
      nodes.push(
        <em key={`inline-em-${keyIndex++}`} className="italic">
          {match[9]}
        </em>
      );
    }

    remaining = remaining.substring(match.index + matchedStr.length);
  }

  return nodes;
}

export interface MarkdownRendererProps {
  content: string;
  skipFirstH1?: boolean;
  onReadChapter?: (chapterId: string, chapterTitle: string, chapterContent: string) => void;
  currentSpeakingChapterId?: string | null;
  isSpeaking?: boolean;
  isPaused?: boolean;
  onNavigateInternalLink?: (slug: string) => void;
  sources?: NewsSource[];
  onClickFootnote?: (refNum: number) => void;
  autoLink?: boolean;
  currentArticleId?: string;
}

export function InlineMarkdown({
  content,
  onNavigateInternalLink,
}: {
  content: string;
  onNavigateInternalLink?: (slug: string) => void;
}) {
  if (!content) return null;
  return <>{renderInlineFormatting(content, onNavigateInternalLink)}</>;
}

export function MarkdownRenderer({
  content,
  skipFirstH1 = true,
  onReadChapter,
  currentSpeakingChapterId,
  isSpeaking,
  isPaused,
  onNavigateInternalLink,
  sources,
  onClickFootnote,
  autoLink,
  currentArticleId,
}: MarkdownRendererProps) {
  const autoCtx: AutoLinkContext | null = autoLink
    ? { seen: new Set<string>(), currentArticleId }
    : null;
  if (!content) return null;

  const renderInline = (t: string) =>
    renderInlineFormatting(t, onNavigateInternalLink, sources, onClickFootnote, autoCtx);
  // 章節標題禁止內部連結，一律不自動加鏈
  const renderHeadingInline = (t: string) =>
    renderInlineFormatting(t, onNavigateInternalLink, sources, onClickFootnote, null);

  const chapterMap = useMemo(() => {
    const list = extractChapterSections(content);
    const map: Record<string, string> = {};
    for (const item of list) {
      map[item.id] = item.content;
      map[item.title] = item.content;
    }
    return map;
  }, [content]);

  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let index = 0;
  let isFirstH1 = true;

  let inList: { type: 'ul' | 'ol'; items: string[] } | null = null;
  let inBlockquote: string[] | null = null;
  let inTable: string[][] | null = null;

  const flushList = () => {
    if (inList) {
      if (inList.type === 'ul') {
        elements.push(
          <ul key={`list-${index++}`} className="my-4 pl-6 space-y-1.5 list-disc text-neutral-800 dark:text-neutral-200 leading-relaxed">
            {inList.items.map((item, i) => (
              <li key={i}>{renderInline(item)}</li>
            ))}
          </ul>
        );
      } else {
        elements.push(
          <ol key={`list-${index++}`} className="my-4 pl-6 space-y-1.5 list-decimal text-neutral-800 dark:text-neutral-200 leading-relaxed">
            {inList.items.map((item, i) => (
              <li key={i}>{renderInline(item)}</li>
            ))}
          </ol>
        );
      }
      inList = null;
    }
  };

  const flushBlockquote = () => {
    if (inBlockquote) {
      elements.push(
        <blockquote
          key={`quote-${index++}`}
          className="my-5 px-4 py-3 border-y border-neutral-200 dark:border-neutral-800 italic text-neutral-700 dark:text-neutral-300 bg-neutral-50/50 dark:bg-neutral-900/40"
        >
          {inBlockquote.map((q, i) => (
            <p key={i} className={i > 0 ? 'mt-2' : ''}>
              {renderInline(q)}
            </p>
          ))}
        </blockquote>
      );
      inBlockquote = null;
    }
  };

  const flushTable = () => {
    if (inTable && inTable.length > 0) {
      const headerRow = inTable[0];
      const separatorRow = inTable.find(
        (row, idx) => idx > 0 && row.every((cell) => /^:?-+:?$/.test(cell.trim()))
      );
      const alignments = headerRow.map((_, cIdx) => {
        const sep = separatorRow?.[cIdx]?.trim() || '';
        if (sep.startsWith(':') && sep.endsWith(':')) return 'text-center';
        if (sep.endsWith(':')) return 'text-right';
        return 'text-left';
      });
      const dataRows = inTable
        .slice(1)
        .filter((row) => !row.every((cell) => /^:?-+:?$/.test(cell.trim())));

      elements.push(
        <div
          key={`table-${index++}`}
          className="my-6 overflow-x-auto rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-[#14181d] shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
        >
          <table className="w-full min-w-[520px] sm:min-w-full font-sans text-[13px] sm:text-sm leading-relaxed border-collapse tabular-nums">
            <thead className="bg-neutral-100/90 dark:bg-neutral-800/75 text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-700/80">
              <tr>
                {headerRow.map((cell, cIdx) => (
                  <th
                    key={cIdx}
                    className={`px-4 py-3 font-semibold text-xs sm:text-[13px] tracking-wide whitespace-nowrap ${alignments[cIdx] || 'text-left'}`}
                  >
                    {renderInline(cell.trim())}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
              {dataRows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="odd:bg-white dark:odd:bg-transparent even:bg-neutral-50/60 dark:even:bg-white/[0.02] hover:bg-blue-50/40 dark:hover:bg-sky-950/20 transition-colors"
                >
                  {headerRow.map((_, cIdx) => {
                    const cellText = (row[cIdx] ?? '').trim();
                    const alignClass = alignments[cIdx] || 'text-left';
                    return (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 align-top ${alignClass} ${
                          cIdx === 0
                            ? 'font-medium text-neutral-900 dark:text-neutral-100 min-w-[115px] sm:min-w-[140px]'
                            : 'text-neutral-700 dark:text-neutral-300 min-w-[160px]'
                        }`}
                      >
                        {renderInline(cellText)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      inTable = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushList();
      flushBlockquote();
      continue;
    }

    const headingMatch = rawLine.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      flushList();
      flushBlockquote();
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();
      const cleanText = text.replace(/[*_`]/g, '');
      const id = cleanText
        .toLowerCase()
        .replace(/[^\w\u4e00-\u9fa5]+/g, '-')
        .replace(/^-+|-+$/g, '');

      if (level === 1) {
        if (skipFirstH1 && isFirstH1) {
          isFirstH1 = false;
          continue;
        }
        isFirstH1 = false;

        elements.push(
          <h1
            key={`h1-${index++}`}
            id={id}
            className="text-2xl sm:text-3xl font-serif font-bold mt-8 mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 scroll-mt-20"
          >
            {renderHeadingInline(text)}
          </h1>
        );
      } else if (level === 2) {
        const isCurrentSpeaking = isSpeaking && currentSpeakingChapterId === id;
        const chapterText = chapterMap[id] || chapterMap[cleanText] || '';
        elements.push(
          <div
            key={`h2-wrap-${index++}`}
            className="group flex items-center justify-between gap-3 mt-7 mb-3 pb-1.5 border-b border-neutral-200 dark:border-neutral-800 scroll-mt-20"
            id={id}
          >
            <h2 className="text-xl sm:text-2xl font-serif font-semibold text-neutral-900 dark:text-neutral-100 flex-1 min-w-0">
              {renderHeadingInline(text)}
            </h2>
            {onReadChapter && (
              <button
                type="button"
                onClick={() => onReadChapter(id, cleanText, chapterText)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium shrink-0 transition-colors cursor-pointer ${
                  isCurrentSpeaking
                    ? isPaused
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 ring-1 ring-amber-400'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 ring-1 ring-emerald-400'
                    : 'bg-neutral-100 dark:bg-neutral-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 text-neutral-600 hover:text-emerald-700 dark:text-neutral-400 dark:hover:text-emerald-300 border border-neutral-200 dark:border-neutral-700 hover:border-emerald-300'
                }`}
                title={
                  isCurrentSpeaking
                    ? isPaused
                      ? `點擊繼續朗讀「${cleanText}」章節`
                      : `點擊暫停朗讀「${cleanText}」章節`
                    : `語音朗讀「${cleanText}」章節內容（僅朗讀本章節）`
                }
              >
                {isCurrentSpeaking ? (
                  isPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5 fill-amber-600 text-amber-600 dark:fill-amber-400 dark:text-amber-400" />
                      <span className="text-[11px] font-sans font-semibold">繼續</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600 dark:fill-emerald-400 dark:text-emerald-400" />
                      <span className="text-[11px] font-sans font-semibold">朗讀中</span>
                    </>
                  )
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-neutral-500 dark:text-neutral-400 group-hover:text-emerald-600 transition-colors" />
                    <span className="text-[11px] font-sans">朗讀章節</span>
                  </>
                )}
              </button>
            )}
          </div>
        );
      } else if (level === 3) {
        const isCurrentSpeaking = isSpeaking && currentSpeakingChapterId === id;
        const chapterText = chapterMap[id] || chapterMap[cleanText] || '';
        elements.push(
          <div
            key={`h3-wrap-${index++}`}
            className="group flex items-center justify-between gap-3 mt-5 mb-2 scroll-mt-20"
            id={id}
          >
            <h3 className="text-lg sm:text-xl font-serif font-medium text-neutral-900 dark:text-neutral-100 flex-1 min-w-0">
              {renderHeadingInline(text)}
            </h3>
            {onReadChapter && (
              <button
                type="button"
                onClick={() => onReadChapter(id, cleanText, chapterText)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium shrink-0 transition-colors cursor-pointer ${
                  isCurrentSpeaking
                    ? isPaused
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 ring-1 ring-amber-400'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 ring-1 ring-emerald-400'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-emerald-700 dark:text-neutral-400 dark:hover:text-emerald-300 hover:bg-emerald-50'
                }`}
                title={`語音朗讀「${cleanText}」章節內容（僅朗讀本章節）`}
              >
                {isCurrentSpeaking ? (
                  isPaused ? (
                    <Play className="w-3 h-3 fill-amber-600 text-amber-600" />
                  ) : (
                    <Pause className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                  )
                ) : (
                  <Volume2 className="w-3 h-3" />
                )}
                <span>朗讀</span>
              </button>
            )}
          </div>
        );
      } else {
        elements.push(
          <h4
            key={`h4-${index++}`}
            id={id}
            className="text-base font-semibold mt-4 mb-2 text-neutral-900 dark:text-neutral-100 scroll-mt-20"
          >
            {renderHeadingInline(text)}
          </h4>
        );
      }
      continue;
    }

    if (trimmed.startsWith('>')) {
      flushList();
      const quoteText = trimmed.replace(/^>\s?/, '');
      if (!inBlockquote) inBlockquote = [];
      inBlockquote.push(quoteText);
      continue;
    } else {
      flushBlockquote();
    }

    const videoMatch = trimmed.match(/^(?:::video|@)\[([^\]]*)\]\(([^)]+)\)$/);
    if (videoMatch) {
      flushList();
      flushBlockquote();
      flushTable();
      elements.push(
        <EmbeddedVideoFigure
          key={`video-${index++}`}
          caption={videoMatch[1].trim()}
          url={videoMatch[2].trim()}
        />
      );
      continue;
    }

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      flushList();
      flushBlockquote();
      flushTable();
      elements.push(
        <MarkdownImageFigure
          key={`img-${index++}`}
          alt={imgMatch[1].trim()}
          src={imgMatch[2].trim()}
        />
      );
      continue;
    }

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      flushList();
      flushBlockquote();
      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      if (!inTable) inTable = [];
      inTable.push(cells);
      continue;
    } else {
      flushTable();
    }

    const ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
    if (ulMatch) {
      flushTable();
      if (!inList || inList.type !== 'ul') {
        flushList();
        inList = { type: 'ul', items: [] };
      }
      inList.items.push(ulMatch[1]);
      continue;
    }

    const olMatch = trimmed.match(/^(\d+)\.\s+(.+)$/);
    if (olMatch) {
      flushTable();
      if (!inList || inList.type !== 'ol') {
        flushList();
        inList = { type: 'ol', items: [] };
      }
      inList.items.push(olMatch[2]);
      continue;
    }

    flushList();
    flushTable();

    elements.push(
      <p
        key={`p-${index++}`}
        className="my-3 text-neutral-800 dark:text-neutral-200 leading-[1.85] text-[15px] sm:text-[16px]"
      >
        {renderInline(trimmed)}
      </p>
    );
  }

  flushList();
  flushBlockquote();
  flushTable();

  return <div className="markdown-prose max-w-none">{elements}</div>;
}
