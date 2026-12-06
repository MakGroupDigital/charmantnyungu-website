import React, { useEffect } from 'react';
import seoPages from '../data/seoPages.json';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords = "Charmant, Nyungu, CNK, consultant, transformation digitale, innovation, panafricanisme, data science, cybersécurité, Afrique, RDC, Congo, Kinshasa, Dakar",
  image = "/og-cnk-signature-v3.png",
  url = "https://www.charmantnyungu.com/",
  type = "website"
}) => {
  useEffect(() => {
    // Update document title
    document.title = title;
    
    // Update meta tags
    const updateMetaTag = (name: string, content: string, property?: boolean) => {
      const attr = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (meta) {
        meta.content = content;
      } else {
        meta = document.createElement('meta');
        meta.setAttribute(attr, name);
        meta.content = content;
        document.head.appendChild(meta);
      }
    };

    // Primary meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    
    const imageUrl = new URL(image, seoPages.siteUrl).href;
    const imageAlt = 'Signature manuscrite Charmant Nyungu K. — Consultant en technologie et panafricaniste, en vert profond et ivoire';

    // Open Graph
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', imageUrl, true);
    updateMetaTag('og:image:secure_url', imageUrl, true);
    updateMetaTag('og:image:type', 'image/png', true);
    updateMetaTag('og:image:width', '1200', true);
    updateMetaTag('og:image:height', '630', true);
    updateMetaTag('og:image:alt', imageAlt, true);
    updateMetaTag('og:url', url, true);
    updateMetaTag('og:type', type, true);
    
    // Twitter
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:url', url);
    updateMetaTag('twitter:image:alt', imageAlt);
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', imageUrl);
    
    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (canonical) {
      canonical.href = url;
    }

  }, [title, description, keywords, image, url, type]);

  return null;
};

export default SEOHead;

// Données SEO de chaque page. La même source sert au script
// scripts/prerender-seo.mjs, qui écrit ces balises dans le HTML initial.
type SEOEntry = { title: string; description: string; keywords: string; url: string; image?: string };

export const seoData: Record<string, SEOEntry> = Object.fromEntries(
  Object.entries(seoPages.pages).map(([key, page]) => [
    key,
    {
      title: page.title,
      description: page.description,
      keywords: page.keywords,
      url: `${seoPages.siteUrl}${page.path}`,
      ...('image' in page && page.image ? { image: page.image } : {}),
    },
  ]),
);
