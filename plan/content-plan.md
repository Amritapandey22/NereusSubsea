# Nereus Subsea Website: Content and SEO Plan

> Discussion document for the content and design teams.
> Reference: the current site at [nereussubsea.com](https://www.nereussubsea.com/) and the new website prototype.

---

## 1. The problem with the current site

| What happens now | Why it reads like a brochure | Effect on SEO |
|---|---|---|
| Long generic paragraphs, for example "Worry not…" and "Have you encountered a situation where…" | It sells instead of informing, and every service sounds the same | Low engagement and weak signals about what each page is relevant for |
| Keyword stuffing ("underwater services Singapore" repeated in one block) | Sounds robotic | Can count against the page today |
| The homepage tries to cover everything: About (twice), 7 services, ROV, ship agency, 34 ports, certificates, testimonials, blog | No single message, and the visitor has to scroll through all of it | The homepage competes with the service pages for the same search terms |
| Claims like "leading", "best", "most comprehensive" | Nothing backs them up | They add nothing for SEO and nothing for trust |
| Strong proof is buried: 8 class approvals, the Deep Trekker ROV specs, the "Diavolezza" testimonial, the "Skip the Broker" positioning | The best material is hidden | Lost chances for E-E-A-T (Google's trust and expertise signals) |
| One page per service, but no pages that combine a service with a location | Doesn't match how ship managers search ("hull cleaning Fujairah") | The highest-intent local searches go uncaptured |

**Core idea:** the homepage gets visitors to the right place. Depth goes on dedicated service, location and proof pages, laid out in short, scannable blocks rather than long prose.

---

## 2. Guiding principles for both teams

1. **Show, don't describe.** If a video, a spec, a number or a logo can say it, don't write a paragraph.
2. **One idea per screen.** Each section has one job, one headline and at most one CTA.
3. **Proof over claims.** Replace "leading company" with facts like "Approved by DNV, ABS, LR, BV, RINA, ClassNK, CCS, IRS and KR."
4. **SEO depth without visual weight.** Indexable text can sit in accordions, tabs, spec tables and FAQs. Google indexes collapsed content on mobile-first.
5. **Write in the buyer's words.** Use the terms ship managers and superintendents search for: UWILD, IWS, propeller polishing, sea chest, off-hire, class survey.
6. **Real copy before visual design.** Designers never mock up with lorem ipsum. Content defines the components, and design defines the space each one gets.

---

## 3. Proposed site structure (multi-page)

The prototype is currently a single page with anchor links. For SEO it needs separate URLs, and existing URLs should be kept where possible to protect current rankings.

```mermaid
graph TD
  H[Home] --> S[Services hub]
  H --> L[Locations hub]
  H --> P[Proof: Certifications & Case studies]
  H --> A[About / Company]
  H --> B[Blog / Insights]
  H --> C[Contact / 24-7 Enquiry]
  H --> SA[Ship Agency - UAE & Oman]

  S --> S1[Hull Cleaning]
  S --> S2[Propeller Polishing]
  S --> S3[Survey & Inspection / UWILD]
  S --> S4[ROV Hull Inspection]
  S --> S5[Underwater Repair]
  S --> S6[Salvage & Recovery]
  S --> S7[Specialist Services e.g. stern tube seals]
  S --> S8[Fleet Performance Contracts]

  L --> L1[UAE - Fujairah / Dubai / Khor Fakkan]
  L --> L2[Singapore]
  L --> L3[Greece - Piraeus / Athens]
  L --> L4[Ports covered - 34]

  L1 --> X1[Hull cleaning in Fujairah]
  L2 --> X2[Hull cleaning in Singapore]
  L3 --> X3[Hull cleaning in Piraeus]
```

### Points to decide together

- **Service × location pages** (for example "Underwater hull cleaning in Singapore") are the biggest SEO opportunity. Only build them where you genuinely operate (3 hubs × 3 to 4 core services). Each one needs unique content: local port rules, a local team, a local case study. Copy-paste duplicates will hurt rankings.
- **Ship agency** serves a different buyer (port operations and charterers) for a different job. Decide whether it gets its own section with separate navigation, or a light cross-link from the homepage.
- **Preserve existing slugs** such as `/underwater-maintenance`, `/underwater-inspection` and `/rov-hull-inspection-services`. For anything renamed, prepare a 301 redirect map before launch.

---

## 4. Keyword strategy: build clusters, not keyword lists

| Cluster | Main page | Example target terms | Supporting blog topics |
|---|---|---|---|
| Hull cleaning | `/hull-cleaning` | underwater hull cleaning, in-water hull cleaning, hull cleaning [port] | Fouling and fuel cost, environmental rules on hull cleaning, cleaning vs coating |
| Inspection | `/underwater-inspection` | UWILD, in-water survey, IWS, CCTV hull inspection, class underwater inspection | UWILD vs dry dock, how to prepare for an IWS |
| ROV | `/rov-hull-inspection` | ROV hull inspection, ROV survey Singapore | ROV vs diver inspection |
| Propeller | `/propeller-polishing` | propeller polishing, prop polish fuel saving | Polishing intervals |
| Repair | `/underwater-repair` | underwater ship repair, blanking, cofferdam, stern tube seal repair | Underwater blanking (an existing post) |
| Location | `/locations/singapore` etc. | commercial diving company UAE, underwater services Fujairah | Port-specific guides |

### Rules for the content team

- One primary keyword per page, with 3 to 5 related variants. Never repeat the same phrase within a paragraph.
- Put the primary keyword in the title tag, H1, URL, first 100 words and one H2. Nowhere else needs it.
- Every blog post links to its main service page, and every service page links to 2 or 3 related posts.
- Before writing, pull a baseline from Google Search Console for the current site: which pages and queries already bring traffic. Protect those first.

---

## 5. Page templates and word budgets

Agree on these first. The content team writes to fixed slots, and the design team designs each slot once as a reusable component.

### 5.1 Homepage (about 350 to 450 visible words)

| # | Section | Status in prototype | Content job | Copy budget |
|---|---|---|---|---|
| 1 | Hero | Exists | Who you are, what you do, where. Fixed H1 with the keyword | H1 of 6 to 10 words, lead of 25 to 35 words, 2 CTAs |
| 2 | Proof strip | **New** | Instant credibility | 4 facts: since 2016, 3 branches, 34 ports, 9 class approvals (logos) |
| 3 | Dive story | Exists | Show the work | 3 steps × (heading of ≤6 words + 25 to 30 words) |
| 4 | Services grid | **New** | Route to service pages | 6 to 8 cards × (name + 1 line of ≤15 words + link) |
| 5 | "Skip the broker" | **New** | The differentiator | Headline + 3 points × 12 words |
| 6 | Testimonial | **New** | Third-party proof | 1 rotating quote, cut to ≤35 words |
| 7 | Branches | Exists | Local trust | Address, phone, region |
| 8 | Contact | Exists | Convert | Headline + 1 line + actions |
| 9 | Latest insights | **New** (optional) | Freshness and internal links | 3 titles only |

> **Prototype issue:** the H1 currently swaps "the UAE / Singapore / Greece" through JavaScript, so crawlers only see "the UAE". Keep the animation, but make the H1 static and keyword-led, for example *"Underwater hull cleaning & inspection for ships in the UAE, Singapore & Greece"*. The rotating word can then become a visual eyebrow line instead.

### 5.2 Service page (600 to 1,000 indexable words, about 250 visible on first scroll)

1. **Hero:** H1 with the keyword, a one-line outcome, a CTA and a short video or photo.
2. **What's included:** chips or icon list (for example rope guard, anode replacement).
3. **How it works:** 4 steps (request, plan, dive, report), ≤20 words each.
4. **Proof block:** specs (such as the ROV's 4K camera, 305 m depth rating, 300 m tether), class approvals, a sample report image.
5. **Where it's available:** links to location pages.
6. **Outcome or case snippet:** one number plus a quote.
7. **FAQ:** 4 to 6 questions in accordions. This is where most of the SEO depth lives, and it qualifies for FAQ schema.
8. **CTA:** "Vessel due in port? Share vessel, port, ETA."

### 5.3 Location page

- Local H1
- Branch and team photo
- Ports covered from this hub
- Services available here
- Local regulations or notes (for example rules on in-water cleaning in Singapore)
- A local testimonial
- Map, contact and `LocalBusiness` schema

### 5.4 Case study (new content type, high value)

- Vessel type, port, problem
- Scope and duration
- Result (speed or fuel figures where the client permits)
- A quote
- 3 to 4 images

> Twelve of these will do more for trust than all the current About text.

---

## 6. Writing guidelines (one-page brief for writers)

- **Voice:** direct, technical, calm, like an operations manager talking to a superintendent.
- **Sentences:** ≤20 words. **Paragraphs:** ≤3 lines on desktop.
- **Headlines** describe an outcome or action ("Fouling off. Speed back."), not a label ("Our Services").
- **Banned words:** leading, best, world-class, cutting-edge, worry not, one-stop.
- **Every claim** needs a number, a name or a document behind it.
- Use active voice and "you / we".
- Write a meta title (≤60 characters) and meta description (≤155 characters) for every page, plus alt text for every image.

### Before and after example (Salvage)

> **Before:** "Many a times, your vessel may face problems which require you to search for salvage and recovery services. Worry not, for Nereus Subsea has excellent commercial divers…"
>
> **After:** "Lost anchor, fouled mooring or debris on the seabed? Our dive teams locate, survey and recover it, with sonar seabed scans and HD video at every step."

---

## 7. Running content and design in parallel

```mermaid
gantt
  title Content + Design parallel workflow (phases, not dates)
  dateFormat  X
  axisFormat  %s
  section Joint
  Discovery & audit              :a1, 0, 1
  IA + keyword map + templates   :a2, 1, 2
  section Content
  Message house & homepage copy  :c1, 2, 3
  Service pages (batch 1)        :c2, 3, 5
  Location + case studies        :c3, 5, 7
  Blog cadence                   :c4, 7, 9
  section Design
  Component library from templates :d1, 2, 4
  Page builds with real copy       :d2, 4, 7
  section SEO / Dev
  Redirect map, schema, meta     :s1, 5, 7
  Launch + monitoring            :s2, 7, 9
```

| Phase | Content team | Design team | Shared output |
|---|---|---|---|
| **0. Discovery** | Audit existing pages: keep, rewrite or cut. Pull Search Console queries | Audit existing visuals and media; list footage gaps | Content inventory spreadsheet |
| **1. Architecture** | Keyword map (one keyword per URL) | Sitemap, navigation, user journeys (owner, manager, agency) | Approved sitemap + URL list + redirect map draft |
| **2. Templates** | Fill each template slot with real draft copy for 1 sample page | Wireframe each template using that copy | Template spec with word limits per block |
| **3. Message house** | Positioning, proof points, tagline ("Skip the Broker. Deal with the Doers.") | Visual tone: what's shown in video vs written in text | 1-page message house |
| **4. Production** | Write in batches: home, then top 4 services, then locations, then the rest | Build components; adjust layout when copy doesn't fit (content isn't cut blindly) | Weekly joint review on staging |
| **5. SEO and launch** | Meta, alt text, FAQ, internal links | Performance work: video posters, LCP, mobile | Schema, `sitemap.xml`, 301s, GA4 events |
| **6. Ongoing** | 2 posts and 1 case study per month | Templates for blog and case studies | Monthly ranking and lead report |

> **Working rule:** if copy doesn't fit the design, the content and design leads decide together whether to trim the copy, move it into an accordion, or give it its own page. Nobody squeezes it in alone.

---

## 8. Technical SEO checklist for the design and dev teams

- [ ] One H1 per page, readable in plain HTML and not built by JavaScript or embedded in a video.
- [ ] Video stays decorative: posters always set, never the only carrier of meaning, lazy-loaded below the fold.
- [ ] Schema markup: `Organization`, `LocalBusiness` × 3 branches, `Service`, `FAQPage`, `BreadcrumbList`, `Article` for the blog.
- [ ] Certifications become an HTML section with logos and issuing body, with the PDFs linked as downloads. Don't rely on the PDFs alone.
- [ ] Image file names and alt text describe the content (`propeller-polishing-singapore.webp`, not `IMG_123`).
- [ ] Core Web Vitals: LCP under 2.5 s on mobile. Check hero video weight.
- [ ] Keep `/blog/` (WordPress) on the same domain and link it from the main navigation and footer.
- [ ] The enquiry form asks for vessel name, IMO, port, ETA and service, and tracks submissions as conversions.
- [ ] Every page has a meta title and description.
- [ ] 301 redirect map from old URLs to new URLs is ready before launch.

---

## 9. What the content team needs from operations

Don't publish any of these without verification:

- [ ] Real numbers: vessels serviced, years of operation, typical response time, typical fuel saving after cleaning.
- [ ] 6 to 12 case studies, with client permission to name the vessel or company.
- [ ] Original photos and footage from each hub.
- [ ] Team bios or credentials (diver certifications such as IMCA/ADAS, if applicable).
- [ ] Current, valid certificate files (some linked on the live site show older expiry dates).

---

## 10. Questions for the kickoff meeting

1. Who is the primary buyer: ship owner, technical superintendent, or charterer? Does it differ by region?
2. Is ship agency a core part of the brand or a side line? (This decides the navigation.)
3. Which 3 services bring the most revenue? Those get written and designed first.
4. Which current pages already rank or bring leads? (Get the Search Console export.)
5. How much can you publish about clients (names, vessels, results)?
6. Will there be one English site, or regional variants later? This affects whether hreflang tags are needed.
7. Who signs off on technical accuracy: an operations lead per hub?

---

## 11. Next deliverables

- [ ] Content inventory spreadsheet (current site pages: keep, rewrite or cut)
- [ ] Keyword-to-URL map
- [ ] Approved sitemap and redirect map
- [ ] Template specs with word budgets
- [ ] Pilot service page (Hull Cleaning) with real copy plus wireframe
- [ ] Message house (positioning, proof points, voice)
