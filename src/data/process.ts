// "Our process" steps for the service pages (rendered by src/components/ProcessSteps.astro).
// Keep every step true to how the company works: diagnosis first, a written price before any
// work starts, clean work. Do not add response times or guarantees that are not confirmed.
export interface Step { title: string; text: string }

export const repairSteps: Step[] = [
  { title: 'Tell us what’s wrong', text: 'Call or book online and describe what’s happening. No-heat and no-cooling emergencies are answered 24/7.' },
  { title: 'Diagnosis first', text: 'A licensed technician tests the system and finds the actual fault before replacing anything.' },
  { title: 'Written price', text: 'You get the cost in writing and decide before any work starts.' },
  { title: 'The repair', text: 'We stock common parts, so most repairs are finished on the first visit. If a part has to be ordered, we tell you when it will arrive.' },
  { title: 'Test and clean up', text: 'We run the system through a full cycle, clean up the work area and explain what we fixed.' },
];

export const installationSteps: Step[] = [
  { title: 'Site visit', text: 'We look at the space, insulation, windows and existing ductwork or piping, and size the system to the building.' },
  { title: 'Written estimate', text: 'You get a written estimate with clear options and no obligation.' },
  { title: 'Permits and approvals', text: 'We pull the required permits. In co-ops and condos, we plan the installation around the board’s requirements.' },
  { title: 'Installation', text: 'Most residential installations take one to two days. We protect your home and clean up as we go.' },
  { title: 'Start-up and walkthrough', text: 'We test the system, coordinate inspections and show you how to use the controls.' },
];

export const maintenanceSteps: Step[] = [
  { title: 'Book before the season', text: 'Cooling in the spring, heating in the fall, at a time that suits you, including evenings and weekends.' },
  { title: 'Inspect and clean', text: 'We clean coils and filters, clear condensate drain lines and check airflow.' },
  { title: 'Test the system', text: 'We check refrigerant, electrical connections and safety controls, and on heating systems the burner, ignition and venting.' },
  { title: 'Report and next steps', text: 'We tell you what we found. If something needs repair, you get the price before any work starts.' },
];

export const boilerSteps: Step[] = [
  { title: 'Call or book online', text: 'Boiler not working, radiators cold or pipes banging? Tell us what’s happening. No-heat emergencies are answered 24/7.' },
  { title: 'Diagnosis on site', text: 'A licensed technician checks the burner, controls, water level, air vents, pressure and venting to find the actual cause.' },
  { title: 'Written price', text: 'You get the price in writing, with options when there is more than one fix, and decide before any work starts.' },
  { title: 'Clean, careful repair', text: 'We protect the area around the boiler, make the repair and clean up when we’re done.' },
  { title: 'Test and walkthrough', text: 'We run the boiler through a full heating cycle, check the radiators and explain what we fixed and what to watch for.' },
];

export const miniSplitSteps: Step[] = [
  { title: 'Tell us the brand and the code', text: 'Call or book online. The brand, the model and any blinking code help us bring the right parts. Emergencies are answered 24/7.' },
  { title: 'Diagnosis on site', text: 'A licensed technician checks the filters, coil, drain, refrigerant pressures and electrical parts to find the actual cause.' },
  { title: 'Written price', text: 'You get the cost in writing and decide before any work starts.' },
  { title: 'The repair', text: 'We stock common parts, so many repairs are finished on the first visit. If a part has to be ordered, we tell you when it will arrive.' },
  { title: 'Test and clean up', text: 'We run the system, check the air temperature and the drain, clean up and explain what we fixed.' },
];
