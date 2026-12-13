import type { BlogArticle } from '../types/heritage';

const DEFAULT_TITLE = 'Lissasfa Mémoires – Histoire & Culture à Casablanca';
const DEFAULT_DESCRIPTION =
  "Explorez l'histoire, le patrimoine architectural, la carte interactive et les chroniques culturelles de Lissasfa à Casablanca par Aziz MUSTAPHI.";

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonical(url: string) {
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);
}

export function updatePageSeo(article?: BlogArticle | null) {
  const baseUrl = window.location.origin + window.location.pathname;

  if (!article) {
    document.title = DEFAULT_TITLE;
    setMetaTag('meta[name="description"]', 'name', 'description', DEFAULT_DESCRIPTION);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', DEFAULT_TITLE);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', DEFAULT_DESCRIPTION);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', baseUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', DEFAULT_TITLE);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', DEFAULT_DESCRIPTION);
    setCanonical(baseUrl);

    const dynamicArticleScript = document.getElementById('article-jsonld');
    if (dynamicArticleScript) {
      dynamicArticleScript.remove();
    }
    return;
  }

  const pageTitle = `${article.title} | Lissasfa Mémoires`;
  const pageDesc = article.excerpt.slice(0, 158);
  const articleUrl = `${baseUrl}?article=${encodeURIComponent(article.slug)}`;

  document.title = pageTitle;
  setMetaTag('meta[name="description"]', 'name', 'description', pageDesc);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', pageTitle);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', pageDesc);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', articleUrl);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', pageDesc);
  setCanonical(articleUrl);

  let script = document.getElementById('article-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'article-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    alternativeHeadline: article.subtitle,
    description: article.excerpt,
    datePublished: article.publishedIso,
    inLanguage: 'fr',
    keywords: article.seoKeywords.join(', '),
    author: {
      '@type': 'Person',
      name: article.author,
      jobTitle: article.authorRole,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Lissasfa Mémoires',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };

  script.textContent = JSON.stringify(jsonLd);
}
