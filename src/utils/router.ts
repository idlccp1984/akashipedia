/**
 * 路徑式路由：網址長得像維基百科（/article/<id>/、/categories/<分類>/），
 * 舊的 hash 網址（#article?id=<id>）進站時自動換成新網址，不會壞。
 * GitHub Pages 深連結靠 build 產生的 404.html 與條目靜態頁接住。
 */
import { CATEGORY_NAME_BY_SLUG, CATEGORY_SLUGS } from '../data/categorySlugs';

const BASE = import.meta.env.BASE_URL; // '/akashipedia/'（部署）或 '/'（本機）

export const ROUTE_EVENT = 'akashipedia:route';

/** 站內路徑 → 完整網址路徑 */
export const sitePath = (path: string) => `${BASE}${path.replace(/^\//, '')}`;

/** 分類網址：/categories/<英文代碼>/（傳完整路徑時取最後一段） */
export const categoryPath = (nameOrPath: string) => {
  const leaf = nameOrPath.split('/').at(-1) || nameOrPath;
  return sitePath(`categories/${CATEGORY_SLUGS[leaf] || encodeURIComponent(leaf)}/`);
};

/** 條目網址 */
export const articlePath = (id: string) => sitePath(`article/${id}/`);

/** 換頁：pushState 後通知 App 重新解析路由 */
export function navigate(path: string) {
  const url = path.startsWith(BASE) || path.startsWith('http') ? path : sitePath(path);
  if (url !== window.location.pathname + window.location.search + window.location.hash) {
    window.history.pushState(null, '', url);
  }
  window.dispatchEvent(new Event(ROUTE_EVENT));
}

/**
 * 把目前網址翻成 App 既有的路由字串（舊 hash 格式），
 * 讓解析邏輯不用重寫：/article/taiwan/#生平 → article?id=taiwan#生平
 */
export function currentRouteString(): string {
  const { pathname, search, hash } = window.location;
  const rel = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname.replace(/^\//, '');
  const section = hash.startsWith('#') && !hash.startsWith('#article') && !hash.startsWith('#/')
    ? hash.slice(1)
    : '';
  const legacy = hash.replace(/^#\/?/, '').trim();

  if (rel.startsWith('article/')) {
    const id = decodeURIComponent(rel.slice('article/'.length).replace(/\/$/, ''));
    return `article?id=${id}${section ? `#${section}` : ''}`;
  }
  if (rel.startsWith('categories/')) {
    const seg = decodeURIComponent(rel.slice('categories/'.length).replace(/\/$/, ''));
    const cat = CATEGORY_NAME_BY_SLUG[seg] || seg; // 英文代碼或舊中文名稱都認
    return cat ? `categories?cat=${encodeURIComponent(cat)}` : 'categories';
  }
  const simple: Record<string, string> = {
    'categories/': 'categories',
    'redlinks/': 'redlinks',
    'about/': 'about',
    'guide/': 'guide',
    'style-guide/': 'style-guide',
    'archive/': `archive${search}`,
    'search/': `search${search}`,
  };
  if (simple[rel]) return simple[rel];
  if (legacy) return legacy;
  return '';
}

/** 路由字串 → 好看的路徑（解析完後把網址列換成這個，不留 hash 格式） */
export function cleanPathFor(route: string): string {
  const [main, section] = route.split('#');
  const suffix = section ? `#${section}` : '';
  if (!main) return sitePath('');
  if (main.startsWith('article?')) {
    const id = new URLSearchParams(main.slice(main.indexOf('?') + 1)).get('id') || '';
    return `${articlePath(id)}${suffix}`;
  }
  if (main.startsWith('article/')) return `${articlePath(main.split('/')[1])}${suffix}`;
  if (main.startsWith('categories?')) {
    const cat = new URLSearchParams(main.slice(main.indexOf('?') + 1)).get('cat') || '';
    return categoryPath(cat);
  }
  if (main.startsWith('search?')) return sitePath(`search/${main.slice(main.indexOf('?'))}`);
  if (main.startsWith('archive?')) return sitePath(`archive/${main.slice(main.indexOf('?'))}`);
  const known = ['categories', 'redlinks', 'about', 'guide', 'style-guide', 'archive', 'search'];
  if (known.includes(main)) return sitePath(`${main}/`);
  return sitePath('');
}

/** 把網址列同步成好看路徑（不新增歷史紀錄） */
export function syncCleanUrl(route: string) {
  const clean = cleanPathFor(route);
  const now = window.location.pathname + window.location.search + window.location.hash;
  if (clean !== now) window.history.replaceState(null, '', clean);
}
