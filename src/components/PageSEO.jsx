import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_OG_IMAGE = 'https://ldceramic.co.th/assets/og-ld-ceramic.jpg';

export default function PageSEO({ title, description, keywords, image = DEFAULT_OG_IMAGE }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (title) {
      document.title = title;
    }

    const setMeta = (selector, attr, value) => {
      if (!value) return;
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    const canonicalUrl = `https://ldceramic.co.th${pathname === '/' ? '/' : pathname}`;

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="keywords"]', 'content', keywords);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);

    // Open Graph
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[property="og:image"]', 'content', image);

    // Twitter / X Cards
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', image);
  }, [title, description, keywords, image, pathname]);

  return null;
}
