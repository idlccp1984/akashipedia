import { Article, ArticleMeta, CategoryNode } from '../types';
import { articleMeta } from './articleMeta.generated';

export const ROOT_CATEGORY_NAME = '總分類';

/**
 * 動態分類索引系統（參考維基百科階層式分類結構）：
 * 僅收錄「實際存在於條目中」的分類，不預設任何空分類節點。
 * 若條目使用「母分類/子分類」或指定多層分類，將自動建立對應的階層關係；
 * 若後續需要自訂階層或分類說明，可在此擴充對應設定。
 */

/**
 * 由資訊框自動衍生的分類按鈕（比照維基百科「1995年出生」「2018年建立」式分類）：
 * 出生年份 → 「出生年份/YYYY年出生」；成立年份 → 「建立年份/YYYY年建立」。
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

export function getArticleCategoryPaths(
  article: Pick<ArticleMeta, 'category' | 'categories' | 'derivedCategories'>
): string[] {
  return [article.category, ...(article.categories || []), ...(article.derivedCategories || [])]
    .map((c) => c.trim())
    .filter(Boolean);
}

function buildExistingCategoryNodes(sourceArticles: ArticleMeta[]): CategoryNode[] {
  if (sourceArticles.length === 0) {
    return [];
  }

  const nodeMap = new Map<string, CategoryNode>();

  const ensureNode = (name: string, parentId: string | null): CategoryNode => {
    const existing = nodeMap.get(name);
    if (existing) {
      if (parentId && !existing.parentId) {
        existing.parentId = parentId;
      }
      return existing;
    }
    const created: CategoryNode = {
      id: encodeURIComponent(name),
      name,
      description: `收錄歸屬於「${name}」之現存百科條目。`,
      parentId,
      subcategories: [],
    };
    nodeMap.set(name, created);
    return created;
  };

  const linkParentChild = (parentName: string, childName: string) => {
    if (parentName === childName) return;
    const parentNode = ensureNode(parentName, parentName === ROOT_CATEGORY_NAME ? null : ROOT_CATEGORY_NAME);
    const childNode = ensureNode(childName, parentName);
    if (!parentNode.subcategories.includes(childName)) {
      parentNode.subcategories.push(childName);
    }
    childNode.parentId = parentName;
  };

  for (const art of sourceArticles) {
    const rawCats = getArticleCategoryPaths(art);

    for (const raw of rawCats) {
      if (raw.includes('/')) {
        const segments = raw.split('/').map((s) => s.trim()).filter(Boolean);
        let prev = ROOT_CATEGORY_NAME;
        for (const seg of segments) {
          linkParentChild(prev, seg);
          prev = seg;
        }
      } else {
        linkParentChild(ROOT_CATEGORY_NAME, raw);
      }
    }
  }

  const root = nodeMap.get(ROOT_CATEGORY_NAME);
  if (root) {
    root.description = '阿卡西百科現存條目之頂層分類入口，僅顯示已有條目收錄的分類。';
  }

  return Array.from(nodeMap.values());
}

export const wikiCategories: CategoryNode[] = buildExistingCategoryNodes(articleMeta);

const categoryMap = new Map(wikiCategories.map((c) => [c.name, c]));

export function getExistingCategoriesCount(): number {
  return wikiCategories.filter((c) => c.name !== ROOT_CATEGORY_NAME).length;
}

export function getCategoryNode(name: string): CategoryNode | undefined {
  if (name === ROOT_CATEGORY_NAME) {
    return (
      categoryMap.get(ROOT_CATEGORY_NAME) || {
        id: 'root',
        name: ROOT_CATEGORY_NAME,
        description: '阿卡西百科分類索引僅收錄實際存在條目之分類。',
        parentId: null,
        subcategories: [],
      }
    );
  }
  return categoryMap.get(name);
}

export function getTopLevelCategories(): CategoryNode[] {
  const root = categoryMap.get(ROOT_CATEGORY_NAME);
  if (!root) return [];
  return root.subcategories
    .map((name) => categoryMap.get(name))
    .filter((c): c is CategoryNode => Boolean(c));
}

export function getCategoryBreadcrumbs(name: string): CategoryNode[] {
  if (name === ROOT_CATEGORY_NAME) {
    return [getCategoryNode(ROOT_CATEGORY_NAME)!];
  }
  const trail: CategoryNode[] = [];
  let current = categoryMap.get(name);
  const visited = new Set<string>();
  while (current && !visited.has(current.name)) {
    visited.add(current.name);
    trail.unshift(current);
    current = current.parentId ? categoryMap.get(current.parentId) : undefined;
  }
  if (trail.length > 0 && trail[0].name !== ROOT_CATEGORY_NAME) {
    trail.unshift(getCategoryNode(ROOT_CATEGORY_NAME)!);
  }
  return trail;
}

export function getDescendantCategoryNames(name: string): string[] {
  const result = new Set<string>([name]);
  const queue = [name];
  while (queue.length > 0) {
    const currName = queue.shift()!;
    const node = categoryMap.get(currName);
    if (!node) continue;
    for (const sub of node.subcategories) {
      if (!result.has(sub)) {
        result.add(sub);
        queue.push(sub);
      }
    }
  }
  return Array.from(result);
}

export function getArticlesInCategory(
  categoryName: string,
  allArticles: ArticleMeta[],
  includeSubcategories = true
): ArticleMeta[] {
  if (categoryName === ROOT_CATEGORY_NAME || categoryName === '全部') {
    return allArticles;
  }
  const allowed = includeSubcategories
    ? new Set(getDescendantCategoryNames(categoryName))
    : new Set([categoryName]);

  return allArticles.filter((art) => {
    const artCats = getArticleCategoryPaths(art)
      .flatMap((c) => c.split('/').map((s) => s.trim()))
      .filter(Boolean);
    return artCats.some((c) => allowed.has(c));
  });
}
