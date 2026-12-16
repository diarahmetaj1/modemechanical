export interface Faq { q: string; a: string }

export const homeFaq: Faq[] = [
  { q: 'Do you serve all five boroughs of New York City?', a: 'Yes. We are based in Brooklyn and work across all five boroughs: Brooklyn, Queens, Manhattan, the Bronx and Staten Island, as well as Long Island and Westchester County. Emergency calls are answered 24/7 at (914) 223-3301.' },
  { q: 'Can a heat pump heat my home through a New York winter?', a: 'Yes, in most homes. Cold-climate heat pumps are built to keep heating in freezing weather. In older or draftier homes, some owners keep the existing boiler or furnace as backup for the coldest days. We look at your home’s insulation and heating needs before recommending a system.' },
  { q: 'Can you add air conditioning to a home without ductwork?', a: 'Yes. Ductless mini-splits use an outdoor unit and slim indoor units in each room, connected by small refrigerant lines, so no ductwork is needed. They cool in summer and also heat efficiently, so many homeowners use them for both.' },
  { q: 'When should I schedule maintenance?', a: 'It’s best to schedule HVAC maintenance at least once a year, ideally in the spring for air conditioners and fall for heating systems. Regular service from our certified HVAC technicians helps prevent breakdowns, improves energy efficiency, and extends the life of your system.' },
  { q: 'How often should I replace HVAC filters?', a: 'We recommend changing your HVAC filters every 1 to 3 months, depending on usage, pets, and allergies. Clean filters keep your air conditioning system running efficiently and improve indoor air quality in your home or business.' },
  { q: 'Do you use genuine parts for repairs?', a: 'Yes, we use only genuine, high-quality parts for all HVAC repairs to ensure lasting performance and manufacturer warranty compliance. Your comfort and system reliability are our top priorities.' },
  { q: 'How do I get a quote for my repair?', a: 'Getting a quote is easy! Just contact our team by phone or online to schedule an HVAC inspection or service call. We’ll assess the issue and provide a transparent, no-obligation estimate for your air conditioner or heating system repair.' },
];

export const installationFaq: Faq[] = [
  { q: 'How long does an HVAC installation take?', a: 'Most residential installations are completed in one to two days. A ductless mini-split is often a single day; a full system replacement with new ductwork can take longer.' },
  { q: 'Do you handle permits and inspections?', a: 'Yes. We pull the required permits and coordinate inspections so the installation is fully code-compliant.' },
  { q: 'What does a new HVAC system cost in Brooklyn?', a: 'Cost depends on system type, size and the condition of the existing ductwork. We provide a written estimate after an on-site assessment, with no obligation.' },
  { q: 'Can you install air conditioning in a building without ductwork?', a: 'Yes. Ductless mini-splits need only a small opening for the refrigerant lines, and small-duct high-velocity systems run flexible tubing through closets and attics. Both avoid opening up walls.' },
  { q: 'Can a heat pump replace my boiler or furnace?', a: 'Often, yes. Cold-climate heat pumps can heat most homes on their own, and in older or draftier buildings the existing boiler or furnace can stay as backup for the coldest days. We assess the building before recommending one.' },
  { q: 'Will a new system lower my energy bills?', a: 'Usually, when it replaces older equipment and is sized correctly. An oversized system turns on and off too often and wastes energy, so we size every system to the building before quoting.' },
];

// HVAC repair page. Answers stay within what the site states elsewhere: diagnosis first, a written
// price before work, 24/7 emergencies, common parts in stock.
export const repairFaq: Faq[] = [
  { q: 'Do you offer 24/7 emergency HVAC repair?', a: 'Yes. Call (914) 223-3301 any time, day or night, for no heat, no cooling or a system that won’t start. We answer emergency calls around the clock across New York City.' },
  { q: 'How much does an HVAC repair cost?', a: 'It depends on the fault and the part. A technician diagnoses the problem first, and you get the price in writing before any work starts, so there is no surprise invoice.' },
  { q: 'Can you fix it on the first visit?', a: 'Usually. We stock common parts, so most repairs are finished on the first visit. If a part has to be ordered, we tell you when it will arrive and what it costs.' },
  { q: 'Should I repair or replace my system?', a: 'Repair usually makes sense when one part has failed on a system in good condition. Replacement is worth considering when a major component fails on an older system, breakdowns keep coming back, or repair costs approach the price of a new system. We give you both options in writing.' },
  { q: 'What can I check before I call?', a: 'Make sure the thermostat is set to heat or cool and has fresh batteries, check the circuit breaker and the system’s emergency switch, and look at the filter. If you see ice on the AC lines, turn the system off and let it thaw. If you smell gas, leave the building and call 911.' },
  { q: 'Which brands do you repair?', a: 'We install and service Trane, Daikin, Mitsubishi Electric, Fujitsu, Carrier, LG and York. For another brand, call us and we’ll tell you whether we can help.' },
];

// HVAC maintenance page.
export const maintenanceFaq: Faq[] = [
  { q: 'How often should HVAC equipment be serviced?', a: 'Once a year for each system: air conditioners in the spring and heating systems in the fall. Heat pumps and mini-splits that heat and cool all year benefit from a check before each season.' },
  { q: 'What does an HVAC tune-up include?', a: 'Cleaning coils and filters, clearing condensate drains, checking refrigerant, airflow and electrical connections, and testing the safety controls. Heating visits also cover the burner, ignition and venting.' },
  { q: 'Does maintenance keep my manufacturer warranty valid?', a: 'Many manufacturers require regular professional maintenance to keep their warranty in force, so keep the records from each visit.' },
  { q: 'Is maintenance worth it on a newer system?', a: 'Yes. Dirt on coils and filters and clogged drains build up on new equipment too, and a yearly check keeps efficiency up and stops small issues from turning into breakdowns.' },
  { q: 'Do you service boilers and steam heating systems?', a: 'Yes. A yearly boiler service before heating season checks the burner, safety controls, water level and venting, so worn parts are replaced before they fail in January.' },
  { q: 'Do you maintain systems in apartment buildings and businesses?', a: 'Yes. We service equipment in multi-family buildings, offices and storefronts, and schedule visits around tenants and business hours.' },
  { q: 'How much does a maintenance visit cost?', a: 'One flat price for the visit, quoted when you book. If we find something that needs repair, you get that price before any work starts.' },
];

// Boiler repair page (Brooklyn and New York City).
export const boilerFaq: Faq[] = [
  { q: 'What should I do if my boiler stops heating?', a: 'Check the thermostat and its batteries, the boiler’s emergency switch and the circuit breaker. On a steam boiler, check the water level in the sight glass, but never add water to a hot boiler. If the burner keeps locking out, stop resetting it and call us at (914) 223-3301, 24/7.' },
  { q: 'Why are my radiators banging?', a: 'Usually it’s water hammer: water trapped where steam should flow. Steam valves should be fully open or fully closed; other causes are radiator pitch, sagging pipes or too much water in the boiler, and most can be fixed without replacing anything.' },
  { q: 'Why do some rooms stay cold while others overheat?', a: 'In steam systems, it is usually stuck or mismatched air vents; in hot-water systems, air trapped in the radiators or piping. Balancing the vents, valves and water level usually evens out the heat.' },
  { q: 'How much does boiler repair cost in Brooklyn?', a: 'It depends on the cause: a vent or a control costs far less than a pump or a cracked section. We diagnose first and give you a written price before any work starts.' },
  { q: 'Should I repair or replace my boiler?', a: 'Repair makes sense when a part has failed: a control, valve, vent, igniter or pump. Consider replacement when the boiler itself is cracked and leaking, keeps breaking down, or parts are no longer made. We give you both options in writing, including whether a heat pump could take over the heating.' },
  { q: 'How often should a boiler be serviced?', a: 'Once a year, ideally in the fall. A boiler service checks the burner, safety controls, water level and venting, and catches worn parts before winter.' },
  { q: 'Do you repair boilers in apartment buildings and co-ops?', a: 'Yes. We repair and maintain boilers in multi-family, co-op and mixed-use buildings, coordinate access with the super or managing agent, and answer no-heat emergencies around the clock.' },
  { q: 'Do you repair both steam and hot-water boilers?', a: 'Yes: one-pipe and two-pipe steam systems with cast-iron radiators, and hot-water systems with radiators or baseboard heat.' },
];

// Mini-split repair page (New York City).
export const miniSplitFaq: Faq[] = [
  { q: 'Why is my mini-split blinking?', a: 'A blinking light is the unit’s error code. It points to the part of the system with a fault, from a sensor to the drain or the refrigerant. Note the code and the brand, switch the unit off and call us; resetting it again and again doesn’t fix the cause.' },
  { q: 'Why is water dripping from my mini-split?', a: 'Usually the condensate has nowhere to go: the drain line is clogged, the small condensate pump has failed, or the indoor unit has tilted. A dirty coil that freezes and thaws can drip too. Switch the unit off to protect the wall and floor, and call us.' },
  { q: 'Why is my mini-split running but not cooling?', a: 'First check that it is in cool mode (not fan or dry) and that the filters are clean. If the air still isn’t cold, the usual causes are low refrigerant from a leak, a dirty coil or an outdoor unit that isn’t running. Those need a technician.' },
  { q: 'Is it normal for my mini-split to stop heating in winter?', a: 'Yes, for a few minutes at a time. In cold weather the outdoor unit defrosts itself, so heating pauses and the outdoor unit may give off steam. If heating doesn’t come back within about 15 minutes, or the outdoor unit is frozen solid, call us.' },
  { q: 'How much does mini-split repair cost?', a: 'It depends on the fault: clearing a drain costs far less than replacing a control board, a fan motor or a compressor. We diagnose first and give you a written price before any work starts.' },
  { q: 'Is it worth repairing an old mini-split?', a: 'Usually, if the unit is in good condition and the fault is a part like a sensor, board, fan motor or pump. Replacement is worth considering when the compressor fails on an older unit, leaks keep coming back, or the system uses R-22, an older refrigerant that is no longer produced. We give you both options in writing.' },
  { q: 'Which mini-split brands do you repair?', a: 'We install and service Mitsubishi Electric, Daikin, Fujitsu and LG ductless systems, as well as Trane, Carrier and York equipment. For another brand, call us and we’ll tell you whether we can help.' },
  { q: 'How often should a mini-split be serviced?', a: 'Rinse the washable filters every few weeks when the system is in heavy use, and have it professionally cleaned and checked at least once a year. Systems that heat and cool all year benefit from a check before each season.' },
];

// Radiator guide (steam and hot-water heat). General guidance only: no company claims beyond contact details.
export const radiatorFaq: Faq[] = [
  { q: 'Is it normal for steam radiators to hiss?', a: 'Yes, while they heat up: that is air leaving through the vent. Steam hissing out constantly, spitting water or a loud whistle means the vent is failing or water is trapped in the radiator.' },
  { q: 'Should a steam radiator valve be partly open?', a: 'No. On one-pipe steam, the valve must be fully open or fully closed. A partly open valve traps water and causes banging. To turn one radiator down, fit a thermostatic vent instead.' },
  { q: 'Can I bleed a steam radiator?', a: 'No. Only hot-water radiators have bleed valves. Steam radiators let air out through their vent automatically; if the vent is stuck, it needs replacing.' },
  { q: 'Why is the top of my radiator cold?', a: 'On a hot-water radiator, that is trapped air, and bleeding the radiator lets it out. On a steam radiator, a cold radiator usually means a clogged air vent or a closed valve.' },
  { q: 'How can I prevent radiator problems?', a: 'Have the boiler serviced once a year before heating season, keep one-pipe steam valves fully open or fully closed, and replace any vent that hisses steam or spits water.' },
];

// AC repair page.
export const acRepairFaq: Faq[] = [
  { q: 'How fast can you come for AC repair?', a: 'In most cases the same day or the next day. Emergency calls are answered 24/7 at (914) 223-3301, and a home with no cooling during a heatwave comes first.' },
  { q: 'How much does AC repair cost?', a: 'It depends on the fault: replacing a capacitor or clearing a drain costs far less than a compressor or a refrigerant leak repair. We diagnose first and give you a written price before any work starts.' },
  { q: 'Should I repair or replace my air conditioner?', a: 'Repair usually makes sense when the system is in good condition and the fault is a part like a capacitor, motor or board. Replacement is worth considering when the compressor fails on an older system, leaks keep coming back, or it still uses R-22, a refrigerant that is no longer produced. We give you both options in writing.' },
  { q: 'Do you repair central air and ductless systems?', a: 'Yes: central air split systems, ductless mini-splits and commercial rooftop units, including Trane, Carrier, York, Daikin, Mitsubishi Electric, Fujitsu and LG equipment.' },
  { q: 'Is it normal for an AC to need refrigerant every year?', a: 'No. Refrigerant runs in a sealed loop and isn’t used up. If the system is low, there is a leak, and we find and repair it rather than just adding more.' },
  { q: 'Do you work in apartments, co-ops and condos?', a: 'Yes. We coordinate access with the super or managing agent, plan roof access for rooftop condensers, and work within the building’s rules on hours and elevators.' },
];

// Article: why is my AC not cooling. General guidance only: no company claims beyond contact details.
export const acNotCoolingFaq: Faq[] = [
  { q: 'Can I add refrigerant to my AC myself?', a: 'No. Refrigerant has to be handled by an EPA-certified technician, and a system that is low on refrigerant has a leak. Adding more without fixing the leak only delays the next breakdown.' },
  { q: 'Should I turn my AC off if the coil or lines are frozen?', a: 'Yes. Switch the cooling off and run only the fan so the ice melts, which can take a few hours. Check the filter, and if it freezes again after you restart it, call a technician.' },
  { q: 'Why can’t my AC keep up on the hottest days?', a: 'On very hot, humid days a correctly sized system may run almost nonstop. If it never catches up, even in the evening, or the air from the vents never feels cold, have it checked for dirty coils or low refrigerant.' },
  { q: 'How often should an air conditioner be serviced?', a: 'Once a year, ideally in spring before the first heatwave. A tune-up cleans the coils and drain, checks the refrigerant and electrical parts, and catches most problems before they stop the system.' },
];

// Article: mini-split error codes. General guidance only.
export const miniSplitCodesFaq: Faq[] = [
  { q: 'Can I reset a mini-split error code?', a: 'Switching the unit off at the breaker for a few minutes often clears the code. If the same code comes back, the fault is still there and resetting it again won’t fix it.' },
  { q: 'What does a communication error mean on a mini-split?', a: 'The indoor and outdoor units can’t exchange signals. Common causes are a loose or damaged wire between them, a power problem at the outdoor unit or a failed control board.' },
  { q: 'Why is my mini-split light on after cleaning?', a: 'Many mini-splits have a filter reminder light that comes on after a set number of hours. It doesn’t mean a fault; your manual shows how to reset it.' },
  { q: 'Where do I find the codes for my model?', a: 'In the owner’s or installation manual, usually also on the manufacturer’s website under the model number printed on the side label of the indoor unit. Or call us with the brand and the code.' },
];

// Article: how to lower your AC and heating bill. Figures from the U.S. Department of Energy.
export const lowerBillFaq: Faq[] = [
  { q: 'What temperature should I set my AC to in summer?', a: 'The U.S. Department of Energy suggests 78°F when you are home and need cooling, and higher when you are away.' },
  { q: 'What temperature should I set my heat to in winter?', a: 'The U.S. Department of Energy suggests 68°F while you are awake and at home, and lower while you are asleep or away.' },
  { q: 'Does turning the thermostat back when I’m out really save money?', a: 'Yes. According to the U.S. Department of Energy, turning it back 7°F to 10°F for 8 hours a day can save as much as 10% a year on heating and cooling.' },
  { q: 'Do ceiling fans lower my energy bill?', a: 'They can. A ceiling fan lets you raise the thermostat about 4°F without feeling warmer, according to the U.S. Department of Energy. Fans cool people, not rooms, so switch them off when you leave.' },
];
