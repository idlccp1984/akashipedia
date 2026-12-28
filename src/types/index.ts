export interface NewsSource {
  title: string;
  url: string;
  author?: string; // 作者
  date?: string; // 發布日期 YYYY-MM-DD
  accessDate?: string; // 閱讀（查閱）日期 YYYY-MM-DD
  publisher?: string; // 出版社、報社或網站名
  archiveUrl?: string; // 存檔網址
  archiveDate?: string; // 存檔日期 YYYY-MM-DD
}

export interface ExternalLink {
  title: string;
  url: string;
}

export type ArticleCategory = string;

export interface CategoryNode {
  id: string;
  name: string;
  path: string;
  description: string;
  parentId: string | null;
  subcategories: string[];
}

export interface InfoboxRow {
  label: string;
  value: string;
  articleId?: string;
}

export interface ArticleInfobox {
  title?: string;
  subtitle?: string;
  image?: {
    url: string;
    caption?: string;
    alt?: string;
    page?: string; // 圖片來源頁（Wikimedia Commons 檔案頁）
  };
  rows: InfoboxRow[];
}

export interface ArticleBanner {
  url: string;
  alt?: string;
  caption?: string;
  page?: string; // 圖片來源頁（Wikimedia Commons 檔案頁）
}

export interface Article {
  id: string;
  title: string;
  /** 別名／同義詞：搜尋別名可找到本條目，條目頁也會顯示。例：虛擬YouTuber 的別名 VTuber */
  aliases?: string[];
  category: ArticleCategory;
  categories?: string[];
  date: string; // YYYY-MM-DD
  markdown: string;
  excerpt: string;
  sources: NewsSource[];
  externalLinks?: ExternalLink[];
  relatedIds: string[];
  icon: string;
  banner?: ArticleBanner;
  infobox?: ArticleInfobox;
  isDraft?: boolean; // true 時條目頁顯示「這是草稿」標示，規範見格式手冊
  draftNote?: string; // 草稿尚缺事項說明，顯示於草稿標示內
}

/**
 * 輕量條目索引：首頁、分類、搜尋標題列只需要這些欄位，
 * 不含 markdown 全文與完整來源，條目全文在開啟條目時才載入。
 * 由 scripts/generate-article-data.ts 從條目檔自動產生，勿手改。
 */
export interface ArticleMeta {
  id: string;
  title: string;
  aliases?: string[];
  category: ArticleCategory;
  categories?: string[];
  derivedCategories?: string[];
  date: string;
  excerpt: string;
  icon: string;
  relatedIds: string[];
  outgoingLinks: string[];
  sourceCount: number;
  isDraft?: boolean;
}

export interface HistoryEvent {
  date: string; // YYYY-MM-DD
  monthDay: string; // MM-DD
  year: number;
  month: number;
  day: number;
  title: string;
  articleId: string;
  articleTitle: string;
  category: string;
}

export interface StatItem {
  value: string;
  label: string;
  articleId: string;
  category?: string;
  detail?: string;
}

export interface DidYouKnowItem {
  articleId: string;
  fact: string;
  category?: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';
export type FontFamilySetting = 'default' | 'sans' | 'serif' | 'kai' | 'mono';
export type FontSizeSetting = 'sm' | 'base' | 'lg' | 'xl';
export type LineHeightSetting = 'compact' | 'normal' | 'relaxed';

export type InfoboxStyleSetting = 'classic' | 'card' | 'wiki' | 'minimal';

export interface UserSettings {
  themeMode: ThemeMode;
  monochrome: boolean;
  fontFamily: FontFamilySetting;
  fontSize: FontSizeSetting;
  lineHeight: LineHeightSetting;
  hideFootnotes: boolean;
  plainLinks: boolean;
  infoboxStyle: InfoboxStyleSetting;
}


