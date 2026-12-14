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
  columnId?: string;
  isMainBiography?: boolean;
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

export interface TopicColumn {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  badge: string;
  lead: string;
  coreQuestions: string[];
  articleIds: string[];
}
