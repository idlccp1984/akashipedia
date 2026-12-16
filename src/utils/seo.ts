// Page metadata: title and share image follow the current page.
export interface SeoOptions {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
}

export function updateDocumentSeo({
  title,
  description,
  url,
  image = '/og-preview.jpg',
  type = 'website',
  publishedTime,
}: SeoOptions) {
  const baseTitle = '阿卡西百科（測試版）';
  const fullTitle = title ? `${title} – ${baseTitle}` : `${baseTitle} – 基於事實與客觀底線的自由民主百科全書`;
  const metaDesc =
    description ||
    '收錄各種內容、自由民主價值觀的線上百科，堅持根據事實與客觀規範立場，拒絕各打五十大板的假中立。';

  document.title = fullTitle;

  const setMeta = (attrName: string, attrVal: string, content: string) => {
    let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('name', 'description', metaDesc);
  setMeta('property', 'og:title', fullTitle);
  setMeta('property', 'og:description', metaDesc);
  setMeta('property', 'og:type', type);
  setMeta('property', 'og:image', image);
  setMeta('property', 'og:image:secure_url', image);
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', fullTitle);
  setMeta('name', 'twitter:description', metaDesc);
  setMeta('name', 'twitter:image', image);

  if (url) {
    setMeta('property', 'og:url', url);
  }

  const scriptId = 'dynamic-seo-jsonld';
  let jsonLdScript = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = scriptId;
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }

  const structuredData =
    type === 'article'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description: metaDesc,
          image: image,
          datePublished: publishedTime,
          inLanguage: 'zh-TW',
          publisher: {
            '@type': 'Organization',
            name: baseTitle,
          },
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: fullTitle,
          description: metaDesc,
          image: image,
          inLanguage: 'zh-TW',
        };

  jsonLdScript.textContent = JSON.stringify(structuredData);
}

