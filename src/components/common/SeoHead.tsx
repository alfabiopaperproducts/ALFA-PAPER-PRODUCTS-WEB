import React, { useEffect } from 'react';
import {
  DEFAULT_OG_IMAGE,
  SITE_URL,
  SeoProps,
  generateOrganizationSchema,
  toAbsoluteUrl,
} from '../../utils/seo';

interface SeoHeadProps extends SeoProps {
  schema?: Record<string, unknown>;
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  type = 'website',
  noIndex = false,
  schema,
}) => {
  useEffect(() => {
    const resolvedOgImage = toAbsoluteUrl(ogImage);
    const resolvedUrl = canonicalUrl || `${SITE_URL}/`;

    // Update document title
    document.title = title;

    // Update meta description
    const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    // Update OpenGraph tags
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', resolvedOgImage);
    upsertMeta('property', 'og:url', resolvedUrl);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', 'ALFA PAPER PRODUCTS');

    // Update Twitter Card tags
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedOgImage);

    // Update canonical link
    if (canonicalUrl) {
      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement('link');
        linkCanonical.setAttribute('rel', 'canonical');
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.setAttribute('href', canonicalUrl);
    }

    // Update primary JSON-LD Schema (defaults to Organization schema so stale Product schema doesn't linger)
    const activeSchema = schema || generateOrganizationSchema();
    const scriptId = 'alfa-json-ld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(activeSchema);
  }, [title, description, canonicalUrl, ogImage, type, noIndex, schema]);

  return null;
};
