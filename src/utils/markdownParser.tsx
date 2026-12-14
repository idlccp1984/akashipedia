import React, { useMemo } from 'react';
import { Volume2, Play, Pause } from 'lucide-react';

const WIKILINK_ALIASES: Record<string, string> = {};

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
  onNavigateInternalLink?: (slug: string) => void
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let remaining = text;
  let keyIndex = 0;

  // Supports [[slug|title]], standard [text](url), **bold**, `code`, *italic*
  const tokenRegex =
    /(\[\[([^|\]]+)\|([^\]]+)\]\]|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*)/;

  while (remaining.length > 0) {
    const match = remaining.match(tokenRegex);
    if (!match || match.index === undefined) {
      nodes.push(remaining);
      break;
    }

    if (match.index > 0) {
      nodes.push(remaining.substring(0, match.index));
    }

    const matchedStr = match[0];
    if (matchedStr.startsWith('[[')) {
      const rawSlug = match[2].trim();
      const slug = WIKILINK_ALIASES[rawSlug.toLowerCase()] || rawSlug;
      const title = match[3].trim();
      nodes.push(
        <a
          key={`internal-wiki-link-${keyIndex++}`}
          href={`#article?id=${slug}`}
          onClick={(e) => {
            e.preventDefault();
            if (onNavigateInternalLink) {
              onNavigateInternalLink(slug);
            } else {
              window.location.hash = `#article?id=${slug}`;
            }
          }}
          className="inline-block text-sky-700 dark:text-sky-300 border-b border-dashed border-sky-500 hover:border-sky-700 hover:text-sky-900 dark:hover:text-sky-100 font-medium transition-colors cursor-pointer"
          title={`前往內部條目：${title} (${slug})`}
        >
          {title}
        </a>
      );
    } else if (matchedStr.startsWith('[')) {
      const linkText = match[4];
      const linkUrl = match[5];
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
          {match[6]}
        </strong>
      );
    } else if (matchedStr.startsWith('`')) {
      nodes.push(
        <code
          key={`inline-code-${keyIndex++}`}
          className="px-1.5 py-0.5 text-xs font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded border border-neutral-200 dark:border-neutral-700"
        >
          {match[7]}
        </code>
      );
    } else if (matchedStr.startsWith('*')) {
      nodes.push(
        <em key={`inline-em-${keyIndex++}`} className="italic">
          {match[8]}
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
}

export function MarkdownRenderer({
  content,
  skipFirstH1 = true,
  onReadChapter,
  currentSpeakingChapterId,
  isSpeaking,
  isPaused,
  onNavigateInternalLink,
}: MarkdownRendererProps) {
  if (!content) return null;

  const renderInline = (t: string) => renderInlineFormatting(t, onNavigateInternalLink);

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
            {renderInline(text)}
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
              {renderInline(text)}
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
              {renderInline(text)}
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
            {renderInline(text)}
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

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      flushList();
      flushBlockquote();
      flushTable();
      elements.push(
        <figure key={`img-${index++}`} className="my-5 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 shadow-xs">
          <img src={imgMatch[2]} alt={imgMatch[1]} className="w-full h-auto object-cover max-h-[500px]" loading="lazy" />
          {imgMatch[1] && (
            <figcaption className="p-2.5 text-center text-xs text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-[#14181d] border-t border-neutral-200 dark:border-neutral-800">
              {imgMatch[1]}
            </figcaption>
          )}
        </figure>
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
