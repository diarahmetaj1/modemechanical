// Service-area landing pages (/hvac-<slug>-ny/), rendered by src/pages/[area].astro. Each page needs its own, genuinely local content:
// the building types, the heating and cooling systems they usually have, and local questions.
// Keep claims general and true; do not add job counts or response times that are not confirmed.
import type { Faq } from './faq';

export interface AreaBuilding { title: string; text: string }
export interface Area {
  slug: string;
  name: string;
  /** "in Brooklyn", "on Long Island", "in Westchester County" */
  inName: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  /** One line shown under the area name in the service-area lists. */
  summary: string;
  /** Places inside this area that the question assistant recognises ("Do you serve Astoria?").
   *  Not shown on the site, which names only the main areas. */
  neighborhoods: string[];
  intro: string[];
  buildings: AreaBuilding[];
  faq: Faq[];
  home?: boolean;
}

export const areas: Area[] = [
  {
    slug: 'brooklyn',
    name: 'Brooklyn',
    inName: 'in Brooklyn',
    home: true,
    title: 'Brooklyn HVAC Repair & Installation, NY | Mode Mechanical',
    description: 'Brooklyn HVAC contractor for AC repair, heating, ductless mini-splits and heat pumps in brownstones, co-ops, condos and storefronts. Call (914) 223-3301.',
    h1: 'HVAC Installation and Repair in Brooklyn, NY',
    lede: 'Our home base. Heating and cooling for brownstones, co-ops, new condos and storefronts across the borough.',
    summary: 'Brownstones, co-ops, condos and storefronts',
    neighborhoods: ['Park Slope', 'Bed-Stuy', 'Williamsburg', 'Greenpoint', 'Fort Greene', 'Clinton Hill', 'Crown Heights', 'Prospect Heights', 'Bushwick', 'Bay Ridge', 'Sunset Park', 'Flatbush'],
    intro: [
      'Mode Mechanical is based in Brooklyn, and most of our work happens here — from a single ductless unit in a top-floor walk-up to rooftop condensers for a mixed-use building.',
      'Brooklyn’s housing stock is unusually varied, so the right system depends on the building. Before we quote, we look at how the space is heated today, where an outdoor unit can legally and practically go, and how refrigerant lines or ducts can be routed without tearing up original details.',
    ],
    buildings: [
      { title: 'Brownstones and row houses', text: 'Most were built without ductwork and heat with a boiler and radiators. Ductless mini-splits or small-duct systems add cooling (and efficient heat) floor by floor, with condensers on the roof or in the rear yard.' },
      { title: 'Pre-war co-ops and walk-ups', text: 'Window units and through-wall sleeves are common. Boards usually want to approve outdoor unit placement first, so we plan the installation around the building’s rules.' },
      { title: 'New condos and conversions', text: 'Newer buildings often use VRF systems, heat pumps or fan coils. We service, repair and replace these systems and their controls.' },
      { title: 'Storefronts and restaurants', text: 'Rooftop units, split systems and ventilation for retail, offices and food service — with work scheduled to keep your business open.' },
    ],
    faq: [
      { q: 'Can you add air conditioning to a brownstone with no ductwork?', a: 'Yes. Ductless mini-splits are the usual answer: small indoor heads in each room, slim refrigerant lines run through closets or along the exterior, and an outdoor condenser on the roof or in the yard. They heat as well as cool, so they can also take load off an old boiler.' },
      { q: 'Do I need co-op or condo board approval for a new system?', a: 'Usually, yes. Most boards want to approve where the outdoor unit goes and see the contractor’s paperwork before work starts. Tell us early and we’ll plan the installation around the board’s requirements.' },
    ],
  },
  {
    slug: 'queens',
    name: 'Queens',
    inName: 'in Queens',
    title: 'Queens HVAC Repair & Installation, NY | Mode Mechanical',
    description: 'AC repair, furnace and boiler service, central air and ductless installation for houses and apartments in Queens, NY. Licensed HVAC team. Call (914) 223-3301.',
    h1: 'Heating and Air Conditioning Service in Queens, NY',
    lede: 'Central air, furnaces, boilers and ductless systems for houses, two-family homes and apartment buildings across Queens.',
    summary: 'Houses, two-family homes and high-rises',
    neighborhoods: ['Astoria', 'Long Island City', 'Sunnyside', 'Woodside', 'Jackson Heights', 'Forest Hills', 'Rego Park', 'Flushing', 'Bayside', 'Ridgewood', 'Jamaica', 'Kew Gardens'],
    intro: [
      'Queens has more single- and two-family houses than any other borough, which means more furnaces, central air systems and attic or basement ductwork — alongside the borough’s high-rises and large apartment buildings.',
      'Whether you need a repair on a 20-year-old furnace or are weighing a full replacement, we start by checking the whole system — equipment, ductwork and controls — so you only pay for what actually fixes the problem.',
    ],
    buildings: [
      { title: 'Detached and semi-detached houses', text: 'Forced-air furnaces with central air are typical in Queens houses. We repair, tune up and replace both, and size new equipment to the house rather than the old unit.' },
      { title: 'Two-family homes', text: 'Separate systems or zoning let each unit control its own temperature and pay its own bills. Ductless systems are a clean option where ducts can’t be added.' },
      { title: 'Boiler-heated homes', text: 'Many older Queens homes heat with hot-water or steam boilers. We service them and add ductless cooling without disturbing the radiators.' },
      { title: 'High-rise apartments and condos', text: 'Newer high-rise buildings often use fan coils, PTACs or VRF. We work within building rules on access and scheduling.' },
    ],
    faq: [
      { q: 'Should I replace my furnace and air conditioner at the same time?', a: 'If both are near the end of their life, replacing them together usually costs less overall and gives you a matched, more efficient system. If one is newer, it can often stay. We’ll show you the condition of each before you decide.' },
      { q: 'Can each apartment in a two-family house have its own controls?', a: 'Yes. Either separate systems or a zoned system with its own thermostat per floor lets each household set its own temperature. Ductless mini-splits make this straightforward where there is no ductwork.' },
    ],
  },
  {
    slug: 'manhattan',
    name: 'Manhattan',
    inName: 'in Manhattan',
    title: 'Mini-Split & HVAC Repair in Manhattan | Mode Mechanical',
    description: 'Manhattan HVAC contractor for mini-split, PTAC, VRF and AC repair and installation in apartments, condos, offices and retail. 24/7 service. Call (914) 223-3301.',
    h1: 'HVAC Contractor in Manhattan: Mini-Split, AC and Heating Repair',
    lede: 'Apartments, condos, offices and retail spaces — planned around building rules, access and working hours.',
    summary: 'Apartments, condos, offices and retail',
    neighborhoods: ['Lower Manhattan', 'Tribeca', 'SoHo', 'Greenwich Village', 'Chelsea', 'Midtown', 'Murray Hill', 'Upper East Side', 'Upper West Side', 'Harlem', 'Washington Heights', 'Inwood'],
    intro: [
      'Manhattan HVAC work is as much about logistics as equipment. Most buildings have rules on working hours, elevator use and where outdoor units can go, so every job starts with a plan that fits the building.',
      'We work on the systems Manhattan buildings actually use — through-wall PTACs, fan coils, ductless mini-splits, VRF systems and split systems for offices and storefronts.',
      'For ductless mini-splits, we repair units that stop cooling or heating, leak water indoors, freeze up or show a blinking error code, on the major brands including Mitsubishi Electric, Daikin, Fujitsu and LG.',
    ],
    buildings: [
      { title: 'Pre-war apartments', text: 'Steam heat and window or through-wall AC are the norm. Ductless mini-splits are a quieter, more efficient upgrade where the building allows an outdoor unit.' },
      { title: 'Condos and newer high-rises', text: 'Fan coil units, water-source heat pumps and VRF systems. We diagnose and repair them, and replace the in-unit equipment the owner is responsible for.' },
      { title: 'Offices', text: 'Split systems and VRF for open plans, conference rooms and server closets, with work scheduled outside business hours when needed.' },
      { title: 'Retail and restaurants', text: 'Rooftop and split systems sized for foot traffic, lighting and kitchen heat, so the space stays comfortable on the busiest days.' },
    ],
    faq: [
      { q: 'Can you replace a through-wall (PTAC) unit in my apartment?', a: 'Yes. In many cases a new unit fits the existing wall sleeve; if the sleeve size has changed, we’ll tell you the options before ordering anything.' },
      { q: 'Do you work in offices and commercial spaces?', a: 'Yes. We install and repair split systems, ductless and VRF systems in offices and retail spaces, and can schedule noisy or disruptive work outside your business hours.' },
      { q: 'My mini-split is blinking and not cooling. Can you fix it?', a: 'Usually, yes. A blinking light is the unit’s error code. Common causes are a dirty filter or coil, a blocked condensate drain, low refrigerant from a leak, or a failed sensor or control board. We read the code, find the cause and give you a price before any repair.' },
      { q: 'Why is my mini-split leaking water inside?', a: 'Most often the condensate drain line or pump is blocked, or a dirty coil is freezing and then dripping as it thaws. Turn the unit off to avoid water damage and call us. Clearing the drain and cleaning the unit usually fixes it.' },
    ],
  },
  {
    slug: 'bronx',
    name: 'The Bronx',
    inName: 'in the Bronx',
    title: 'Bronx HVAC Repair & Installation, NY | Mode Mechanical',
    description: 'Boiler, heating and AC repair in the Bronx, NY for houses and multi-family buildings, with 24/7 emergency service when the heat goes out. Call (914) 223-3301.',
    h1: 'Heating and AC Service in the Bronx, NY',
    lede: 'Boilers, heating and cooling for houses, multi-family buildings and apartments across the Bronx.',
    summary: 'Houses and multi-family buildings',
    neighborhoods: ['Riverdale', 'Kingsbridge', 'Fordham', 'Belmont', 'Morris Park', 'Pelham Bay', 'Throgs Neck', 'City Island', 'Parkchester', 'Mott Haven', 'Wakefield', 'Co-op City'],
    intro: [
      'From detached houses to walk-ups and large apartment buildings, heating is the most urgent call we get here — especially once heat season starts.',
      'We repair and maintain boilers and heating systems, and install cooling that works with the building you have, whether that’s central air in a house or ductless units in an apartment.',
    ],
    buildings: [
      { title: 'Multi-family buildings', text: 'Central boilers and steam systems serve most apartment buildings. Regular maintenance keeps them reliable through the October–May heat season.' },
      { title: 'Detached and semi-detached houses', text: 'Bronx houses often have a furnace with central air. We repair, tune up and replace both.' },
      { title: 'Apartments', text: 'Ductless mini-splits give efficient cooling and supplemental heat without relying on window units.' },
      { title: 'Small businesses', text: 'Split systems and rooftop units for storefronts, offices and community spaces.' },
    ],
    faq: [
      { q: 'What are the heating requirements for NYC buildings?', a: 'During heat season (October 1 to May 31), New York City requires building owners to keep indoor temperatures at least 68°F between 6 AM and 10 PM when it is below 55°F outside, and at least 62°F overnight regardless of the outside temperature. A well-maintained boiler is the best way to stay compliant.' },
      { q: 'Do you service boilers in multi-family buildings?', a: 'Yes. We repair and maintain boilers and heating systems in multi-family buildings, and we answer no-heat emergencies around the clock.' },
    ],
  },
  {
    slug: 'staten-island',
    name: 'Staten Island',
    inName: 'on Staten Island',
    title: 'Staten Island HVAC Repair & Installation | Mode Mechanical',
    description: 'Central AC, furnace, boiler and heat pump repair and installation for houses and townhouses across Staten Island, NY. Licensed HVAC team. Call (914) 223-3301.',
    h1: 'HVAC Installation and Repair on Staten Island',
    lede: 'Central air, furnaces, boilers and heat pumps for houses and townhouses across Staten Island.',
    summary: 'Houses, townhouses and additions',
    neighborhoods: ['St. George', 'Stapleton', 'Port Richmond', 'West Brighton', 'Todt Hill', 'New Dorp', 'Great Kills', 'Eltingville', 'Annadale', 'Tottenville', 'Bulls Head', 'Grasmere'],
    intro: [
      'Staten Island is mostly houses — detached, semi-detached and townhouse — which makes central air, forced-air furnaces and gas boilers the systems we work on most here.',
      'Many homes are ready for a replacement after 15–20 years of service. We’ll tell you honestly whether a repair is worth it or whether a new, right-sized system will pay for itself in lower bills.',
    ],
    buildings: [
      { title: 'Detached houses', text: 'Central air with a gas furnace or boiler is typical. We repair, maintain and replace both, and can add zoning for upstairs/downstairs comfort.' },
      { title: 'Townhouses', text: 'Compact split systems and heat pumps that fit tight side yards and rooftops.' },
      { title: 'Additions and finished basements', text: 'Ductless mini-splits heat and cool new spaces without extending the existing ductwork.' },
      { title: 'Older homes', text: 'Heat pumps can replace or back up an aging furnace or boiler, cutting fuel use while adding efficient cooling.' },
    ],
    faq: [
      { q: 'Is central air or ductless better for my house?', a: 'If your house already has good ductwork, central air is usually the most cost-effective choice. If it doesn’t, or you only need to cool part of the house, ductless mini-splits avoid the cost and disruption of new ducts.' },
      { q: 'How often should my furnace be serviced?', a: 'Once a year, ideally in the fall before heating season. A tune-up catches worn parts early, keeps efficiency up and checks the safety controls.' },
    ],
  },
  {
    slug: 'long-island',
    name: 'Long Island',
    inName: 'on Long Island',
    title: 'Long Island HVAC Repair & Installation | Mode Mechanical',
    description: 'AC, heating and heat pump installation and repair for Long Island homes, including oil-to-heat-pump upgrades. Call (914) 223-3301 to check service in your town.',
    h1: 'Heating and Air Conditioning on Long Island',
    lede: 'Central air, furnaces, boilers and heat pumps for Long Island homes. Call to confirm we cover your town.',
    summary: 'Colonials, capes and oil-to-heat-pump upgrades',
    neighborhoods: ['Garden City', 'Hempstead', 'Valley Stream', 'Great Neck', 'Manhasset', 'Long Beach', 'Rockville Centre', 'Mineola', 'Hicksville', 'Levittown', 'Massapequa', 'Freeport'],
    intro: [
      'Long Island homes are larger, often with attic ductwork, central air and an oil or gas furnace or boiler. Many homeowners are now looking at heat pumps to cut heating costs and move off oil.',
      'We install, repair and maintain central air, furnaces, boilers, heat pumps and ductless systems. Not sure we reach your town? Call and we’ll tell you straight away.',
    ],
    buildings: [
      { title: 'Colonials and split-levels', text: 'Central air with attic or basement ductwork. Zoning and a properly sized system fix the classic too-hot-upstairs problem.' },
      { title: 'Oil-heated homes', text: 'Cold-climate heat pumps can replace or back up an oil boiler or furnace, lowering fuel costs and adding efficient cooling.' },
      { title: 'Capes and ranches', text: 'Ductless mini-splits are ideal for finished attics, additions and rooms the ductwork never reached.' },
      { title: 'Shore homes', text: 'Outdoor units near the water need corrosion-resistant equipment and the right mounting to last.' },
    ],
    faq: [
      { q: 'Can I replace my oil boiler with a heat pump?', a: 'Often, yes. A cold-climate heat pump can heat most homes on its own, or work alongside your existing boiler as backup on the coldest days. We assess your insulation, ductwork and electrical service before recommending a setup.' },
      { q: 'Do you cover my town?', a: 'Call (914) 223-3301 with your town or ZIP code and we’ll tell you right away whether it’s in our service area.' },
    ],
  },
  {
    slug: 'westchester',
    name: 'Westchester County',
    inName: 'in Westchester County',
    title: 'Westchester HVAC Repair & Installation | Mode Mechanical',
    description: 'Heating, AC, ductless mini-split and thermostat repair and installation for older and newer homes across Westchester County, NY. Call (914) 223-3301 today.',
    h1: 'HVAC Installation and Repair in Westchester County',
    lede: 'Heating and cooling for older homes and newer houses across Westchester County. Call to confirm we cover your town.',
    summary: 'Older homes, larger houses and renovations',
    neighborhoods: ['Yonkers', 'Mount Vernon', 'New Rochelle', 'Pelham', 'Larchmont', 'Mamaroneck', 'Scarsdale', 'White Plains', 'Eastchester', 'Bronxville', 'Hastings-on-Hudson', 'Tarrytown'],
    intro: [
      'Many Westchester homes are older Tudors, colonials and Victorians heated by boilers and radiators, with no ductwork for air conditioning. Newer and renovated houses often have central air and zoned systems.',
      'We add cooling without tearing into plaster walls, repair and maintain heating systems, repair or replace thermostats, and install heat pumps that heat and cool in one system. Not sure we reach your town? Call and we’ll tell you.',
    ],
    buildings: [
      { title: 'Older homes with radiators', text: 'Ductless or small-duct high-velocity systems add central-style cooling while keeping the original walls and radiators intact.' },
      { title: 'Larger houses', text: 'Zoned central air and multi-zone heat pumps keep every floor comfortable without overcooling the rest.' },
      { title: 'Renovations and additions', text: 'Ductless mini-splits heat and cool new spaces without extending the existing system.' },
      { title: 'Boiler-heated homes', text: 'Boiler repair and maintenance, plus heat pumps that can take over most of the heating load.' },
    ],
    faq: [
      { q: 'How do I add air conditioning to an older home with radiators?', a: 'The two common options are ductless mini-splits, with an indoor unit in each room, and small-duct high-velocity systems that run flexible tubes through closets and attics. Both avoid opening up walls, and we’ll recommend the one that suits your layout.' },
      { q: 'Do you repair or replace thermostats in Westchester County homes?', a: 'Yes. If yours is blank, won’t hold the set temperature or doesn’t turn the heat or AC on, we check the wiring, power and the system itself before replacing anything. We can also install a new programmable or smart model that is compatible with your system.' },
      { q: 'Do you cover my town?', a: 'Call (914) 223-3301 with your town or ZIP code and we’ll tell you right away whether it’s in our service area.' },
    ],
  },
];

export const areaHref = (a: Area) => `/hvac-${a.slug}-ny/`;
