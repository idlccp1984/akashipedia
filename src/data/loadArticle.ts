import type { Article } from '../types';
import { articleModulePaths } from './articleMeta.generated';
import { articleBanners } from './articleBanners';
import { articleImages } from './articleImages';

// 每篇條目各自成一個 chunk，開啟條目時才載入該篇全文。
const articleModules = import.meta.glob('./articles/*.ts') as Record<
  string,
  () => Promise<Record<string, unknown>>
>;

const cache = new Map<string, Promise<Article | undefined>>();

function enhance(article: Article): Article {
  // 與 articles/index.ts 相同：未設橫幅／資訊框圖片時套用自由授權圖片登記表
  let result = article;
  const banner = articleBanners[article.id];
  if (banner && !result.banner) {
    result = {
      ...result,
      banner: { url: banner.url, caption: banner.caption, alt: article.title, page: banner.page },
    };
  }
  const image = articleImages[article.id];
  if (image && !result.infobox?.image) {
    result = {
      ...result,
      infobox: {
        title: article.title,
        rows: [],
        ...result.infobox,
        image: { url: image.url, caption: image.caption, alt: article.title, page: image.page },
      },
    };
  }
  return result;
}

export function loadArticle(id: string): Promise<Article | undefined> {
  const cached = cache.get(id);
  if (cached) return cached;

  const path = articleModulePaths[id];
  const loader = path ? articleModules[path] : undefined;
  if (!loader) return Promise.resolve(undefined);

  const promise = loader()
    .then((mod) => {
      const found = Object.values(mod).find(
        (value): value is Article =>
          Boolean(value) &&
          typeof value === 'object' &&
          (value as Article).id === id &&
          typeof (value as Article).markdown === 'string'
      );
      return found ? enhance(found) : undefined;
    })
    .catch(() => {
      cache.delete(id);
      return undefined;
    });
  cache.set(id, promise);
  return promise;
}
