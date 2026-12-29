import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { useContent } from '../content';

const SEOHead: React.FC = () => {
  const { seo } = useContent();
  const location = useLocation();
  const work = location.pathname === '/work';
  const fullTitle = work ? seo.workTitle : seo.homeTitle;
  const description = work ? seo.workDescription : seo.homeDescription;
  const image = new URL(seo.image, window.location.origin).href;

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:image"]', 'content', image);
    setMeta('meta[property="og:url"]', 'content', `https://www.amanisamuel.online${location.pathname}`);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', image);
    setMeta('link[rel="canonical"]', 'href', `https://www.amanisamuel.online${location.pathname}`);
  }, [fullTitle, description, image, location.pathname]);

  return null;
};

export default SEOHead;
