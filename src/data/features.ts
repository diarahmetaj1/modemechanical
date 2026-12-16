import type { IconName } from '../lib/icons';

export interface Feature { title: string; text: string; icon?: IconName }

export const heroFeatures: Feature[] = [
  { title: 'Expert HVAC Technicians', text: 'Licensed, background-checked and trained on every major system.', icon: 'hardHat' },
  { title: 'Flexible Scheduling', text: 'Evenings and weekends available, including same-day calls.', icon: 'calendarClock' },
  { title: 'Transparent Pricing', text: 'Written estimate before any work begins. No surprises.', icon: 'priceBadge' },
];

export const whyChooseHome: Feature[] = [
  { title: 'Expert HVAC Technicians', text: 'Our certified HVAC professionals in Brooklyn have the skills and experience to handle any heating or cooling issue with precision and care.', icon: 'hardHat' },
  { title: 'Flexible Scheduling', text: 'We work around your schedule—offering convenient HVAC appointments, including evenings and weekends, to fit your lifestyle.', icon: 'calendarClock' },
  { title: 'Transparent Pricing', text: 'No hidden fees. We offer clear, upfront pricing on all air conditioning and heating services so you know exactly what to expect.', icon: 'priceBadge' },
  { title: 'High-Quality HVAC Parts', text: 'We use only premium, energy-efficient HVAC components to ensure long-lasting performance and lower utility bills.', icon: 'wrench' },
  { title: '24/7 Emergency HVAC Services', text: 'HVAC problems don’t wait—and neither do we. Mode Mechanical offers fast, 24/7 emergency heating and AC repair in Brooklyn and across New York City.', icon: 'siren' },
  { title: '100% Satisfaction Guaranteed', text: 'Your comfort is our priority. We back every HVAC service with a satisfaction guarantee for total peace of mind.', icon: 'shieldCheck' },
];

export const whyChooseAbout: Feature[] = [
  { title: 'Licensed HVAC Technicians in Brooklyn', text: 'Every technician on our team is licensed, background-checked and trained across central air conditioners, furnaces, boilers and heat pumps, so your repair or installation is done right the first time.', icon: 'hardHat' },
  { title: 'Flexible Scheduling, Including Evenings and Weekends', text: 'Book AC repair, furnace service or seasonal HVAC maintenance at a time that works around your schedule — including evenings and weekends.', icon: 'calendarClock' },
  { title: 'Transparent, Upfront Pricing', text: 'No hidden fees and no surprise charges. You get a clear written estimate before any heating or cooling work begins.', icon: 'priceBadge' },
  { title: 'Premium Parts and Equipment', text: 'We install high-quality, energy-efficient components from Carrier, Trane, Daikin and other trusted manufacturers — fewer breakdowns and lower energy bills.', icon: 'wrench' },
  { title: '24/7 Emergency HVAC Repair', text: 'A failed furnace in January or a dead AC in August can’t wait for business hours. We offer round-the-clock emergency repair across New York City.', icon: 'siren' },
  { title: '100% Satisfaction Guarantee', text: 'We stand behind every AC repair, heating installation and HVAC tune-up we perform. If you’re not fully satisfied, we’ll come back and make it right.', icon: 'shieldCheck' },
];

export const maintenanceFeatures: Feature[] = [
  { title: 'Expert HVAC Technicians', text: 'Our certified technicians in Brooklyn follow a full checklist on every tune-up — coils, refrigerant, airflow, electrical connections and safety controls.', icon: 'hardHat' },
  { title: 'Flexible Scheduling', text: 'Book your seasonal tune-up when it suits you, including evenings and weekends.', icon: 'calendarClock' },
  { title: 'Transparent Pricing', text: 'One flat price for the maintenance visit. If we find a problem, you get the cost before any repair starts.', icon: 'priceBadge' },
  { title: 'High-Quality HVAC Parts', text: 'When something needs replacing, we use premium components that last.', icon: 'wrench' },
  { title: '24/7 Emergency HVAC Services', text: 'Regular maintenance prevents most emergencies. For the rest, we answer around the clock across New York City.', icon: 'siren' },
  { title: '100% Satisfaction Guaranteed', text: 'If your system isn’t running better after our visit, we come back.', icon: 'shieldCheck' },
];

export const repairFeatures: Feature[] = [
  { title: 'Expert HVAC Technicians', text: 'Licensed technicians who diagnose the actual fault instead of swapping parts until something works.', icon: 'hardHat' },
  { title: 'Flexible Scheduling', text: 'Same-day appointments in most cases, including evenings and weekends.', icon: 'calendarClock' },
  { title: 'Transparent Pricing', text: 'You get the diagnosis and the repair cost before we start. No surprise invoice.', icon: 'priceBadge' },
  { title: 'High-Quality HVAC Parts', text: 'We stock common parts, so most repairs are finished on the first visit.', icon: 'wrench' },
  { title: '24/7 Emergency HVAC Services', text: 'No heat in January or no cooling in a heatwave can’t wait. We answer around the clock.', icon: 'siren' },
  { title: '100% Satisfaction Guaranteed', text: 'If the same fault returns, we come back and make it right.', icon: 'shieldCheck' },
];

export const repairProblems: Feature[] = [
  { title: 'Air conditioning not cooling', text: 'low refrigerant, a dirty condenser coil or a failing compressor. We diagnose before replacing parts.' },
  { title: 'Heating system not working', text: 'a failed ignitor, bad thermocouple or tripped safety control. Most furnace repairs are finished on the same visit.' },
  { title: 'Poor airflow', text: 'clogged filters, blocked ducts or a weak blower motor restricting air through the system.' },
  { title: 'Strange noises', text: 'grinding, squealing or banging usually means a failing motor bearing, loose blower wheel or ductwork expansion.' },
  { title: 'Leaking refrigerant', text: 'low refrigerant is always a leak, never normal consumption. We find and repair the leak rather than just topping it up.' },
  { title: 'Frozen evaporator coils', text: 'caused by restricted airflow or low refrigerant. Running the system frozen damages the compressor.' },
  { title: 'Thermostat malfunction', text: 'miscalibration, wiring faults or a failing control board making the system short-cycle.' },
  { title: 'Clogged condensate drain', text: 'backs up and causes water damage to ceilings and walls, common in Brooklyn and Queens apartments.' },
  { title: 'Electrical issues', text: 'failed capacitors, contactors or control boards, the most frequent cause of an air conditioner that won’t start.' },
  { title: 'Uneven heating or cooling', text: 'one room freezing while another bakes, usually a ductwork, zoning or balance problem.' },
];

export const installSystems: Feature[] = [
  { title: 'Central air conditioning', text: 'full system installation and replacement' },
  { title: 'Ductless mini-splits', text: 'ideal for brownstones and buildings without ductwork' },
  { title: 'Furnaces and boilers', text: 'gas, oil and high-efficiency condensing units' },
  { title: 'Heat pumps', text: 'single-zone and multi-zone, including cold-climate models' },
  { title: 'Ductwork', text: 'new runs, replacement and sealing' },
  { title: 'Thermostats', text: 'smart and programmable controls' },
];

export const installationFeatures: Feature[] = [
  { title: 'Expert HVAC Technicians', text: 'Certified installers who size equipment to your building — square footage, insulation, windows and existing ductwork — before quoting.', icon: 'hardHat' },
  { title: 'Flexible Scheduling', text: 'Most residential installations are completed in one to two days, scheduled around you.', icon: 'calendarClock' },
  { title: 'Transparent Pricing', text: 'A written estimate after an on-site assessment, with no obligation.', icon: 'priceBadge' },
  { title: 'High-Quality HVAC Equipment', text: 'Systems from Trane, Carrier, Daikin, Mitsubishi Electric, LG, York and other leading manufacturers.', icon: 'wrench' },
  { title: 'Permits and Inspections', text: 'We pull the required permits and coordinate inspections so every installation is code-compliant.', icon: 'fileCheck' },
  { title: 'Manufacturer Warranty', text: 'Every new system is backed by its manufacturer warranty.', icon: 'award' },
];


// Boiler repair page: common problems (title + usual cause) and reasons to choose us.
export const boilerProblems: Feature[] = [
  { title: 'No heat at all', text: 'a tripped safety control such as the low-water cutoff, or the emergency switch, which often sits at the top of the basement stairs and looks like a light switch. A failed igniter, thermocouple or thermostat can do it too.' },
  { title: 'Some radiators cold, others hot', text: 'in steam systems, an air vent stuck shut so steam can’t push the air out; in hot-water systems, air trapped in the radiators or a weak circulator pump.' },
  { title: 'Banging, clanking or hammering pipes', text: 'water hammer: condensate trapped in a radiator that has lost its pitch or in a sagging pipe, a steam valve left partly open, or too much water in the boiler.' },
  { title: 'Boiler turning on and off constantly', text: 'on steam boilers, often a pressure control set too high or a clogged pigtail tube; on any boiler, a faulty thermostat or a boiler too big for the building.' },
  { title: 'Water leaking around the boiler', text: 'a relief valve that keeps opening, a leaking valve or fitting, a failed pump seal, or, more seriously, a cracked boiler section.' },
  { title: 'Boiler losing water or shutting off on low water', text: 'steam escaping through failed vents or leaks in the piping, or an automatic water feeder that has failed. Never add water to a hot boiler that has run dry: turn it off and call us.' },
  { title: 'Pressure too high or relief valve dripping', text: 'on hot-water systems, usually a waterlogged expansion tank or a fill valve letting in too much water.' },
  { title: 'Pilot goes out or the burner locks out', text: 'a worn thermocouple or flame sensor, a dirty burner, or a draft problem in the chimney or flue, which is also a safety issue.' },
];

export const boilerFeatures: Feature[] = [
  { title: '24/7 emergency boiler repair', text: 'No heat can’t wait for Monday. We answer emergency calls day and night, every day.', icon: 'siren' },
  { title: 'Written price before any work', text: 'You see the diagnosis and the cost in writing and decide before we start. No surprise invoice.', icon: 'priceBadge' },
  { title: 'Steam and hot-water experience', text: 'Steam boiler repair is everyday work for us: one-pipe and two-pipe steam, hot-water radiators and baseboard.', icon: 'wrench' },
  { title: 'Licensed technicians', text: 'We diagnose the actual fault instead of swapping parts until something happens to fix it.', icon: 'hardHat' },
  { title: 'Same-day or next-day service', text: 'In most cases we can be there the same day or the next day, and no-heat emergencies come first.', icon: 'calendarClock' },
  { title: 'Based in Brooklyn', text: 'Tight cellars, old piping, co-op boards and NYC heat-season rules are part of everyday work for us.', icon: 'pin' },
];

// Mini-split repair page: common problems (title + usual cause) and reasons to choose us.
export const miniSplitProblems: Feature[] = [
  { title: 'Not cooling or not heating', text: 'dirty filters or a dirty coil, low refrigerant from a leak, a failed outdoor fan or capacitor, or simply the wrong mode or set point on the remote.' },
  { title: 'Blinking light or error code', text: 'the unit’s self-diagnosis: often a sensor fault, a communication error between the indoor and outdoor units, or a drain or refrigerant problem. Each brand uses its own codes.' },
  { title: 'Water dripping from the indoor unit', text: 'a clogged condensate drain line, a failed condensate pump, an indoor unit that isn’t level, or a dirty coil that freezes and then drips.' },
  { title: 'Frost on the coil or copper lines', text: 'restricted air through dirty filters or a dirty blower wheel, or low refrigerant. Switch the unit off and let it thaw before it damages the compressor.' },
  { title: 'Outdoor unit not running', text: 'a tripped breaker or disconnect, a failed capacitor or control board, or a fault in the wiring between the indoor and outdoor units.' },
  { title: 'Musty or sour smell', text: 'mold and bacteria building up on the coil, blower wheel and drain pan. A deep cleaning removes it; rinsing the filters alone won’t.' },
  { title: 'Rattling, buzzing or gurgling', text: 'loose panels, debris in the outdoor fan or a failing fan motor. Gurgling is often normal refrigerant flow, but can also mean a blocked drain.' },
  { title: 'Unit not responding to the remote', text: 'dead remote batteries, a failed receiver or control board, or a power problem at the breaker or disconnect.' },
];

export const miniSplitFeatures: Feature[] = [
  { title: '24/7 emergency service', text: 'No cooling in a heatwave or no heat in January can’t wait. We answer emergency calls day and night.', icon: 'siren' },
  { title: 'The brands NYC uses', text: 'We install and service Mitsubishi Electric, Daikin, Fujitsu and LG ductless systems.', icon: 'award' },
  { title: 'Diagnosis first', text: 'We read the error code and test the drain, refrigerant and electrical parts before replacing anything.', icon: 'hardHat' },
  { title: 'Written price before any work', text: 'You see the diagnosis and the cost in writing and decide before we start. No surprise invoice.', icon: 'priceBadge' },
  { title: 'Same-day or next-day service', text: 'In most cases we can be there the same day or the next day, and emergencies come first.', icon: 'calendarClock' },
  { title: 'Leaks found, not just topped up', text: 'Low refrigerant always means a leak. We find and repair it instead of just adding refrigerant.', icon: 'wrench' },
];

// AC repair page: common problems (title + usual cause) and reasons to choose us.
export const acProblems: Feature[] = [
  { title: 'Running but not cooling', text: 'a clogged filter or dirty coil, low refrigerant from a leak, a failed capacitor, or an outdoor unit that has stopped running.' },
  { title: 'Outdoor unit not running', text: 'a tripped breaker or outdoor disconnect, a failed capacitor or contactor, or a wiring fault between the indoor and outdoor units.' },
  { title: 'Ice on the copper lines or coil', text: 'restricted airflow from a dirty filter or blower, or low refrigerant. Switch the cooling off and let it thaw before it damages the compressor.' },
  { title: 'Water leaking indoors', text: 'a clogged condensate drain, a cracked drain pan or a failed condensate pump. In apartments the water often ends up in the ceiling below.' },
  { title: 'Short cycling', text: 'the system switching on and off every few minutes: a thermostat fault or poor location, an oversized system, or a refrigerant or electrical problem.' },
  { title: 'Breaker keeps tripping', text: 'a failing compressor or fan motor, a shorted wire or a failing capacitor. Stop resetting it and call us; repeated resets can damage the system.' },
  { title: 'Loud buzzing, grinding or rattling', text: 'worn fan motor bearings, a failing contactor, loose panels or debris in the outdoor fan.' },
  { title: 'High bills and uneven cooling', text: 'dirty coils, low refrigerant, leaky ductwork or a system that no longer suits the space.' },
];

export const acFeatures: Feature[] = [
  { title: '24/7 emergency AC repair', text: 'No cooling in a heatwave can’t wait. We answer emergency calls day and night across NYC.', icon: 'siren' },
  { title: 'Central air, ductless and rooftop units', text: 'Split systems, ductless mini-splits and commercial rooftop units, from Trane, Carrier and York to Daikin, Mitsubishi Electric, Fujitsu and LG.', icon: 'snowflake' },
  { title: 'Diagnosis first', text: 'A licensed technician tests the system and finds the actual fault before replacing anything.', icon: 'hardHat' },
  { title: 'Written price before any work', text: 'You see the diagnosis and the cost in writing and decide before we start. No surprise invoice.', icon: 'priceBadge' },
  { title: 'Same-day or next-day service', text: 'In most cases we can be there the same day or the next day, and emergencies come first.', icon: 'calendarClock' },
  { title: 'Leaks found, not just topped up', text: 'Low refrigerant always means a leak. We find and repair it instead of just adding refrigerant.', icon: 'wrench' },
];
