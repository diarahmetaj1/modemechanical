# SEO for modemechanical.com

What is in place on the site, how it is kept correct, what to do at launch, and how to earn links.
`npm run build && npm run verify` checks everything in the first table on every build and fails on
any mistake.

## On the site

| Item | Status | Where / how it's enforced |
| --- | --- | --- |
| sitemap.xml | `/sitemap.xml` lists the 24 indexable pages at their canonical URLs; the 404 page is left out. Old addresses (`/sitemap_index.xml`, `/sitemap-index.xml`, `/sitemap-0.xml`) redirect to it. | `src/pages/sitemap.xml.ts`; verify fails if a page is missing or extra |
| robots.txt | Every crawler allowed, AI search crawlers named, `/api/` kept out, sitemap line. | `public/robots.txt`; verified |
| noindex | Only the 404 page is `noindex`; every other page is `index, follow`. | `BaseLayout` `noindex` prop; verified both ways |
| Meta titles | Unique, 50–60 characters (counted as shown, so `&` is one), keyword + location + brand. | `src/data/seo.ts`, `src/data/areas.ts`; verified |
| Meta descriptions | Unique, 150–160 characters, with the phone number on service and area pages. | same files; verified |
| Canonical tags | Self-referencing `https://modemechanical.com/...` with a trailing slash; `og:url` matches. | `BaseLayout`; verified |
| One H1 per page | Exactly one H1 on each page. | verified |
| Heading hierarchy | Starts at H1 and never skips a level (H1 → H2 → H3). | verified on every page |
| Schema markup | `HVACBusiness` on every page (hours, areas, 24/7 emergency line, services, profiles) with a stable `@id`; `WebSite` on the home page; `Service` on the 3 service pages and 7 area pages; `BreadcrumbList` on inner pages; `FAQPage` where FAQs are shown, matching the visible questions. | `BaseLayout`, `src/data/schema.ts`; verified (valid JSON, required types, FAQ text on page) |
| Images | Every image on every page is a `<picture>`: AVIF first, then WebP, then JPEG (photos) or PNG (logos, transparency kept), at several sizes, lazy-loaded below the fold, with fixed width/height (no layout shift). AVIF quality 60 for photos (as sharp as the JPEG fallback at about half its size; measured, see `src/lib/image-quality.ts`), 85 for logos. Photos carry no location data. Share images stay 1200×630 JPEG, since social networks don't show AVIF previews. | `src/components/Photo.astro`, `src/lib/image-quality.ts`, `public/images/og/`; verify fails on any image without an AVIF source |
| Alt text | Every image has descriptive alt text, including decorative duplicates (hidden from screen readers instead). | verified |
| URL slugs | Short, keyword-based, lowercase, hyphenated, trailing slash: `/hvac-repair/`, `/hvac-queens-ny/`. Old WordPress URLs redirect with 301s. | `vercel.json`, `public/_redirects` |
| Broken links | Every internal link, image, `srcset` file and `#anchor` resolves. | verified on every build |
| HTTPS | All URLs `https://`; no mixed content; HSTS header (2 years); Vercel redirects `http://` to `https://` automatically. Also nosniff, referrer-policy, frame and permissions headers. | `vercel.json`, `public/_headers`; verified (no `http://` URLs) |
| Core Web Vitals | Lighthouse (lab, simulated mid-range phone on slow 4G), December 2026, all 19 pages: desktop performance 100; mobile 96–98, Projects 92 (a photo gallery). Accessibility, Best Practices and SEO 100 on every page. Largest Contentful Paint 2.25–2.7 s on mobile (Projects 3.3 s), layout shift 0.03 or less. | heading font cut to the characters the site uses, sections far below the screen skip rendering until near, hero animation deferred, images sized and lazy-loaded; the Projects carousel only loads photos one step before they appear, and thumbnails have 200/300 px files; area-page project photos sit below the services list so they don't load with the top of the page |
| Mobile | Every page at 320, 360, 375, 390, 414, 768 and 1024 px wide: no sideways scrolling, no text under 12 px, every section appears when scrolled to, no script errors; jump links land on target. Every tap target is at least 44×44 px on phones and tablets (Apple's and WCAG's enhanced size), apart from links inside sentences; desktop layout is unchanged. | tested in Chromium with Playwright |
| Accessibility | 0 axe-core violations (WCAG 2.2 AA) on every page; screen-reader structure checked. | see `ACCESSIBILITY.md`, including the 10-minute VoiceOver test to do on a phone |
| Privacy policy | `/privacy-policy/`, linked from the footer and the contact form. Sections on Google Analytics and the assistant appear only when those are switched on. | `src/pages/privacy-policy/index.astro` |
| AI search | `/llms.txt` and `/llms-full.txt`, AI crawlers allowed. | see README "Getting found by AI assistants" |

Field data (real visitors' Core Web Vitals) appears in Search Console about a month after launch,
once Google has enough visits; lab scores above are the best predictor until then.

## At launch (owner)

1. **Domain in Vercel** (Project → Settings → Domains): add `modemechanical.com` and
   `www.modemechanical.com`, and set **modemechanical.com as the primary**, with www redirecting to
   it. That matches the canonical URLs. Vercel issues the HTTPS certificate automatically. Vercel
   preview deployments are marked `noindex` by Vercel, so they don't compete with the real site.
2. **Old WordPress URLs:** before switching DNS, open the old `https://modemechanical.com/sitemap_index.xml`
   and check that every URL listed there either still exists or has a redirect in `vercel.json`.
   Send me the list and I'll add any missing redirects.
3. **Google Search Console:** add a Domain property (DNS TXT record), submit
   `https://modemechanical.com/sitemap.xml`, and use URL Inspection → Request indexing for the home,
   service and area pages.
4. **Bing Webmaster Tools:** import the site from Search Console (one click) and submit the same
   sitemap. Bing also feeds ChatGPT search and Copilot.
5. **Google Business Profile:** website link `https://modemechanical.com/`, hours 08:00–20:00,
   service areas, and the address hidden (service-area business). Full checklist below.

## Google Business Profile checklist (map results)

The map results ("hvac near me", "boiler repair brooklyn") come from the Google Business Profile,
not from the website. In order of impact:

1. **Categories:** primary "HVAC contractor"; secondary only what you really do, for example
   "Air conditioning contractor", "Air conditioning repair service", "Heating contractor",
   "Furnace repair service".
2. **Services:** add each service the site has a page for (AC and heating repair, boiler repair,
   HVAC installation, maintenance, ductless mini-splits, heat pumps), with one or two lines each.
3. **Service areas:** Brooklyn, Queens, Manhattan, the Bronx, Staten Island, Long Island,
   Westchester County, matching the website.
4. **Website link with tracking:**
   `https://modemechanical.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
   Contact-form emails then show "source: utm_source=google, …", so you can see which leads came
   from the profile.
5. **Hours** exactly as on the site (Mon–Sun 08:00–20:00); same name and phone everywhere.
6. **Photos:** new photos of real jobs every week (equipment, finished installs, the team).
7. **Posts:** one short post a week (a finished job, a seasonal tip, "boiler service before winter").
8. **Reviews:** ask every happy customer, using the profile's "Ask for reviews" link; reply to every
   review. Reviews that name the service and borough help most.

## Only the owner can provide (each one adds trust for Google and customers)

- Whether the technicians are **insured** (the site says only "licensed" until confirmed).
- **License numbers**, **year founded**, the **owner's name and photo**, any **manufacturer
  certifications** that are real (they belong on the About page and in the schema).
- **Real customer reviews** (with permission) for the testimonials section, which stays hidden until then.
- **Where the other projects were** (11 of 20 have no location). Area pages show real local jobs
  ("HVAC Projects in Brooklyn/Manhattan"), so a Queens or Bronx job would give those pages the same proof.

## Search Console notes (December 2026, last 28 days)

12 clicks, 1.1K impressions, impressions rising from about 15 to 85 a day since mid-November.
Area pages get most impressions (Manhattan 197, Westchester 93, Brooklyn 90) but no clicks yet,
which usually means they rank on page 2 or lower; new pages take a few months to climb.

Changes made from the data:
- Manhattan page targets its top search, "mini split repair manhattan", and "manhattan hvac contractor"
  (title, H1, description, a paragraph and two mini-split FAQs).
- Westchester page covers "thermostat repair westchester county ny" (description, text, FAQ).
- Home page title "HVAC Contractor in Brooklyn, New York", for "hvac contractors / companies in new york".
- Old WordPress portfolio pages (`/rt-portfolios/...`, e.g. the healthcare project) redirect to `/projects/`.
  The site makes no healthcare specialty claim; clinics are served like any other repair call.

Keyword map (one main target per page, so pages don't compete):
- Home, Repair, Installation, Maintenance, Projects, Contact: **New York City** ("HVAC contractor in
  New York City", "AC & heating repair in New York City", ...). Schema lists New York City first,
  with each area linked to its Wikipedia page.
- Each area page: its own borough or county (Brooklyn, Queens, Manhattan, ...).
- `/boiler-repair/`: "boiler repair Brooklyn" and NYC (emergency, steam, "boiler not working", boiler service).
  Repair links to it, and it links back to Repair, Maintenance, Installation and the area pages.
- `/mini-split-repair/`: "mini split repair" for New York City, Manhattan first (the site's top search
  in Search Console: "mini split repair manhattan"), plus blinking codes, leaks, not cooling.
- `/radiator-problems/` (guide): "radiators banging", "radiator cold", "steam radiator hissing",
  "bleed a radiator", heat rules for NYC apartments. Informational searches in heating season; it
  links to boiler repair and is linked from it and from the footer. Article + FAQPage schema, with a
  visible "last updated" date: update the date whenever the guide changes.
- `/ac-repair/`: "AC repair" for New York City, Manhattan and Brooklyn first (no cooling, leaks, frozen
  coils, short cycling). `/hvac-repair/` stays the general AC and heating page and links to it.
- `/articles/`: the tips and guides section (in the main menu and the footer), listing every article
  from `src/data/articles.ts`. Each article targets a question people search and links to one service
  page; articles end with "More HVAC Guides" so they link to each other:
  - `/articles/why-is-my-ac-not-cooling/`: "AC not cooling", "AC running but not cooling" → AC repair.
  - `/articles/mini-split-error-codes/`: "mini split error codes", "mini split blinking light" by brand
    → mini-split repair (linked from it). Codes are examples, and the page says they vary by model.
  - `/articles/lower-ac-heating-bill-nyc/`: "lower AC bill", "save energy" → maintenance (linked from it).
    Figures are from the U.S. Department of Energy and say so.
  The radiator guide keeps its URL and is listed as an article. Articles carry Article + FAQPage schema
  and a breadcrumb Home / Articles / page. To add one: write the page under `src/pages/articles/`, add
  it to `src/data/articles.ts`, `seo.ts`, the sitemap, `scripts/verify-build.mjs`,
  `scripts/build-knowledge.mjs` and the page lists in the tests.

Service pages follow one structure (from the service-page brief): opening → common problems with
causes → why choose us → process (diagnosis first, written price, clean work) → building-specific
notes → service areas → FAQ (FAQPage schema) → call to action. Repair, Installation, Maintenance and
Boiler Repair all have the process steps (`src/data/process.ts`) and an FAQ (`src/data/faq.ts`).
To add another service page, write it the same way, but only for a real service with its own
content: near-copies of one page for each borough count as doorway pages and can hurt the site.
Not claimed until confirmed by the owner: "insured" (only "licensed" is stated).

Still to do (owner):
- `www.modemechanical.com` shows up as its own site: at your host, redirect www to
  `modemechanical.com`.
- Turn on **Average position** in the Performance report and recheck in a month.
- Google Business Profile and reviews drive the map results, which Search Console does not show.

## Backlink strategy

For a local contractor, links from relevant local and industry sites, and consistent listings, matter
far more than link volume. One mention from a manufacturer or a Brooklyn organisation is worth more
than hundreds of generic directory links.

**Rules for every listing: the same name, phone and website everywhere.**
`Mode Mechanical` · `(914) 223-3301` · `https://modemechanical.com/` · Brooklyn, NY 11238
(hide the street address where the site allows it, as on Google).

### 1. Foundation listings (weeks 1–2)
Google Business Profile · Bing Places · Apple Business Connect · Yelp · Facebook · Instagram ·
LinkedIn company page · Nextdoor business page · BBB · Angi · HomeAdvisor · Thumbtack · Houzz ·
Porch · YP.com · Manta · MapQuest/Foursquare.
These are mostly "nofollow" links, but they are what Google, Bing and AI assistants use to confirm
the business is real and where it works. Keep a sheet of each login and the exact details used.

### 2. Manufacturer and program listings (highest value; where you qualify)
- **Manufacturer contractor programs**: Mitsubishi Electric Diamond Contractor, Daikin Comfort Pro,
  Carrier Factory Authorized Dealer, Trane Comfort Specialist, Fujitsu Elite Contractor, and LG's
  dealer program. Each lists certified contractors on the manufacturer's "find a contractor" page.
  These are the most relevant links an HVAC company can get, and they bring leads directly.
- **NYS Clean Heat / Con Edison heat-pump incentive program**: participating contractors are listed
  for customers looking for rebated heat-pump installs. It's highly relevant for Brooklyn and Queens.
- **Distributor contractor lists**: the supply houses you buy from often list or recommend contractors.

### 3. Local Brooklyn and NYC links (months 1–3)
- **Business associations and BIDs** near your base (the 11238 area: Prospect Heights, Clinton Hill,
  Fort Greene): member directories link to members. The Brooklyn Chamber of Commerce does the same.
- **Sponsorships**: a youth team, a block party, a community garden. Sponsors are usually listed
  with a link.
- **Property managers, co-op/condo management companies and real-estate offices**: ask to be on
  their recommended-vendor pages after you've done work for them.
- **Trade partners**: plumbers, electricians, general contractors and architects you work with.
  Mutual "partners" pages are fine when the relationship is real.

### 4. Content that earns links (ongoing)
Write short, genuinely useful pages that local sites want to cite, for example:
- "Getting co-op board approval for a mini-split in Brooklyn"
- "Heat-pump rebates for NYC homeowners in 2027"
- "What NYC's Local Law 97 means for small buildings' heating"
Share them with neighbourhood newsletters, local news (Brooklyn Paper, Patch), building-management
blogs and community groups. One mention from local news is worth dozens of directory links.

### 5. Reviews (continuous)
Ask every happy customer for a Google review (send them your Google profile link; it is also on the site's Contact page), and
reply to every review. Reviews that name the service and neighbourhood help both Google Maps and AI
assistants.

### Avoid
Buying links, link networks, "1,000 backlinks" packages, mass directory submissions, paid guest
posts and large link swaps. They can get the site penalised and are hard to undo.

### Track progress (monthly)
- Search Console → Links: who links to the site.
- Ahrefs Webmaster Tools (free for your own site): backlinks and broken links.
- A simple sheet: each listing or link, the date, the details used, and the status.

### 90-day plan
| Weeks | Do |
| --- | --- |
| 1–2 | Launch steps above; Google Business Profile, Bing Places, Apple, Yelp, Facebook, Instagram complete and consistent |
| 3–4 | Remaining foundation listings; ask the last 20 customers for reviews |
| 5–8 | Apply to the manufacturer programs you qualify for and Clean Heat; join a local business association |
| 9–12 | Publish two helpful articles and share them locally; one sponsorship; partner pages with 2–3 trade partners |
