# 如何增加條目（阿卡西百科編輯與貢獻指南）

本文件說明如何在 **阿卡西百科** 新增一篇符合格式規範與查證標準的百科條目，並同步整合進全站搜尋、分類樹、資訊框（Infobox）及事實檔案系統。

> 寫作語氣、結構順序、資訊框設計與中立立場標準，請同步參閱 [`STYLE_GUIDE.md`](./STYLE_GUIDE.md)（站內入口：`#style-guide`）。事實查證、來源可靠度、摘要句子不可變性、評價實名歸屬和詞彙禁令等核心紅線，參閱 [`CORE_PRINCIPLES.md`](./CORE_PRINCIPLES.md)。

---

## 一、快速新增流程總覽

1. **建立條目檔案**：在 `src/data/articles/` 目錄下新增 `<slug>.ts`（例如 `src/data/articles/example-topic.ts`）。
2. **匯出並註冊條目**：於 `src/data/articles/index.ts` 匯入該條目物件，加入 `articles` 陣列。
3. **（選填）設定別名轉址**：若有舊連結或常見別稱，於 `src/App.tsx` 的 `ARTICLE_ALIASES` 與 `src/utils/markdownParser.tsx` 的 `WIKILINK_ALIASES` 登錄映射。
4. **（選填）補充時間軸與數字檔案**：
   - 歷史上的今天事件：`src/data/historyEvents.ts`（`allHistoryEvents`）
   - 關鍵數字檔案與「你知道嗎？」：`src/data/stats.ts`（`statsData`、`didYouKnowData`）
5. **驗證建置與型別檢查**：執行 `npm run lint` 與 `npm run build`，確認無 TypeScript 錯誤與格式問題。

---

## 二、條目資料結構（`Article` 型別定義）

每篇條目都是一個符合 `src/types/index.ts` 中 `Article` 介面的 TypeScript 物件：

```ts
import { Article } from '../../types';

export const myTopicArticle: Article = {
  id: 'my-topic-slug', // 網址與內部連結唯一識別碼（建議小寫英數與連字號）
  title: '條目標題',
  category: '母分類/子分類', // 支援以「/」建立多層維基分類階層
  categories: ['補充母分類/補充子分類'], // 選填：附加分類
  date: '2026-12-14', // 收錄或最後實質修訂日期（YYYY-MM-DD）
  // isDraft: true, // 草稿條目標示「這是草稿」，可加 draftNote 說明尚缺事項；達標後移除（見格式手冊第六節）
  icon: '📘', // 清單與搜尋結果圖示（單一 emoji）
  excerpt: '一至兩句精準摘要，供首頁特色條目、搜尋結果與 SEO meta description 使用。',

  // 選填：跨欄頂部橫幅（設定 banner.url 時自動呈現無外框無圖說全寬橫幅，標題疊加於左下漸層遮罩）
  banner: {
    url: '/assets/example-banner.jpg',
    alt: '無障礙替代文字',
  },

  // 資訊框（會自動渲染於「導言」下方、「目錄」上方）
  infobox: {
    title: '條目標題（須使用中文；可省略，預設同 article.title）',
    subtitle: '中文副標題或類別簡述（選填；外文名稱請列入下方 rows）',
    image: {
      url: '/assets/example.jpg', // 選填：支援站內匯入圖片或完整圖片 URL
      caption: '圖片說明文字（須附背景與年代）',
      alt: '無障礙替代文字',
    },
    rows: [
      { label: '外文名稱', value: 'Example Subject' },
      { label: '核心定義', value: '簡潔條列事實' },
      { label: '發生時間', value: '2026 年' },
      { label: '關鍵當事方', value: '可點擊跳轉至另一條目', articleId: 'other-article-id' },
    ],
  },

  markdown: `這裡是導言段落（位於第一個 ## 標題之前）。導言首句使用「是……」判斷句，首個主語加粗且不加內部連結；導言不掛引文標籤，核心事實在正文章節逐句掛載引文。

## 背景

正文內容可使用 **粗體**、*斜體*、腳註引用[^1]、內部條目連結 [[other-article-id|關聯條目名稱]]、圖片與表格。

![圖片說明文字](/assets/example-scene.jpg)

## 紀錄

::video[相關紀錄片或影音來源說明](https://www.youtube.com/watch?v=VIDEO_ID)

> 引用原始公文書、判決書或公開逐字稿時使用引言區塊[^1]。

| 項目 | 內容 | 查證來源 |
| :--- | :--- | :--- |
| 示例欄位 | 具體數據或事實 | 公開報告第 12 頁 |
`,

  sources: [
    {
      title: '來源標題',
      url: 'https://example.org/verified-report',
      author: '作者姓名', // 選填
      date: '2026-12-16', // 發布日期 YYYY-MM-DD
      accessDate: '2026-12-16', // 閱讀（查閱）日期 YYYY-MM-DD
      publisher: '出版社、報社或網站名',
      // archiveUrl: 'https://web.archive.org/...', // 選填：存檔網址
      // archiveDate: '2026-12-16', // 選填：存檔日期
    },
  ],

  externalLinks: [
    {
      title: '官方檔案或延伸閱讀連結標題',
      url: 'https://example.org/official-archive',
    },
  ],

  relatedIds: ['other-article-id'],
};
```

---

## 三、註冊條目至索引

完成條目檔後，打開 `src/data/articles/index.ts` 並匯入：

```ts
import { Article } from '../../types';
import { myTopicArticle } from './my-topic-slug';

export const articles: Article[] = [
  myTopicArticle,
];
```

### 自動聯動機制說明

條目註冊進 `articles` 後，網站會自動完成以下處理：

1. **動態維基分類樹（`src/data/categories.ts`）**：系統僅收錄實際存在於 `articles` 的分類。使用 `'公共政策/人權與法治'` 會自動在「總分類 → 公共政策 → 人權與法治」建立兩層節點。
2. **首頁特色條目與搜尋索引（`src/utils/search.ts`）**：自動納入全站標題與內文即時檢索。
3. **資訊框（Infobox）純維基事實呈現**：採用簡潔雙欄排版並固定顯示於 **目錄（TOC）上方**，僅渲染自訂 `infobox.rows` 與選填圖片（`infobox.image`），比照維基百科不自動顯示收錄／建立日期或分類；若未填寫任何事實欄位或圖片，頁面會自動隱藏資訊框。
4. **自動目錄（TOC）**：解析正文中的 `##` 與 `###` 標題自動產生可折疊目錄，並於最末加上「參考資料」。

---

## 四、上線前自我檢核清單

- [ ] `id` 全站唯一，且僅包含小寫英文字母、數字與 `-`。
- [ ] 第一個 `##` 之前已有完整的「導言（Lead）」段落。
- [ ] 已填寫中文 `infobox.title`／`subtitle` 與結構化重點欄位（外文名稱列於 `rows`），且不超過 10 列以免資訊框過長。
- [ ] 若有補充至「你知道嗎？（`didYouKnowData`）」，須採用維基百科式疑問句格式（`**[[article-id|哪⋯⋯]]**⋯⋯？`）。
- [ ] 所有重大事實陳述皆透過 `[^1]` 等腳註語法對應至 `sources` 的公開查證連結；腳註編號依 `sources` 陣列順序對應，正文不要再寫 `[^1]:` 腳註定義，避免參考資料重複顯示（可使用《大紀元》，正常情況下盡量不使用親中共或獨裁國家媒體）。
- [ ] 立場參考維基百科可供查證與非原創研究架構，同時堅持阿卡西百科「真中立（守底線／按規範）」原則，不採維基式形式兩面並陳。
- [ ] 條目生成後已做 AI 腔檢查：正文沒有「某媒體報導……」包裝無爭議事實、沒有羅列報導證明關注度、沒有把編輯者分析歸因給來源、沒有「在社群媒體相當活躍」等空句。
- [ ] 已逐項通過 [`CORE_PRINCIPLES.md`](./CORE_PRINCIPLES.md) 的稽核清單，包含事實查證、來源分級、摘要句子不可變性、評價實名歸屬、詞彙禁令、單一名詞章節標題和導言鏡像對稱。
- [ ] 已執行 `npm run lint` 與 `npm run build` 確認零錯誤。






## 擴充檢查清單（2026-12-16 修訂）

- [ ] 來源至少 12 筆（人物、事件至少 14 筆），已參考維基百科來源清單找原始來源，維基百科未入庫。
- [ ] 正文每段至少一個 `[^編號]` 引文，重要事實句句掛引文。
- [ ] 內部連結至少 8 個：已建立條目用 `[[id|名稱]]`，未建立主題也加連結形成紅鏈。
- [ ] `categories` 設定多個「母分類/子分類」分類。
- [ ] 內容詳細，章節完整，使用 `##` 和 `###` 標題。
- [ ] 已同步放置「你知道嗎」、關鍵數字和歷史時間軸資料。
- [ ] 未達標準的條目已設定 `isDraft: true` 顯示「這是草稿」標示，並以 `draftNote` 寫明尚缺事項；達標後移除標示再同步「你知道嗎」和關鍵數字。
