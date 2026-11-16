# Nereus Subsea website

Next.js (App Router) + React + TypeScript. Pages are prerendered to static HTML; the same Node.js server also runs
the enquiry endpoint that creates Leads in Zoho CRM.

## Run

Needs Node.js 20.9 or newer.

```sh
npm install
npm run dev        # development server on http://localhost:3000
npm run build      # production build
npm start          # production Node.js server (after a build)
npm run typecheck  # TypeScript check only
```

## Zoho CRM

The enquiry form posts to `POST /api/enquiry`, which runs on the server and creates a Lead in Zoho CRM. The Zoho
credentials are read from the environment on the server and never reach the browser.

1. Copy `.env.example` to `.env.local` (development) or set the same variables on the host (production).
2. Fill in `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_REFRESH_TOKEN` and, if the CRM is not in the US data centre,
   `ZOHO_ACCOUNTS_URL`. The comments in `.env.example` say where each value comes from.
3. Restart the server.

Until these are set the endpoint answers `503`, and the form falls back to opening the visitor's email app with the
enquiry filled in. The same fallback applies whenever Zoho cannot be reached, so an enquiry is never lost.

What the endpoint does, in order: rejects posts from other sites, caps the body size, ignores bots that fill the
hidden field, limits each address to 5 enquiries per 10 minutes, validates the fields, then creates the Lead.
To change which CRM fields are filled, edit `src/server/zoho/leads.ts`.

## Structure

```
src/
  app/                        Routes
    layout.tsx                <html>, site-wide styles and metadata
    page.tsx                  /
    our-purpose/page.tsx      /our-purpose
    underwater-hull-cleaning/ /underwater-hull-cleaning (page.tsx + FAQ structured data)
    ship-agency-services/     /ship-agency-services
    underwater-services-uae/  /underwater-services-uae
    company-policy/           /company-policy
    careers/                  /careers
    contact-us/               /contact-us
    abc/page.tsx              /abc (island tour prototype, not indexed)
    api/enquiry/route.ts      POST /api/enquiry → Zoho CRM
  components/
    layout/                   Shared chrome: SiteShell, SiteNav, SiteFooter, OceanLayer, EnquiryDialog, EnquiryForm,
                              PageScript
    inner/                    Shared by inner pages: InnerHero (breadcrumbs + title), Bubbles
    home/ purpose/ hull-cleaning/ ship-agency/ uae-ports/ company-policy/ careers/ contact/ island-tour/
                              The sections of each page
  content/                    Editable data: vacancies.ts (jobs on /careers), certifications.ts (certificate grid)
  scripts/                    Browser behaviour (plain JavaScript): nav, enquiry forms, GSAP + Lenis motion
    pages/                    One entry per kind of page: home, purpose, service (all inner pages), island-tour
  server/                     Server-only code
    zoho/                     config (env), token (OAuth), crm (API calls), leads (field mapping)
    rate-limit.ts
  lib/                        Shared by browser and server: enquiry fields + validation, site constants
  styles/                     styles.css (site-wide), page.css, purpose.css, service.css (service-page blocks),
                              inner.css (blocks the newer inner pages add)
public/media/                 Images and video
archive/vite-site/            The previous Vite version of the site, kept for reference
```

## How a page is put together

Each route renders `SiteShell` around its own `<main>`. `SiteShell` adds the top bar and menu, footer, ocean layer and
enquiry dialog, and loads the page's script from `src/scripts/pages/` once the page is in the browser.

The markup is React; the behaviour and animation are the existing plain-JavaScript modules, which read the finished
page. Two things follow from that:

- Links between pages are ordinary `<a>` links (full page loads), not `next/link`. The scripts set a page up once and
  do not tear it down, so client-side navigation would leave animations half wired.
- In development, edits to components and CSS show up live. Edits to files in `src/scripts/` need a browser refresh,
  because the running page has already been set up by the old script.

To add an inner page: copy one of the newer routes (e.g. `src/app/ship-agency-services/` and
`src/components/ship-agency/`), change the content, and keep `script="service"` on `SiteShell`. The blocks animate
through attributes, so new markup needs no new script:

| Attribute / class          | Effect                                                          |
| -------------------------- | --------------------------------------------------------------- |
| `data-chars` (hero title)  | Characters rise in                                              |
| `data-split` (headings)    | Words rise out of a mask on scroll                              |
| `.rm__lead` in a section   | Paragraph lights up word by word as it is read                  |
| `data-stagger` (a list)    | Items rise in one after another; `data-stagger="side"` from the sides |
| `data-tide` (a figure)     | Photo surfaces through a rising water line                      |
| `data-dive` (a section)    | Light rays and drifting particles behind the section            |
| `data-enquire` (a link)    | Opens the enquiry dialog; `data-service` preselects the service |

To list a job on `/careers`, add it to a group in `src/content/vacancies.ts`.

## Responsive sizing

Sizes scale in a straight line with the screen instead of jumping at breakpoints. `src/styles/styles.css` defines

```css
--fluid: clamp(0px, (100vw - 360px) / 1080, 1px); /* 0px on a 360px screen → 1px on a 1440px screen */
```

and any size that should run from MIN on phones to MAX on desktop is written

```css
padding: calc(72px + 78 * var(--fluid)); /* MIN + (MAX − MIN in px) × --fluid → 72px … 150px */
font-size: calc(1.7rem + 10.4 * var(--fluid)); /* 27.2px … 37.6px */
```

Below 360px and above 1440px the value holds at its end. Font sizes, section paddings, gaps and gutters use it;
media queries (900px, 640px and a few others) only change layout: columns, stacking, order.

## CSS notes

Next.js compiles CSS with Lightning CSS, which has two habits to know about (both are commented where they apply in
`src/styles/styles.css`):

- Do not put `translate`, `rotate` or `scale` in the same rule as a plain `transform` value; it drops one of them.
- Write `backdrop-filter` on its own, without a `-webkit-backdrop-filter` line. The build adds the prefix.
