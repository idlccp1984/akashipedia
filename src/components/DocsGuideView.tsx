import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  FilePlus2,
  Scale,
  Copy,
  Check,
  ListTree,
  LayoutTemplate,
  FolderTree,
  CheckSquare,
  FileCode2,
} from 'lucide-react';

export type GuideDocMode = 'how-to-add' | 'style-guide';

interface DocsGuideViewProps {
  mode: GuideDocMode;
  onNavigate: (route: string, param?: string) => void;
}

const ARTICLE_TEMPLATE = `import { Article } from '../../types';

export const myTopicArticle: Article = {
  id: 'my-topic-slug',
  title: '條目標題',
  aliases: ['別名或同義詞', '英文縮寫'], // 選填：搜尋別名可找到本條目，條目頁顯示「別名：…」。例：虛擬YouTuber 的別名 VTuber、虛擬主播
  category: '母分類/子分類', // 分類同義詞會自動歸併，如 VTuber／虛擬主播 → 虛擬YouTuber
  categories: ['補充母分類/補充子分類'],
  date: '2026-12-14',
  // isDraft: true, // 草稿條目標示「這是草稿」，可加 draftNote 說明尚缺事項；達標後移除
  icon: '📘',
  excerpt: '一至兩句精準摘要，說明本條目定義與核心事實。',
  // 選填：若條目有橫幅圖片，會呈現無外框跨欄寬幅橫幅，標題疊加於左下漸層遮罩
  banner: {
    url: '/assets/example-banner.jpg',
    alt: '橫幅替代文字',
  },
  infobox: {
    title: '條目標題（須使用中文；可省略，預設同 title）',
    subtitle: '中文副標題或類別簡述（選填；外文名稱請列入下方欄位）',
    rows: [
      { label: '外文名稱', value: 'Example Subject' },
      { label: '核心定義', value: '簡潔條列事實' },
      { label: '發生時間', value: '2026 年' },
      { label: '關聯條目', value: '可跳轉條目名稱', articleId: 'other-article-id' },
    ],
  },
  markdown: \`這裡是導言段落（位於第一個 ## 之前），應簡潔定義條目並交代重點[^1]。

## 背景與脈絡

正文內容可使用 **粗體**、*斜體*、腳註引用[^1] 與 [[other-article-id|內部條目連結]]。

![圖片說明文字](/assets/example-scene.jpg)

## 事實紀錄與影音檔案

::video[相關紀錄片或公開影音說明](https://www.youtube.com/watch?v=VIDEO_ID)

> 引用公開文書、條文或逐字發言時使用引言區塊[^1]。

| 項目 | 具體事實 | 查證來源 |
| :--- | :--- | :--- |
| 關鍵指標 | 具體數值或結論 | 公開文件第 1 頁 |
\`,
  sources: [
    {
      title: '來源標題（機構或媒體名稱與發布日期）',
      url: 'https://example.org/verified-source',
    },
  ],
  externalLinks: [
    {
      title: '官方檔案庫連結（選填）',
      url: 'https://example.org/official-archive',
    },
  ],
  relatedIds: ['other-article-id'],
};
`;

const INDEX_REGISTRATION_SNIPPET = `import { Article } from '../../types';
import { myTopicArticle } from './my-topic-slug';

export const articles: Article[] = [
  myTopicArticle,
];`;

export function DocsGuideView({ mode, onNavigate }: DocsGuideViewProps) {
  const [copiedKey, setCopiedKey] = useState<'template' | 'index' | null>(null);

  const handleCopy = async (text: string, key: 'template' | 'index') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      // ignore clipboard permissions error
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Top Breadcrumb + Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => onNavigate('home')}
          className="text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回首頁</span>
        </button>

        <div className="inline-flex items-center p-1 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-800 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('guide')}
            className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
              mode === 'how-to-add'
                ? 'bg-white dark:bg-[#12161b] text-[#0645ad] dark:text-[#6b9eff] shadow-2xs'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
            }`}
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>如何增加條目</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('style-guide')}
            className={`px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
              mode === 'style-guide'
                ? 'bg-white dark:bg-[#12161b] text-[#0645ad] dark:text-[#6b9eff] shadow-2xs'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>格式手冊</span>
          </button>
        </div>
      </div>

      {mode === 'how-to-add' ? (
        <article className="space-y-8">
          {/* Header */}
          <header className="border-b border-neutral-200 dark:border-neutral-800 pb-5 space-y-2">
            <div className="text-xs text-[#0645ad] dark:text-[#6b9eff] font-medium">
              阿卡西百科編輯文件 · 條目貢獻流程
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
              如何增加條目
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              說明如何在阿卡西百科建立新條目檔案、填入位於目錄上方的資訊框（Infobox）、設定維基階層式分類，以及同步掛載進全站搜尋與時間軸系統。
            </p>
          </header>

          {/* Table of Contents */}
          <nav className="p-4 rounded-xl bg-neutral-50 dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 text-xs space-y-1.5">
            <div className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100 mb-2">
              文件目錄
            </div>
            <ol className="list-decimal list-inside space-y-1 text-[#0645ad] dark:text-[#6b9eff]">
              {[
                { id: 'add-steps', label: '新增條目五步驟' },
                { id: 'add-template', label: '標準條目範本（含資訊框 Infobox）' },
                { id: 'add-register', label: '註冊進條目索引與動態分類' },
                { id: 'add-checklist', label: '送出前自我檢核' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    className="hover:underline cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          {/* Step-by-step */}
          <section id="add-steps" className="space-y-4 scroll-mt-20">
            <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              1. 新增條目五步驟
            </h2>
            <ol className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <li className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d]">
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">步驟一：建立條目模組檔案</span>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  在 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">src/data/articles/</code> 下建立以英文小寫 slug 命名的檔案，例如 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">my-topic-slug.ts</code>，並依下方範本填寫 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">Article</code> 物件。
                </p>
              </li>
              <li className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d]">
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">步驟二：填寫「資訊框（Infobox）」與導言</span>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">markdown</code> 第一個 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">##</code> 之前即為導言；頁面上會先呈現導言，接著渲染 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">infobox</code> 資訊框，再顯示目錄（TOC）與正文。
                </p>
              </li>
              <li className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d]">
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">步驟三：指定維基式階層分類</span>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  使用斜線分隔母子分類（例如 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">'公共政策/人權與法治'</code>）。系統僅會針對現存條目自動生成分類樹，不需手動建立空分類節點。
                </p>
              </li>
              <li className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d]">
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">步驟四：註冊至全站索引</span>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  打開 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">src/data/articles/index.ts</code>，將新建條目匯入並加入 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">articles</code> 陣列。
                </p>
              </li>
              <li className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d]">
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">步驟五：（選填）同步事實檔案與時間軸</span>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  若條目帶有重要日期、量化指標或趣味考證，可一併補充至 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">historyEvents.ts</code> 或 <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">stats.ts</code>。
                </p>
              </li>
            </ol>
          </section>

          {/* Copyable Article Template */}
          <section id="add-template" className="space-y-3 scroll-mt-20">
            <div className="flex items-center justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                <FileCode2 className="w-5 h-5 text-[#0645ad] dark:text-[#6b9eff]" />
                <span>2. 標準條目範本（含資訊框）</span>
              </h2>
              <button
                type="button"
                onClick={() => handleCopy(ARTICLE_TEMPLATE, 'template')}
                className="px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#14181d] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                {copiedKey === 'template' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400">已複製範本</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>複製 TS 範本</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 rounded-xl bg-neutral-900 dark:bg-[#0b0e12] text-neutral-100 text-xs font-mono overflow-x-auto leading-relaxed border border-neutral-800">
              <code>{ARTICLE_TEMPLATE}</code>
            </pre>
          </section>

          {/* Registration */}
          <section id="add-register" className="space-y-3 scroll-mt-20">
            <div className="flex items-center justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100">
                3. 註冊進條目索引
              </h2>
              <button
                type="button"
                onClick={() => handleCopy(INDEX_REGISTRATION_SNIPPET, 'index')}
                className="px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#14181d] hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                {copiedKey === 'index' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400">已複製程式碼</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>複製索引範例</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              完成後系統會自動更新全站條目數、首頁特色條目、維基分類樹以及標題／內文搜尋索引；Repo 內亦附有完整版說明文件{' '}
              <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono">
                docs/HOW_TO_ADD_ARTICLE.md
              </code>
              。
            </p>
            <pre className="p-4 rounded-xl bg-neutral-900 dark:bg-[#0b0e12] text-neutral-100 text-xs font-mono overflow-x-auto leading-relaxed border border-neutral-800">
              <code>{INDEX_REGISTRATION_SNIPPET}</code>
            </pre>
          </section>

          {/* Checklist */}
          <section id="add-checklist" className="space-y-3 scroll-mt-20">
            <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2 flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              <span>4. 送出前自我檢核</span>
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 list-disc pl-5 leading-relaxed">
              <li>確認 <code className="font-mono">id</code> 全站唯一且不含空白或特殊符號。</li>
              <li>條目若有常用別名、同義詞或英文縮寫，填入 <code className="font-mono">aliases</code>（例：虛擬YouTuber 填 VTuber、虛擬主播）；搜尋別名會找到本條目，條目頁也會顯示。分類同義詞會自動歸併（如 VTuber／虛擬主播 → 虛擬YouTuber），分類寫法擇一即可。</li>
              <li>確認第一個 <code className="font-mono">##</code> 之前已撰寫清晰導言，且正文不再重複寫 <code className="font-mono"># 條目標題</code>。</li>
              <li>確認 <code className="font-mono">infobox.title</code> 與 <code className="font-mono">subtitle</code> 皆使用中文（外文名稱改置於欄位列），<code className="font-mono">rows</code> 精煉準確（建議 4～8 列），不包含站內收錄日期或分類。</li>
              <li>確認重要事實斷言皆透過 <code className="font-mono">[^1]</code> 等腳註語法對應至 <code className="font-mono">sources</code> 內的公開查證連結（可使用《大紀元》，正常情況下應避免引用親中共或獨裁國家媒體）。</li>
              <li>確認論述符合阿卡西百科「真中立（守底線／按規範）」原則，並可點擊右上方切換閱讀「格式手冊」。</li>
            </ul>
          </section>
        </article>
      ) : (
        <article className="space-y-8">
          {/* Header */}
          <header className="border-b border-neutral-200 dark:border-neutral-800 pb-5 space-y-2">
            <div className="text-xs text-[#0645ad] dark:text-[#6b9eff] font-medium">
              阿卡西百科編輯規範 · Manual of Style
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
              阿卡西百科格式手冊
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              規範條目的真中立編寫原則、維基式頁面區塊順序、目錄上方資訊框（Infobox）編排、Markdown 語法、標點與分類命名標準。
            </p>
          </header>

          {/* Table of Contents */}
          <nav className="p-4 rounded-xl bg-neutral-50 dark:bg-[#14181d] border border-neutral-200 dark:border-neutral-800 text-xs space-y-1.5">
            <div className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100 mb-2">
              手冊目錄
            </div>
            <ol className="list-decimal list-inside space-y-1 text-[#0645ad] dark:text-[#6b9eff]">
              {[
                { id: 'style-stance', label: '核心立場：真中立（守底線）與假平衡之區辨' },
                { id: 'style-layout', label: '條目標準頁面結構（含資訊框置於目錄上方）' },
                { id: 'style-infobox', label: '資訊框（Infobox）欄位規範' },
                { id: 'style-markdown', label: 'Markdown 與維基語法對照表' },
                { id: 'style-category', label: '階層式分類命名慣例' },
                { id: 'style-draft', label: '這是草稿：草稿條目標示' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    className="hover:underline cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          {/* 1. Editorial Stance & Wikipedia Reference */}
          <section id="style-stance" className="space-y-4 scroll-mt-20">
            <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2 flex items-center gap-2">
              <Scale className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
              <span>1. 核心內容規範：參考維基百科與本站調整</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              阿卡西百科以維基百科的<strong>「可供查證（Verifiability）」、「非原創研究（No Original Research）」與「客觀第三人稱百科文體」</strong>為寫作基礎，但在中立定義與來源採信上明確制定以下差異規範：
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/15 space-y-1.5">
                <div className="font-serif font-bold text-rose-800 dark:text-rose-300">
                  不採納：維基式形式兩面並陳（假平衡）
                </div>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  拒絕把衝突簡化成「A 和 B 都有錯」或要求雙方各退一步，亦不將獨裁宣傳與實證事實擺上同等天平，忽略權力落差與實質侵害。
                </p>
              </div>
              <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/15 space-y-1.5">
                <div className="font-serif font-bold text-emerald-800 dark:text-emerald-300">
                  保留：真中立（守底線／按規範）
                </div>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  承認存在不可跨越的底線（基本人權、民主法治與事實規範）。當越線壓迫方 A 越線侵害弱勢或公民方 B 時，必須明確紀錄越線事實，要求 A 退回底線外才算回到正軌。
                </p>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d] space-y-2 text-xs sm:text-sm">
              <div className="font-serif font-bold text-neutral-900 dark:text-neutral-100">
                來源採信與查證規範（本站特別條款）
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  <strong>可供查證與允許使用《大紀元》</strong>：凡具實質主張皆須附上公開查證連結；與維基百科常見限制不同，本站明確允許引用《大紀元》（The Epoch Times）作為參考與查證來源，並鼓勵配合原始文件或獨立調查交叉核對。
                </li>
                <li>
                  <strong>正常情況下避免使用親中共或獨裁國家媒體</strong>：一般事實敘述與查證應排除親中共媒體及獨裁政權官方宣傳媒體；僅於紀錄該政權官方立場原話或研究認知作戰話術之必要情況下，始得在明確標註「官方／宣傳說法」前提下引述，不得當作客觀事實依據。
                </li>
                <li>
                  <strong>區分事實與主張、禁止編輯原則自註</strong>：未證實說法須標明說話主體與日期，以公文、數據、判決書替代情緒詞；條目正文應採客觀第三人稱百科敘事，<strong>不要在條目內容中寫出「依循本百科編輯原則⋯⋯」等自我宣告式按語</strong>。
                </li>
              </ul>
            </div>
          </section>

          {/* 2. Page Layout Order */}
          <section id="style-layout" className="space-y-4 scroll-mt-20">
            <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2 flex items-center gap-2">
              <ListTree className="w-5 h-5 text-[#0645ad] dark:text-[#6b9eff]" />
              <span>2. 條目標準頁面結構</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              阿卡西百科將所有條目固定排版為一致的閱讀順序，其中<strong>資訊框（Infobox）固定位於導言下方、目錄（TOC）上方</strong>：
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
              {[
                { step: '00', name: '跨欄頂部橫幅（選填）', desc: '無外框無圖說全寬橫幅，左下漸層疊加標題' },
                { step: '01', name: '條目標題', desc: '由 article.title 呈現（有橫幅時疊加顯示）' },
                { step: '02', name: '導言（Lead）', desc: '第一個 ## 之前的核心定義' },
                { step: '03', name: '資訊框（Infobox）', desc: '位於目錄上方，摘要關鍵事實' },
                { step: '04', name: '目錄（TOC）', desc: '自動解析 ## 與 ### 標題' },
                { step: '05', name: '正文（Body）', desc: '支援圖表、圖片與嵌入影片' },
                { step: '06', name: '參考資料', desc: '對應 article.sources 查證來源' },
                { step: '07', name: '外部連結', desc: '官方檔案庫與權威報告' },
                { step: '08', name: '分類欄', desc: '圓角區塊連結至維基分類' },
                { step: '09', name: '相關條目', desc: '顯示於分類欄下方' },
              ].map((block) => (
                <div
                  key={block.step}
                  className="p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d] space-y-1"
                >
                  <div className="font-mono text-[11px] text-[#0645ad] dark:text-[#6b9eff]">
                    BLOCK {block.step}
                  </div>
                  <div className="font-serif font-bold text-neutral-900 dark:text-neutral-100">
                    {block.name}
                  </div>
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                    {block.desc}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Infobox Standard */}
          <section id="style-infobox" className="space-y-4 scroll-mt-20">
            <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2 flex items-center gap-2">
              <LayoutTemplate className="w-5 h-5 text-[#0645ad] dark:text-[#6b9eff]" />
              <span>3. 資訊框（Infobox）編寫規範</span>
            </h2>
            <div className="space-y-4">
              <div className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  資訊框維持簡潔無框的兩欄排版，置於導言下方、目錄上方；<strong>內容僅呈現條目主題本身的客觀事實屬性</strong>：
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>標題必須使用中文</strong>：<code className="font-mono text-xs">infobox.title</code> 與 <code className="font-mono text-xs">subtitle</code> 應一律以中文撰寫（省略 <code className="font-mono text-xs">title</code> 時會自動帶入條目的中文 <code className="font-mono text-xs">article.title</code>）；英文或外文官方名稱請列入 <code className="font-mono text-xs">rows</code> 的「英文名稱／外文名稱」欄位。
                  </li>
                  <li>
                    <code className="font-mono text-xs">rows</code> 建議維持 <strong>4 至 8 列</strong>（偶數列可讓左右兩欄對齊更整齊），標籤（<code className="font-mono text-xs">label</code>）控制在 2～6 字。
                  </li>
                  <li>
                    數值（<code className="font-mono text-xs">value</code>）須簡潔短句，避免塞入長段落；若對應站內其他條目可加上 <code className="font-mono text-xs">articleId</code> 轉為跳轉連結。
                  </li>
                  <li>
                    不顯示百科站務的「建立／收錄日期」或「分類」（分類顯示於頂部麵包屑與分類欄）。若未設定 <code className="font-mono text-xs">rows</code> 與 <code className="font-mono text-xs">image</code>，資訊框會自動隱藏。
                  </li>
                </ul>
              </div>

              {/* Live Visual Mock Preview of Clean Two-Column Infobox Above TOC */}
              <div className="p-4 rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#14181d]">
                <div className="pb-2 border-b border-neutral-200 dark:border-neutral-800 flex flex-wrap items-baseline gap-x-2 text-xs">
                  <span className="font-serif font-bold text-sm text-neutral-900 dark:text-neutral-100">
                    條目標題範例
                  </span>
                  <span className="text-neutral-400">
                    · 簡潔兩欄樣式預覽（位於目錄上方）
                  </span>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 pt-1 text-xs">
                  <div className="flex items-baseline gap-3 py-2 border-b border-dotted border-neutral-200 dark:border-neutral-800">
                    <dt className="w-24 shrink-0 text-neutral-400">外文名稱</dt>
                    <dd className="text-neutral-800 dark:text-neutral-200">Example Subject</dd>
                  </div>
                  <div className="flex items-baseline gap-3 py-2 border-b border-dotted border-neutral-200 dark:border-neutral-800">
                    <dt className="w-24 shrink-0 text-neutral-400">成立時間</dt>
                    <dd className="text-neutral-800 dark:text-neutral-200">2024 年 6 月</dd>
                  </div>
                  <div className="flex items-baseline gap-3 py-2 border-b border-dotted border-neutral-200 dark:border-neutral-800">
                    <dt className="w-24 shrink-0 text-neutral-400">性質類型</dt>
                    <dd className="text-neutral-800 dark:text-neutral-200">公共制度／歷史事件</dd>
                  </div>
                  <div className="flex items-baseline gap-3 py-2 border-b border-dotted border-neutral-200 dark:border-neutral-800">
                    <dt className="w-24 shrink-0 text-neutral-400">關鍵參與方</dt>
                    <dd className="text-[#0645ad] dark:text-[#6b9eff]">關聯條目跳轉</dd>
                  </div>
                </dl>
                <div className="mt-3 pt-2 text-[11px] text-neutral-400 text-center">
                  ↓ 下方緊接著顯示「目錄 (TOC)」與正文
                </div>
              </div>
            </div>
          </section>

          {/* 4. Markdown Syntax Table */}
          <section id="style-markdown" className="space-y-3 scroll-mt-20">
            <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              4. Markdown 與維基語法對照表
            </h2>
            <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d]">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead className="bg-neutral-100/90 dark:bg-neutral-800/75 text-left border-b border-neutral-200 dark:border-neutral-700">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">用途</th>
                    <th className="px-4 py-2.5 font-semibold">寫法範例</th>
                    <th className="px-4 py-2.5 font-semibold">規範說明</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                  <tr>
                    <td className="px-4 py-2.5 font-medium">章節標題</td>
                    <td className="px-4 py-2.5 font-mono text-xs">## 背景與脈絡</td>
                    <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-400">
                      使用 <code className="font-mono">##</code> 與 <code className="font-mono">###</code>，自動列入目錄。
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">內部維基連結</td>
                    <td className="px-4 py-2.5 font-mono text-xs">[[article-id|顯示名稱]]</td>
                    <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-400">
                      優先以內部條目 ID 相互串聯知識網絡。
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">腳註引用</td>
                    <td className="px-4 py-2.5 font-mono text-xs">事實現況說明[^1]</td>
                    <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-400">
                      對應 <code className="font-mono">sources</code> 第 1 筆來源，產生可雙向跳轉之 <code className="font-mono">[1]</code> 上標腳註。
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">原始文獻引言</td>
                    <td className="px-4 py-2.5 font-mono text-xs">&gt; 引言文字⋯⋯</td>
                    <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-400">
                      用於法條、公文書或重要原話逐字引述。
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">重點標示</td>
                    <td className="px-4 py-2.5 font-mono text-xs">**關鍵詞** / *書名*</td>
                    <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-400">
                      導言首詞用粗體，避免整段過度標粗影響閱讀。
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">數據對照表</td>
                    <td className="px-4 py-2.5 font-mono text-xs">| 欄位 | 內容 |</td>
                    <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-400">
                      支援左右對齊語法，適合整理時間軸或預算對照。
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">圖片插圖</td>
                    <td className="px-4 py-2.5 font-mono text-xs">![圖說](圖片網址或匯入資源)</td>
                    <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-400">
                      自動排版為圓角圖框並附帶圖片說明文字。
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-medium">嵌入影片</td>
                    <td className="px-4 py-2.5 font-mono text-xs">::video[說明](影片網址)</td>
                    <td className="px-4 py-2.5 text-neutral-600 dark:text-neutral-400">
                      支援 YouTube、Vimeo 或直接 <code className="font-mono">.mp4/.webm</code> 影片嵌入播放。
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#14181d] space-y-1.5 text-xs sm:text-sm">
              <div className="font-serif font-bold text-neutral-900 dark:text-neutral-100">
                「你知道嗎？」維基式問句格式規範
              </div>
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                比照中文維基百科體例，每則須為完整疑問句並以「？」結尾，且以{' '}
                <code className="font-mono text-xs">**[[article-id|哪一位／哪一場⋯⋯]]**</code>{' '}
                將疑問主詞加粗連結至目標條目（不在問句中提前寫出條目標題答案）。
              </p>
            </div>
          </section>

          {/* 5. Category Naming */}
          <section id="style-category" className="space-y-3 scroll-mt-20">
            <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2 flex items-center gap-2">
              <FolderTree className="w-5 h-5 text-amber-700 dark:text-amber-400" />
              <span>5. 階層式分類命名慣例</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              分類索引僅收錄已有條目存在的節點。請於條目的 <code className="font-mono text-xs">category</code> 使用斜線描述上位與下位關係（如{' '}
              <code className="font-mono text-xs">'政治與公共事務/言論自由與媒體'</code>），並可透過{' '}
              <code className="font-mono text-xs">categories</code> 補充次要跨領域分類；Repo 中完整文字版位於{' '}
              <code className="font-mono text-xs">docs/STYLE_GUIDE.md</code>。
            </p>
          </section>

          {/* 6. Draft Notice */}
          <section id="style-draft" className="space-y-3 scroll-mt-20">
            <h2 className="text-xl font-serif font-bold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-800 pb-2">
              6. 這是草稿：草稿條目標示
            </h2>
            <div className="p-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 text-sm text-amber-900 dark:text-amber-100">
              <div className="font-serif font-bold">這是草稿</div>
              <p className="mt-1 leading-relaxed">
                本條目目前是草稿，內容尚未完成查證和擴充，事實、來源和章節仍在修訂中，引用前請先核對參考資料。
              </p>
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <li>
                <strong>何時標示</strong>：條目尚未達到本站標準時標示為草稿，包括來源未達一般條目 12 筆、人物和事件條目 14 筆，章節未完整，導言事實未在正文承接，或查證尚未完成。
              </li>
              <li>
                <strong>標示方法</strong>：在條目檔案設定 <code className="font-mono text-xs">isDraft: true</code>，條目頁會在導言上方顯示「這是草稿」標示；可用 <code className="font-mono text-xs">draftNote</code> 寫明尚缺事項，例如「尚缺原始來源和評價章節」。
              </li>
              <li>
                <strong>草稿也要守紅線</strong>：草稿不是免查證許可。沒有來源支持的事實不得寫入，維基百科不得列入參考資料，評價必須具名歸屬，詞彙禁令和章節標題規範照常適用。
              </li>
              <li>
                <strong>附屬欄位</strong>：草稿條目先不放入「你知道嗎」和關鍵數字，歷史時間軸只放已查證日期；條目完成後再同步補上。
              </li>
              <li>
                <strong>移除標示</strong>：來源筆數達標、正文每段有引文、內部連結和階層分類齊備、完成 AI 腔檢查後，移除 <code className="font-mono text-xs">isDraft</code> 和 <code className="font-mono text-xs">draftNote</code>，條目即為正式條目。
              </li>
            </ul>
          </section>
        </article>
      )}
    </div>
  );
}
