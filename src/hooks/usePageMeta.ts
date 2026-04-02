/**
 * @file hooks/usePageMeta.ts
 * @description Hook for page-level SEO metadata in the SPA.
 * Contains: usePageMeta() - updates title, description, keywords,
 * canonical URL, and social meta tags when routes change.
 */

import { useEffect } from 'react';

interface PageMetaOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string;
  noIndex?: boolean;
}

const SITE_NAME = 'Finance Dashboard';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }

  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }

  canonical.setAttribute('href', href);
}

export function usePageMeta({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: PageMetaOptions) {
  useEffect(() => {
    const pageTitle = `${title} | ${SITE_NAME}`;
    const pagePath = path ?? window.location.pathname;
    const canonical = new URL(pagePath, window.location.origin).toString();

    document.title = pageTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }

    upsertMeta('property', 'og:title', pageTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);

    upsertMeta('name', 'twitter:title', pageTitle);
    upsertMeta('name', 'twitter:description', description);

    upsertCanonical(canonical);
  }, [description, keywords, noIndex, path, title]);
}
