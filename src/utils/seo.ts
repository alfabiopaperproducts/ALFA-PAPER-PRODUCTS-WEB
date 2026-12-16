import { SOCIAL_URLS } from '../data/socialLinks';

export const SITE_URL = 'https://alfabiopaper.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/Assets/logo.png`;

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

export interface SeoProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  keywords?: string[];
  type?: 'website' | 'article' | 'product';
  noIndex?: boolean;
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'ALFA PAPER PRODUCTS',
    foundingDate: '1985',
    description: 'Eco-friendly and sustainable paper products manufacturer in Kerala, India. Manufacturers of biodegradable, compostable and plastic-free paper plates, cups, trays, and food packaging.',
    url: SITE_URL,
    sameAs: [SOCIAL_URLS.instagram, SOCIAL_URLS.facebook],
    logo: DEFAULT_OG_IMAGE,
    image: DEFAULT_OG_IMAGE,
    telephone: ['+914942586155', '+919895667040'],
    email: 'alfabiopaperproducts@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Vailathur, Athanikkal',
      addressLocality: 'Tirur',
      addressRegion: 'Kerala',
      postalCode: '676106',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '10.9168',
      longitude: '75.9234',
    },
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
  };
}

export function generateProductSchema(product: {
  name: string;
  description: string;
  image_url: string;
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: toAbsoluteUrl(product.image_url),
    url: `${SITE_URL}/products/${product.slug}`,
    brand: {
      '@type': 'Brand',
      name: 'ALFA PAPER PRODUCTS',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'ALFA PAPER PRODUCTS',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'ALFA PAPER PRODUCTS',
      },
    },
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.url),
    })),
  };
}
