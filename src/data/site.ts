// Single source for business details. Write them identically everywhere.
export const business = {
  name: 'Mode Mechanical',
  url: 'https://modemechanical.com',
  phoneDisplay: '(914) 223-3301',
  phoneTopbar: '914 223 3301',
  phoneHref: 'tel:+19142233301',
  email: 'info@modemechanical.com',
  // Service-area business: no public street address, only the base city and ZIP code.
  base: { city: 'Brooklyn', region: 'NY', zip: '11238' },
  serviceArea: 'NYC, Long Island & Westchester',
  hours: 'Mon – Sun 08:00 – 20:00',
  facebook: 'https://www.facebook.com/profile.php?id=61588581779860',
  instagram: 'https://www.instagram.com/modemechanical/',
  // Google Business Profile and Yelp listings. Each review button and schema link appears only
  // when its link is filled in.
  googleMaps: 'https://maps.app.goo.gl/AsMpUquF7GXxBty59',
  yelp: 'https://www.yelp.com/biz/mode-mechanical-brooklyn',
  areaServed: ['Brooklyn', 'Queens', 'Manhattan', 'The Bronx', 'Staten Island', 'Long Island', 'Westchester County'],
};

const booking = (import.meta.env.PUBLIC_BOOKING_URL ?? '').trim();
/** Default booking destination is the contact page, as on the live site. */
export const bookingUrl: string = booking || '/contact/';
export const bookingIsExternal = Boolean(booking);

export const services = [
  { label: 'Installation', name: 'HVAC Installation', href: '/hvac-installation/', text: 'Central air, furnaces, boilers and heat pumps, sized to the building and installed to code.' },
  { label: 'Maintenance', name: 'HVAC Maintenance', href: '/hvac-maintenance/', text: 'Annual tune-ups that keep systems efficient and catch problems before they become breakdowns.' },
  { label: 'Repair', name: 'HVAC Repair', href: '/hvac-repair/', text: 'AC and heating repair with a written price before any work starts, and 24/7 emergency service.' },
  { label: 'AC Repair', name: 'Air Conditioning Repair', href: '/ac-repair/', text: 'No cooling, leaks, frozen coils and short cycling: central air, mini-splits and rooftop units, 24/7.' },
  { label: 'Boiler Repair', name: 'Boiler Repair', href: '/boiler-repair/', text: 'Steam and hot-water boilers: no heat, banging pipes, leaks and low-water shutdowns, 24/7.' },
  { label: 'Mini-Split Repair', name: 'Ductless Mini-Split Repair', href: '/mini-split-repair/', text: 'Ductless systems that won’t cool or heat, leak water or flash an error code, 24/7.' },
];

/** Review and listing profiles that are filled in (Google Maps, Yelp). */
export const profiles = [
  { label: 'Google', href: business.googleMaps, cta: 'See us on Google' },
  { label: 'Yelp', href: business.yelp, cta: 'See us on Yelp' },
].filter((p) => p.href);

export interface NavItem { label: string; href: string; children?: { label: string; href: string }[] }

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Services', href: '/hvac-installation/', children: services },
  { label: 'Projects', href: '/projects/' },
  { label: 'Articles', href: '/articles/' },
  { label: 'Contact', href: '/contact/' },
];

// TODO(owner): confirm these figures before launch; delete the entries if unsure.
export const stats = [
  { value: '300', suffix: '+', label: 'Projects Completed' },
  { value: '100', suffix: '%', label: 'Customer Satisfaction' },
];
