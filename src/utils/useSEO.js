import { useEffect } from 'react';

const SITE_NAME = 'Tinted Technologies';
const DEFAULT_TITLE = 'Enterprise Azure and AI Training | Tinted Technologies';
const DEFAULT_DESCRIPTION = 'We help organizations build lasting Azure and AI skills. Every engagement is planned around your team\'s tools, skill level and business goals.';
const DEFAULT_IMAGE = 'https://tintedtechnologies.com/og-image.png';
const BASE_URL = 'https://tintedtechnologies.com';

function setMetaTag(property, content, isName = false) {
  const attr = isName ? 'name' : 'property';
  let tag = document.querySelector(`meta[${attr}="${property}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, property);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

/**
 * Custom hook to set page-level SEO meta tags.
 * @param {Object} options
 * @param {string} options.title - Page title (will be appended with site name)
 * @param {string} [options.description] - Page description
 * @param {string} [options.path] - URL path (e.g., '/blog')
 * @param {string} [options.image] - OG image URL
 * @param {string} [options.type] - OG type ('website' or 'article')
 * @param {string} [options.publishedDate] - Article published date (ISO string)
 * @param {string} [options.author] - Article author
 */
export function useSEO({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  robots = 'index, follow',
  publishedDate,
  author,
} = {}) {
  useEffect(() => {
    // Title
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
    document.title = fullTitle;

    // Standard meta
    setMetaTag('description', description, true);
    setMetaTag('robots', robots, true);

    // Canonical
    const canonicalUrl = `${BASE_URL}${path}`;
    setCanonical(canonicalUrl);

    // Open Graph
    setMetaTag('og:title', fullTitle);
    setMetaTag('og:description', description);
    setMetaTag('og:url', canonicalUrl);
    setMetaTag('og:image', image);
    setMetaTag('og:type', type);
    setMetaTag('og:site_name', SITE_NAME);

    // Twitter
    setMetaTag('twitter:title', fullTitle, true);
    setMetaTag('twitter:description', description, true);
    setMetaTag('twitter:image', image, true);
    setMetaTag('twitter:card', 'summary_large_image', true);

    // Article-specific
    if (type === 'article' && publishedDate) {
      setMetaTag('article:published_time', publishedDate);
      if (author) {
        setMetaTag('article:author', author);
      }
    }

    // Cleanup: reset to defaults on unmount
    return () => {
      document.title = DEFAULT_TITLE;
      setMetaTag('description', DEFAULT_DESCRIPTION, true);
      setMetaTag('robots', 'index, follow', true);
      setCanonical(BASE_URL + '/');
      setMetaTag('og:title', DEFAULT_TITLE);
      setMetaTag('og:description', DEFAULT_DESCRIPTION);
      setMetaTag('og:url', BASE_URL + '/');
      setMetaTag('og:image', DEFAULT_IMAGE);
      setMetaTag('og:type', 'website');
      setMetaTag('twitter:title', DEFAULT_TITLE, true);
      setMetaTag('twitter:description', DEFAULT_DESCRIPTION, true);
      setMetaTag('twitter:image', DEFAULT_IMAGE, true);
      setMetaTag('twitter:card', 'summary_large_image', true);
    };
  }, [title, description, path, image, type, robots, publishedDate, author]);
}
