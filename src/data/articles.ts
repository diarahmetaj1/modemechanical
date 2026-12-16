// Articles (tips and guides). Listed on /articles/, linked from each other ("More HVAC guides") and
// from the related service pages. Newest first. Each article page sets its own Article schema with
// the same dates. The radiator guide keeps its original URL so it keeps its Google ranking.
// Keep every claim true: general technical guidance, public sources (U.S. DOE, NYC rules) and only
// the company facts already on the site.
import type { ImageMetadata } from 'astro';
import acImg from '../assets/projects/project-06.jpg';
import miniSplitImg from '../assets/projects/mitsubishi-backyard.jpg';
import billImg from '../assets/photos/service-maintenance.jpg';
import heatImg from '../assets/projects/project-09.jpg';

export interface Article {
  path: string;
  title: string;
  excerpt: string;
  /** ISO date first published, and last updated. */
  published: string;
  updated: string;
  image: ImageMetadata;
  imageAlt: string;
  /** The service page this article leads to. */
  service: { label: string; href: string };
}

export const articles: Article[] = [
  {
    path: '/articles/why-is-my-ac-not-cooling/',
    title: 'Why Is My AC Not Cooling? What to Check First',
    excerpt: 'Eight common reasons an air conditioner runs but doesn’t cool, what you can safely check yourself, and the signs that need a technician.',
    published: '2026-12-16', updated: '2026-12-16',
    image: acImg, imageAlt: 'Two Daikin outdoor units on wall brackets with service gauges connected',
    service: { label: 'AC repair', href: '/ac-repair/' },
  },
  {
    path: '/articles/mini-split-error-codes/',
    title: 'Mini-Split Error Codes and Blinking Lights: What They Mean',
    excerpt: 'How Mitsubishi Electric, Daikin, Fujitsu and LG mini-splits show faults, how to read the code, and what to do next.',
    published: '2026-12-16', updated: '2026-12-16',
    image: miniSplitImg, imageAlt: 'Mitsubishi Electric heat pump outdoor unit wall-mounted above a backyard garden',
    service: { label: 'mini-split repair', href: '/mini-split-repair/' },
  },
  {
    path: '/articles/lower-ac-heating-bill-nyc/',
    title: 'How to Lower Your AC and Heating Bill in New York City',
    excerpt: 'Filters, thermostat settings, blinds, fans and a yearly tune-up: simple ways to pay less to stay comfortable, summer and winter.',
    published: '2026-12-16', updated: '2026-12-16',
    image: billImg, imageAlt: 'Mitsubishi Electric outdoor units on a city rooftop at sunrise',
    service: { label: 'HVAC maintenance', href: '/hvac-maintenance/' },
  },
  {
    path: '/radiator-problems/',
    title: 'Why Are My Radiators Banging or Cold?',
    excerpt: 'Steam or hot water, why radiators bang, hiss or stay cold, how to bleed one, and the NYC heat rules for apartments.',
    published: '2026-12-14', updated: '2026-12-14',
    image: heatImg, imageAlt: 'New gas furnace with PVC venting installed in a Brooklyn basement',
    service: { label: 'boiler repair', href: '/boiler-repair/' },
  },
];

export const articleByPath = (path: string) => articles.find((a) => a.path === path)!;

/** "December 16, 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
