import { Article, ArticleMeta, CategoryNode } from '../types';
import { articleMeta } from './articleMeta.generated';

export const ROOT_CATEGORY_NAME = '總分類';

/**
 * 分類系統：
 * - 不設固定大主題：母分類照條目原寫法，一個子分類可以同時掛在
 *   多個母分類下（例如「台灣」同時在社會、經濟、地理之下）。
 *   只做寫法正規化：臺/台統一、分類同義詞歸併（VTuber→虛擬YouTuber）。
 * - 節點以「完整路徑」為身分，同名子分類在不同母分類下是不同節點，
 *   不再互相覆蓋（舊版以名稱為鍵會合併，計數與階層都會錯）。
 */

/** 分類同義詞：子分類寫法不同但指同一概念時，歸併到標準寫法。 */
const LEAF_ALIASES: Record<string, string> = {
  VTuber: '虛擬YouTuber',
  Vtuber: '虛擬YouTuber',
  vtuber: '虛擬YouTuber',
  虛擬主播: '虛擬YouTuber',
  AI: '人工智慧',
  TSMC: '台積電',
};

/** 頂層大類顯示順序（未列出的排後面，依篇數）。 */
const DERIVED_TOPS = ['出生年份', '逝世年份', '建立年份', '出生地'];

/** 把一條原始分類路徑正規化：臺/台統一、子分類同義詞歸併，母分類照原寫法。 */
export function normalizeCategoryPath(raw: string): string {
  const segments = raw
    .split('/')
    .map((s) => s.trim().replace(/臺/g, '台'))
    .filter(Boolean);
  if (segments.length === 0) return '';
  for (let i = 1; i < segments.length; i++) {
    segments[i] = LEAF_ALIASES[segments[i]] || segments[i];
  }
  return segments.filter((seg, i) => i === 0 || seg !== segments[i - 1]).join('/');
}

/**
 * 由資訊框自動衍生的分類（比照維基百科「1995年出生」「2018年建立」式分類）。
 */
export function getDerivedCategories(article: Pick<Article, 'infobox'>): string[] {
  const derived: string[] = [];
  for (const row of article.infobox?.rows || []) {
    const yearMatch = row.value.trim().match(/^(\d{4})年/);
    if (!yearMatch) continue;
    const year = yearMatch[1];
    if (row.label.includes('出生')) {
      derived.push(`出生年份/${year}年出生`);
    } else if (['逝世', '去世', '逝'].some((k) => row.label.includes(k))) {
      derived.push(`逝世年份/${year}年逝世`);
    } else if (['成立', '創立', '建立', '設立', '創黨', '創辦', '創校', '發行', '推出', '上市', '開播', '首播'].some((k) => row.label.includes(k))) {
      derived.push(`建立年份/${year}年建立`);
    }
  }
  for (const row of article.infobox?.rows || []) {
    if (row.label.includes('出生地')) {
      const place = row.value.split(/[，,、（(]/)[0].trim();
      if (place && place.length >= 2 && place.length <= 12 && !/\d/.test(place)) {
        derived.push(`出生地/${place}出生`);
      }
    }
  }
  return Array.from(new Set(derived));
}

/** 條目的全部標準分類路徑（主分類＋附加分類＋衍生分類，已正規化、去重）。 */
export function getArticleCategoryPaths(
  article: Pick<ArticleMeta, 'category' | 'categories' | 'derivedCategories'>
): string[] {
  return Array.from(
    new Set(
      [article.category, ...(article.categories || []), ...(article.derivedCategories || [])]
        .map(normalizeCategoryPath)
        .filter(Boolean)
    )
  );
}

function buildCategoryNodes(sourceArticles: ArticleMeta[]): CategoryNode[] {
  const nodeMap = new Map<string, CategoryNode>();

  const ensureNode = (path: string): CategoryNode => {
    const existing = nodeMap.get(path);
    if (existing) return existing;
    const segments = path.split('/');
    const name = segments[segments.length - 1];
    const parentPath = segments.length > 1 ? segments.slice(0, -1).join('/') : ROOT_CATEGORY_NAME;
    const node: CategoryNode = {
      id: encodeURIComponent(path),
      name,
      path,
      description:
        path === ROOT_CATEGORY_NAME
          ? '阿卡西百科現存條目之頂層分類入口，僅顯示已有條目收錄的分類。'
          : `收錄歸屬於「${name}」之現存百科條目。`,
      parentId: path === ROOT_CATEGORY_NAME ? null : parentPath,
      subcategories: [],
    };
    nodeMap.set(path, node);
    if (path !== ROOT_CATEGORY_NAME) {
      const parent = ensureNode(parentPath);
      if (!parent.subcategories.includes(path)) parent.subcategories.push(path);
    }
    return node;
  };

  ensureNode(ROOT_CATEGORY_NAME);
  for (const art of sourceArticles) {
    for (const path of getArticleCategoryPaths(art)) ensureNode(path);
  }
  return Array.from(nodeMap.values());
}

export const wikiCategories: CategoryNode[] = buildCategoryNodes(articleMeta);

const categoryByPath = new Map(wikiCategories.map((c) => [c.path, c]));

/** 每個分類路徑（含子分類）收錄的不重複條目數，建索引時一次算好。 */
const articleCountByPath = new Map<string, number>();
{
  const idsByPath = new Map<string, Set<string>>();
  for (const art of articleMeta) {
    for (const path of getArticleCategoryPaths(art)) {
      const segments = path.split('/');
      for (let i = 1; i <= segments.length; i++) {
        const prefix = segments.slice(0, i).join('/');
        if (!idsByPath.has(prefix)) idsByPath.set(prefix, new Set());
        idsByPath.get(prefix)!.add(art.id);
      }
    }
  }
  for (const [path, ids] of idsByPath) articleCountByPath.set(path, ids.size);
  articleCountByPath.set(ROOT_CATEGORY_NAME, articleMeta.length);
}

export function getCategoryArticleCount(path: string): number {
  const node = getCategoryNode(path);
  return node ? articleCountByPath.get(node.path) || 0 : 0;
}

export function getExistingCategoriesCount(): number {
  return wikiCategories.filter((c) => c.path !== ROOT_CATEGORY_NAME).length;
}

/**
 * 以完整路徑找分類；只給葉子名稱時（舊連結、條目頁標籤）找同名中篇數最多者。
 */
export function getCategoryNode(nameOrPath: string): CategoryNode | undefined {
  if (!nameOrPath || nameOrPath === '全部' || nameOrPath === 'all') {
    return categoryByPath.get(ROOT_CATEGORY_NAME);
  }
  const normalized = normalizeCategoryPath(nameOrPath);
  const byPath = categoryByPath.get(normalized);
  if (byPath) return byPath;
  const sameName = wikiCategories.filter((c) => c.name === normalized);
  if (sameName.length === 0) return undefined;
  return sameName.sort(
    (a, b) => (articleCountByPath.get(b.path) || 0) - (articleCountByPath.get(a.path) || 0)
  )[0];
}

export function getTopLevelCategories(): CategoryNode[] {
  const root = categoryByPath.get(ROOT_CATEGORY_NAME);
  if (!root) return [];
  return root.subcategories
    .map((path) => categoryByPath.get(path))
    .filter((c): c is CategoryNode => Boolean(c))
    .sort((a, b) => {
      const da = DERIVED_TOPS.includes(a.name) ? 1 : 0;
      const db = DERIVED_TOPS.includes(b.name) ? 1 : 0;
      if (da !== db) return da - db;
      return (
        (articleCountByPath.get(b.path) || 0) - (articleCountByPath.get(a.path) || 0) ||
        a.name.localeCompare(b.name, 'zh-Hant-TW-u-co-stroke')
      );
    });
}

/** 子分類節點，依收錄篇數多到少、同篇數依筆劃。 */
export function getChildCategories(path: string): CategoryNode[] {
  const node = getCategoryNode(path);
  if (!node) return [];
  return node.subcategories
    .map((p) => categoryByPath.get(p))
    .filter((c): c is CategoryNode => Boolean(c))
    .sort(
      (a, b) =>
        (articleCountByPath.get(b.path) || 0) - (articleCountByPath.get(a.path) || 0) ||
        a.name.localeCompare(b.name, 'zh-Hant-TW-u-co-stroke')
    );
}

export function getCategoryBreadcrumbs(nameOrPath: string): CategoryNode[] {
  const node = getCategoryNode(nameOrPath);
  if (!node) return [];
  if (node.path === ROOT_CATEGORY_NAME) return [node];
  const segments = node.path.split('/');
  const trail = [categoryByPath.get(ROOT_CATEGORY_NAME)!];
  for (let i = 1; i <= segments.length; i++) {
    const n = categoryByPath.get(segments.slice(0, i).join('/'));
    if (n) trail.push(n);
  }
  return trail;
}

export function getArticlesInCategory(
  categoryNameOrPath: string,
  allArticles: ArticleMeta[],
  includeSubcategories = true
): ArticleMeta[] {
  const node = getCategoryNode(categoryNameOrPath);
  if (!node || node.path === ROOT_CATEGORY_NAME) return allArticles;
  const prefix = node.path + '/';
  return allArticles.filter((art) =>
    getArticleCategoryPaths(art).some((p) =>
      includeSubcategories ? p === node.path || p.startsWith(prefix) : p === node.path
    )
  );
}

/**
 * 一個分類的全部上層分類（維基百科式）：同名子分類可掛在多個母分類下，
 * 例如「台灣」同時在社會、經濟之下，兩邊都列出來。
 * 回傳母分類節點（去重、依篇數排序），根分類不列。
 */
export function getParentCategories(path: string): CategoryNode[] {
  const node = getCategoryNode(path);
  if (!node || node.path === ROOT_CATEGORY_NAME) return [];
  const parents = new Map<string, CategoryNode>();
  for (const candidate of wikiCategories) {
    if (candidate.name !== node.name || candidate.path === ROOT_CATEGORY_NAME) continue;
    const parentPath = candidate.parentId;
    if (!parentPath) continue;
    // 母分類的主上層分類是總分類（維基百科式），也要列出來
    const parent =
      parentPath === ROOT_CATEGORY_NAME
        ? ({ id: ROOT_CATEGORY_NAME, name: ROOT_CATEGORY_NAME, path: ROOT_CATEGORY_NAME } as CategoryNode)
        : categoryByPath.get(parentPath);
    if (parent) parents.set(parent.path, parent);
  }
  return Array.from(parents.values()).sort(
    (a, b) => (articleCountByPath.get(b.path) || 0) - (articleCountByPath.get(a.path) || 0)
  );
}
