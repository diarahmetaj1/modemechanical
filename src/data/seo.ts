/** ogImage: a 1200×630 JPEG in public/images/og/ (the size social networks show); ogImageAlt describes it. */
export interface PageSeo { title: string; description: string; h1: string; ogImage: string; ogImageAlt?: string }

// Titles: primary keyword first, then the brand; 60 characters or fewer so Google shows them whole.
// Descriptions: 120–160 characters, service + place + a reason to click.
export const seo: Record<string, PageSeo> = {
  home: {
    title: 'HVAC Contractor in New York City | Mode Mechanical',
    description: 'Licensed HVAC contractor in New York City, based in Brooklyn: 24/7 AC and heating repair, heat pump and ductless installation and maintenance in all 5 boroughs.',
    h1: 'HVAC Installation, Repair and Maintenance in New York City',
    ogImage: '/images/og/home.jpg',
    ogImageAlt: 'Row of new LG outdoor condensers on a rooftop during an AC installation',
  },
  about: {
    title: 'About Mode Mechanical | Licensed HVAC Contractor in Brooklyn',
    description: 'Mode Mechanical is a licensed heating and air conditioning contractor based in Brooklyn, NY, serving homes and businesses in NYC, Long Island and Westchester.',
    h1: 'About Mode Mechanical — HVAC Contractor in Brooklyn, New York',
    ogImage: '/images/og/about.jpg',
    ogImageAlt: 'Mini-split outdoor units installed beside a Manhattan rooftop bulkhead',
  },
  installation: {
    title: 'HVAC Installation in New York City | Mode Mechanical',
    description: 'New central AC, furnace, boiler, heat pump and ductless mini-split installation across New York City. Right-sized systems and a written estimate up front.',
    h1: 'HVAC Installation in New York City',
    ogImage: '/images/og/installation.jpg',
    ogImageAlt: 'New galvanized ductwork hung below a concrete ceiling in a commercial build-out',
  },
  maintenance: {
    title: 'HVAC Maintenance in New York City | Mode Mechanical',
    description: 'Annual AC and heating tune-ups across New York City. Clean coils, safe furnaces and boilers, lower energy bills and fewer breakdowns. Call (914) 223-3301 today.',
    h1: 'HVAC Maintenance and Tune-Ups in New York City',
    ogImage: '/images/og/maintenance.jpg',
    ogImageAlt: 'Refrigerant gauges connected to rooftop HVAC units during a service call',
  },
  repair: {
    title: 'AC & Heating Repair in New York City | Mode Mechanical',
    description: '24/7 AC, furnace and boiler repair across New York City, from Brooklyn to the Bronx. Licensed technicians and a written price first. Call (914) 223-3301.',
    h1: 'AC and Heating Repair in New York City',
    ogImage: '/images/og/repair.jpg',
    ogImageAlt: 'Two Daikin outdoor units with service gauges connected during a repair',
  },
  projects: {
    title: 'HVAC Projects Across New York City | Mode Mechanical',
    description: 'Recent HVAC projects by Mode Mechanical in Brooklyn and NYC: rooftop condensers, VRF service, mini-splits, ceiling cassettes, a gas furnace and ductwork.',
    h1: 'HVAC Installation Projects in Brooklyn and Manhattan',
    ogImage: '/images/og/projects.jpg',
    ogImageAlt: 'Row of Mitsubishi City Multi VRF outdoor units on a commercial rooftop',
  },
  areas: {
    title: 'HVAC Service Areas: NYC, Long Island | Mode Mechanical',
    description: 'HVAC installation, repair and maintenance in Brooklyn, Queens, Manhattan, the Bronx, Staten Island, Long Island and Westchester County. Call (914) 223-3301.',
    h1: 'HVAC Service Areas in New York City and Nearby',
    ogImage: '/images/og/areas.jpg',
    ogImageAlt: 'New HVAC condensers on a flat Brooklyn rooftop with the skyline behind',
  },
  contact: {
    title: 'Contact Mode Mechanical | HVAC Service in New York City',
    description: 'Call (914) 223-3301 or send a message for HVAC repair, installation or maintenance in Brooklyn, NYC, Long Island and Westchester. 24/7 emergency service.',
    h1: 'Contact Mode Mechanical — New York City HVAC Contractor',
    ogImage: '/images/og/contact.jpg',
    ogImageAlt: 'Mitsubishi Electric heat pump outdoor unit mounted above a backyard garden',
  },
  boiler: {
    title: 'Boiler Repair in Brooklyn & New York City | Mode Mechanical',
    description: '24/7 boiler repair in Brooklyn and NYC: no heat, banging pipes, leaks, steam and hot-water boilers. Written price before work starts. Call (914) 223-3301.',
    h1: 'Boiler Repair in Brooklyn and New York City',
    ogImage: '/images/og/repair.jpg',
    ogImageAlt: 'Two Daikin outdoor units with service gauges connected during a repair',
  },
  miniSplit: {
    title: 'Mini-Split Repair in New York City | Mode Mechanical',
    description: '24/7 ductless mini-split repair across NYC: blinking codes, leaks, no cooling or heat. Mitsubishi, Daikin, Fujitsu, LG. Written price first. (914) 223-3301.',
    h1: 'Ductless Mini-Split Repair in New York City',
    ogImage: '/images/og/about.jpg',
    ogImageAlt: 'Mini-split outdoor units installed beside a Manhattan rooftop bulkhead',
  },
  radiatorGuide: {
    title: 'Why Are My Radiators Banging or Cold? | Mode Mechanical',
    description: 'Why steam and hot-water radiators bang, hiss or stay cold, what you can safely check yourself, how to bleed a radiator, and when to call a pro. For NYC homes.',
    h1: 'Why Are My Radiators Banging or Cold?',
    ogImage: '/images/og/maintenance.jpg',
    ogImageAlt: 'Refrigerant gauges connected to rooftop HVAC units during a service call',
  },
  privacy: {
    title: 'Privacy Policy | Mode Mechanical HVAC, Brooklyn, New York',
    description: 'How Mode Mechanical collects, uses and protects the details you send through our contact form, phone and email, what analytics we use, and the choices you have.',
    h1: 'Privacy Policy',
    ogImage: '/images/og/home.jpg',
  },
};
