export interface NewsSource {
  title: string;
  url: string;
}

export interface ExternalLink {
  title: string;
  url: string;
}

export type ArticleCategory = string;

export interface CategoryNode {
  id: string;
  name: string;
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
  };
  rows: InfoboxRow[];
}

export interface ArticleBanner {
  url: string;
  alt?: string;
  caption?: string;
}

export interface Article {
  id: string;
  title: string;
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

export interface UserSettings {
  themeMode: ThemeMode;
  monochrome: boolean;
  fontFamily: FontFamilySetting;
  fontSize: FontSizeSetting;
  lineHeight: LineHeightSetting;
  hideFootnotes: boolean;
  plainLinks: boolean;
}

