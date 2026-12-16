// Structured data (schema.org JSON-LD) shared by the pages. The business is described once, in
// BaseLayout, under BUSINESS_ID; other entries point to it instead of repeating it.
import { business } from './site';

export const BUSINESS_ID = `${business.url}/#business`;

const provider = { '@type': 'HVACBusiness', '@id': BUSINESS_ID, name: business.name };

/** Wikipedia pages that pin each service area to one real place, so "Queens" or "Long Island"
 *  can't be read as somewhere else. */
const WIKIPEDIA: Record<string, string> = {
  'New York City': 'https://en.wikipedia.org/wiki/New_York_City',
  Brooklyn: 'https://en.wikipedia.org/wiki/Brooklyn',
  Queens: 'https://en.wikipedia.org/wiki/Queens',
  Manhattan: 'https://en.wikipedia.org/wiki/Manhattan',
  'The Bronx': 'https://en.wikipedia.org/wiki/The_Bronx',
  'Staten Island': 'https://en.wikipedia.org/wiki/Staten_Island',
  'Long Island': 'https://en.wikipedia.org/wiki/Long_Island',
  'Westchester County': 'https://en.wikipedia.org/wiki/Westchester_County,_New_York',
};

/** One service area as schema.org data. */
export function place(name: string) {
  return { '@type': name === 'New York City' ? 'City' : 'Place', name, ...(WIKIPEDIA[name] ? { sameAs: WIKIPEDIA[name] } : {}) };
}

/** Everywhere the business works: New York City first, then each borough and nearby area. */
export const areasServed = [place('New York City'), ...business.areaServed.map(place)];

/** A service page or an area page: what is offered, where, and by whom. */
export function serviceSchema({ name, description, path, area }: { name: string; description: string; path: string; area?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url: new URL(path, business.url).href,
    provider,
    areaServed: area ? place(area) : areasServed,
  };
}

/** The site itself (home page): lets search engines show the business name for the site. */
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: business.name,
  url: `${business.url}/`,
  inLanguage: 'en-US',
  publisher: provider,
};

/** An article or guide, written and published by the business. */
export function articleSchema({ headline, description, path, image, published, updated }: { headline: string; description: string; path: string; image: string; published: string; updated: string }) {
  const url = new URL(path, business.url).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url,
    mainEntityOfPage: url,
    image: new URL(image, business.url).href,
    datePublished: published,
    dateModified: updated,
    inLanguage: 'en-US',
    author: { '@type': 'Organization', '@id': BUSINESS_ID, name: business.name, url: `${business.url}/` },
    publisher: { '@type': 'Organization', '@id': BUSINESS_ID, name: business.name },
  };
}

/** Questions and answers shown on a page, as FAQPage data. */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
