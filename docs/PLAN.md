> **Status: original approved plan, kept for reference.**
>
> This is the plan as approved before implementation began. It holds the
> Healthcare Australia research, the regulatory context, the brand rationale
> and — most importantly — the **pre-launch compliance checklist in §6**,
> which is still fully outstanding.
>
> For the *current* state of the codebase, read [`README.md`](../README.md).
> Where the two disagree, the README is right.
>
> **What changed during the build:**
> - Shipped on **Next.js 16**, not 15 (create-next-app default moved).
> - Phases 0–7 are done. Phase 8 (launch readiness) is not.
> - Sanity is fully built but needs a project created via browser login.
> - Resend is fully built but needs an API key. Until then every
>   submission saves with nobody notified.
> - Added beyond the plan: security headers, a `notified_at` audit column,
>   and file-content fallback so a CMS outage cannot take the site down.

---

# Hidayah Health Care Australia — Brand, Website & Platform Plan

## Context

Hidayah Health Care Australia is a new aged care organisation with no existing digital
presence (`/Users/naz/Desktop/Projects/Hidayah` is empty). The goal is to replicate the
business model of Healthcare Australia (HCA, healthcareaustralia.com.au) — Australia's
largest healthcare workforce and care provider — across four revenue streams, and to
launch a website that supports all of them.

This plan covers brand identity (logo, palette, typography), technical architecture,
information architecture, content model, and a phased build.

### What HCA actually does (research findings)

I mapped all 228 pages via `sitemap_index.xml`. HCA runs **two businesses on one site**:

| Stream | Audience | Evidence |
|---|---|---|
| **Care delivery (B2C)** | Older people + families | `/homecare/`, `/fully-managed-homecare/`, `/self-managed-homecare/`, `/chsp-page/`, `/community-care/` |
| **Workforce supply (B2B)** | Facility operators, government | `/clients/aged-care-clients/`, `/our-services/workforce/`, `/our-services/additional/government-solutions/` |
| **Jobseeker funnel** | Nurses, carers, doctors, AHPs | `/find-a-job/` (8 role verticals), `/registration/`, ~40 location landing pages |
| **Education / RTO** | Individuals + employers | `/our-services/education/registered-training/` (Cert III, Cert IV, Diploma) |

**Their tech stack** (measured, not assumed): WordPress on Apache/2.4.58 (Ubuntu), custom
theme `hca-2020`, WPForms + form-abandonment tracking, Google Tag Manager (duracelltomi),
Yoast SEO, W3 Total Cache, CloudFront CDN. Fonts: Quicksand, Roboto, Open Sans, Caveat.
Six separate login portals (eHCA, Deputy, Zanda, EmployEase, Online Learning, HCA Connect)
— a symptom of bolted-on systems, and something to avoid.

**Patterns worth copying:**
- A **stat band** high on the homepage (35,000 people in care daily · 120,000 professionals
  · 50+ years · 28 offices). Cheap, powerful trust signal.
- Every service page follows the same skeleton: *Hero → What is it? → What's included →
  Why choose us (4 icons) → How it works (3–4 numbered steps) → Latest insights → CTA*.
  This is a page-builder pattern, and it is why they can run 228 pages cheaply.
- **Dual CTA discipline**: every page has one soft CTA ("Book consultation") and one hard
  CTA ("Enquire now" / phone number).
- A **career-advice hub** with one page per role (`/insights/career-advice/registered-nurse/`
  etc.) — pure SEO capture for jobseekers.
- **Location landing pages** per city/region — the bulk of their organic search footprint.
- Lead magnet: downloadable Salary Guide in exchange for an email.

**Patterns worth improving on:**
- No pricing transparency anywhere — a real trust gap you can exploit, especially now that
  Support at Home price caps (1 July 2026) make published pricing feasible.
- Six fragmented portals; slow WordPress; generic corporate-blue visual language.
- Thin eligibility/assessment guidance — families arrive confused about My Aged Care and
  leave no less confused.

### Regulatory context (as of September 2026)

This is not background — it dictates page content and legal exposure:

- The **Aged Care Act 2024** commenced **1 November 2025**, supported by the Aged Care
  Rules 2025. It replaced the Aged Care Act 1997.
- **Support at Home** replaced Home Care Packages and STRC on **1 November 2025**.
  Eight classification levels (~$10,731 to ~$78,106/yr) replace the old four package
  levels. Quarterly budgets, not annual. Clinical care is fully government-funded.
- **From 1 July 2026**: government price caps apply to every Support at Home service.
- **From 1 October 2026**: personal care becomes fully government-funded, zero
  co-contribution. *This is three weeks away — the site must be written for it.*
- **Strengthened Quality Standards** (7 standards) apply from 1 Nov 2025 and explicitly
  cover **diversity**, dementia, food and nutrition, governance and clinical care.
- CHSP continues as the entry-level program.

### Decisions taken

- **Four streams at launch**: aged care (B2C), NDIS/disability, workforce supply (B2B),
  and a jobseeker funnel. No RTO/education stream in phase 1.
- **Lean launch, built to grow**: ~26 real pages, with HCA's full IA designed in so
  phase 2 expansion is additive, not a rebuild.
- **Next.js + headless CMS**, so non-technical staff edit content without touching code.
- **Full brand design from scratch.**
- **Culturally responsive care is the core differentiator**, positioned as a signature
  strength while remaining explicitly open to all backgrounds.

---

## 1. Brand

### Name and meaning

*Hidayah* (هداية) — Arabic for **guidance**, being shown the right path. This is the
strategic core of the brand, and it maps unusually well onto the actual product: families
navigating My Aged Care, Support at Home classifications and NDIS plans are lost, and the
job is to guide them. The brand line follows from the name, not from a whiteboard.

**Positioning statement:** *Guidance you can trust, care that respects who you are.*

**Tagline candidates** (pick one at kickoff):
- "Guided by care." — short, works as a lockup with the mark
- "Care that knows you."
- "The right path, together."

### Logo

**Primary concept — the Guiding Star.** An eight-point geometric star (*khatam*), the
foundational motif of Islamic geometric art, constructed from two overlapping squares.
Drawn with open, rounded strokes rather than solid fill, so it simultaneously reads as:
a **compass rose** (guidance), a **star** (light, direction), and — because the strokes
meet at a soft centre — a **bloom or gathering of hands** (care).

Why this works: it carries authentic cultural heritage for the communities you serve,
while a non-Muslim family reads only a warm, competent compass. It is not a crescent, not
a mosque silhouette, not a religious symbol — it welcomes everyone, and it resonates with
those who recognise it. It also has real practical virtues: radially symmetrical (perfect
as an app icon and favicon), legible at 16px, and it works in a single flat colour.

**Construction:** 8-point star on a 24×24 grid, 2.5-unit stroke weight, 4-unit corner
radius on the outer points, generous open counters. Optional inner negative-space
octagon to add depth at large sizes.

**Lockups to produce:**
- Horizontal: mark + "Hidayah" (semibold) + "Health Care Australia" (regular, smaller,
  set on a second line)
- Stacked: mark above wordmark — for square placements and social avatars
- Mark only: favicon, app icon, uniform embroidery, vehicle decal
- Reversed (white on Jade) and single-colour black/white for faxed forms and print

**Alternative concept if the star is rejected:** *The Open Path* — two asymmetric arcs
forming both a pathway curving to the horizon and a pair of sheltering hands. Softer and
more secular, but more generic and closer to what every other provider uses.

### Colour palette

Deliberately avoids the cold corporate blue that HCA and nearly every Australian aged care
provider defaults to. Green carries health, growth and calm — and is culturally resonant.
Gold carries light, guidance, warmth and dignity.

| Token | Hex | Role |
|---|---|---|
| `jade-900` | `#0A3B34` | Deepest brand green — footers, dark sections |
| `jade-700` | `#0F5C52` | **Primary.** Buttons, links, headings |
| `jade-500` | `#1A8574` | Hover states, illustrations |
| `jade-100` | `#DCEDE8` | Tinted section backgrounds |
| `gold-600` | `#B8860F` | **Accent.** Used sparingly — highlights, active states |
| `gold-400` | `#D9A441` | Decorative, iconography, the star mark |
| `gold-100` | `#FBF1DC` | Warm callout backgrounds |
| `ink-900` | `#14211E` | Body text (13.1:1 on sand-50) |
| `ink-600` | `#4A5A55` | Secondary text (5.9:1 — AA at all sizes) |
| `sand-50` | `#FAF7F2` | Page background — warm, not clinical white |
| `sand-200` | `#EDE6DA` | Borders, dividers, card edges |
| `clay-500` | `#C4643F` | Rare human warmth accent in imagery/illustration |

Semantic colours (success/warning/error/info) derive from these hues rather than shipping
default Tailwind red and green, so error states still look like the brand.

**Contrast is a hard requirement, not a nice-to-have.** The primary audience is people
over 75 and their adult children, often reading on a phone in poor light. Every
foreground/background pairing is validated to **WCAG 2.2 AA minimum, AAA for body text**.
Colour is never the sole carrier of meaning.

### Typography

| Role | Typeface | Rationale |
|---|---|---|
| Headings | **Fraunces** (variable) | Warm humanist serif with a *softness* axis. Distinctive and human where competitors are cold and generic. Set at low optical size for warmth. |
| Body / UI | **Public Sans** (variable) | The typeface of the Australian Government Design System. Signals civic trust, was designed for accessibility, and has excellent numerals for phone numbers and fee tables. |
| Arabic script | **IBM Plex Sans Arabic** | For bilingual content in phase 2. Pairs cleanly with Public Sans. |

*Safer fallback if Fraunces reads as too editorial for a clinical audience:*
**Source Serif 4** for headings. Decide by comparing both on the homepage hero.

**Type scale:** base **18px**, not 16px — non-negotiable for this audience. 1.25 modular
ratio. Body line-height 1.65. Line length capped at 68 characters. Minimum type size
anywhere on the site is 16px, including footers and legal text.

### Voice

Plain English, Grade 8 reading level, second person. Short sentences. No "solutions",
no "leverage", no "holistic care journey". Say *"We'll help you work out what you're
entitled to"*, not *"We facilitate funding optimisation"*. Every page answers three
questions in order: **What is this? Am I eligible? What happens next?**

---

## 2. Technical architecture

| Layer | Choice | Rationale |
|---|---|---|
| Framework | **Next.js 15**, App Router, React Server Components, TypeScript strict | Best-in-class SEO (critical — this is an organic-search business), fast, huge talent pool in Australia for future maintenance |
| Styling | **Tailwind CSS v4** with design tokens as CSS custom properties | Tokens defined once in `@theme`, consumed by both Tailwind and the CMS preview |
| CMS | **Sanity** (hosted, embedded Studio at `/studio`) | Real-time visual editing, generous free tier, no database to operate, structured content that fits the page-builder pattern HCA proved works |
| Database | **Neon Postgres**, `ap-southeast-2` (Sydney) | Form submissions and job applications contain sensitive health information — Australian data residency matters here. Provisioned via the Neon MCP already available in this session. |
| File storage | **Neon storage buckets** (or Vercel Blob) | CV/resume uploads, presigned URLs, never public |
| Email | **Resend** with React Email templates | Enquiry routing to the right inbox, plus confirmation emails to the sender |
| Hosting | **Vercel**, Sydney region | Zero-config Next.js, preview deploys per branch, edge caching |
| Analytics | **GA4 via GTM** + **Vercel Analytics** | Matches what HCA runs; GTM lets marketing add tags without deploys |
| Forms | Next.js **Server Actions** + Zod validation + Cloudflare Turnstile | No client-side secrets, progressive enhancement, works without JS |
| Testing | **Vitest** (unit), **Playwright** (E2E), **axe-core** (a11y in CI) | Accessibility failures break the build, not just the audit |

**Why not WordPress** (what HCA runs): it works for them, but it would mean configuring a
CMS rather than building an asset you own, and their own site demonstrates the cost —
slow, plugin-dependent, and six disconnected portals. Next.js + Sanity gives non-technical
staff the same editing freedom with far better performance and SEO.

### Repository structure

```
/Users/naz/Desktop/Projects/Hidayah
├── app/
│   ├── (site)/                    # public site, shared layout
│   │   ├── page.tsx               # homepage
│   │   ├── aged-care/…
│   │   ├── disability-ndis/…
│   │   ├── for-providers/…
│   │   ├── careers/
│   │   │   ├── jobs/[slug]/       # job detail
│   │   │   └── register/          # candidate registration
│   │   ├── about/…
│   │   ├── insights/[slug]/
│   │   └── legal/…
│   ├── studio/[[...tool]]/        # embedded Sanity Studio
│   ├── api/                       # revalidation webhook, CV upload
│   └── actions/                   # server actions: enquiry, application, referral
├── components/
│   ├── ui/                        # primitives: Button, Field, Accordion…
│   ├── blocks/                    # page-builder sections (see §4)
│   └── forms/
├── sanity/
│   ├── schemas/                   # documents + block types
│   └── lib/                       # client, queries, image URL builder
├── lib/
│   ├── db/                        # Drizzle schema + Neon client
│   ├── email/
│   └── validation/                # shared Zod schemas
├── styles/tokens.css              # the palette + type scale, single source of truth
└── brand/                         # logo SVGs, favicon set, brand guide PDF
```

---

## 3. Information architecture

26 pages at launch. HCA's full structure is designed in, so phase 2 additions slot into
existing routes rather than forcing a restructure.

**Primary navigation**

1. **Aged Care** — Overview · Support at Home · CHSP · Private Care · **Culturally Responsive Care**
2. **Disability & NDIS** — Overview · For Participants · For Coordinators & Plan Managers
3. **For Providers** — Overview · Aged Care Facilities · Disability & Community · Clinical Governance
4. **Careers** — Find a Job (board) · Register With Us · Why Work With Hidayah
5. **About** — Our Story · Quality & Safety · Our Team · Locations
6. **Insights** — blog index + posts
7. **Contact**

**Persistent header:** phone number (tap-to-call on mobile), "Book a free consultation"
as the primary button. **Footer:** ABN/ACN, registration statements, quick links, the four
legal pages, acknowledgement of country.

**Legal & compliance pages:** Privacy Policy · Terms of Use · **Feedback & Complaints**
(a regulatory obligation under the Aged Care Act 2024, not optional) · Accessibility
Statement.

**Utility routes:** `/refer` (refer a client — GPs, hospital discharge planners, and My
Aged Care assessors are a major referral channel), `/refer-a-worker`, `/sitemap.xml`,
`/robots.txt`.

### The differentiating page

`/aged-care/culturally-responsive-care/` is the page no competitor has done well, and it
maps directly onto Strengthened Quality Standard requirements for diversity. It should
cover concretely — not abstractly — halal meal preparation, prayer time and direction
accommodation, gender-matched personal care, bilingual support workers with named
languages, Ramadan and Eid care planning, culturally-aware end-of-life and palliative
support, and family involvement in care decisions. Concrete beats warm words: a family
choosing a provider is scanning for whether you actually understand their life.

This page will also be the strongest organic-search asset on the site, because the search
demand exists and essentially nobody is serving it.

---

## 4. Content model (Sanity schemas)

**Documents:** `page` · `service` · `job` · `officeLocation` · `teamMember` · `post` ·
`testimonial` · `faq` · `siteSettings` · `navigation` · `redirect`

**Page-builder blocks** — this is what lets HCA run 228 pages cheaply, and it is the single
most important architectural decision here. Every service page composes from:

`hero` · `statBand` · `serviceGrid` · `stepProcess` · `featureSplit` · `iconFeatures` ·
`testimonialSet` · `faqAccordion` · `ctaBand` · `richText` · `logoStrip` · `pricingTable` ·
`jobListingFeed` · `insightFeed` · `contactForm`

**`job` schema fields:** title, slug, classification (nursing / aged care / disability /
allied health / corporate), employment basis (casual / part-time / full-time / contract),
state, suburb, salary range, description (portable text), requirements, closing date,
external reference, `featured` flag, published-at.

The job board filters on classification, employment basis, state and recency — matching
HCA's filter set, which is proven and familiar to jobseekers.

**Form submissions never live in the CMS.** They go to Neon Postgres (Sydney) via Drizzle:
`enquiries`, `job_applications`, `referrals`. Health information is *sensitive information*
under the Privacy Act 1988 and must not sit in a marketing tool.

---

## 5. Build phases

| Phase | Deliverable |
|---|---|
| **0 — Brand** | Logo SVG set (4 lockups + favicon set), `styles/tokens.css`, type scale, a one-page brand guide. Contrast-validated before anything is coded. |
| **1 — Foundation** | Next.js + TypeScript + Tailwind v4 scaffold, Sanity project + embedded Studio, Neon Sydney database + Drizzle schema, Vercel deploy with preview branches |
| **2 — Design system** | `components/ui` primitives with accessible defaults, all 15 page-builder blocks, header/footer, a Storybook-style `/kitchen-sink` route for review |
| **3 — Core pages** | Homepage (with stat band), About cluster, Contact, four legal pages |
| **4 — Service pages** | Aged Care ×5 (including Culturally Responsive Care), NDIS ×3, For Providers ×4 |
| **5 — Careers** | Job board with filters, job detail pages, candidate registration with CV upload, application pipeline into Postgres, JobPosting structured data |
| **6 — Forms & routing** | Enquiry, consultation booking, referral forms — server actions, Zod validation, Turnstile, Resend routing by enquiry type, confirmation emails |
| **7 — Insights & SEO** | Blog index + posts, metadata, Open Graph images, sitemap, robots, JSON-LD (`Organization`, `LocalBusiness`, `MedicalBusiness`, `FAQPage`, `JobPosting`) |
| **8 — Launch readiness** | Accessibility audit, Lighthouse, analytics, compliance review (§6), 404/500 pages, DNS |

---

## 6. Compliance — verify before launch

You indicated Hidayah holds aged care registration, NDIS registration, delivers private
care, and supplies staff. Because the site will make public claims tied to those, each
needs confirming against the actual registration record before the page goes live:

- [ ] **Aged Care Act 2024 registration** — confirm registration category and that it
      covers every service the site advertises. Do not publish "registered provider"
      language until confirmed. Providers must also hold compliant service agreements
      under the Aged Care Rules 2025.
- [ ] **NDIS Commission registration** — confirm registration groups. NDIS advertising is
      governed by the NDIS Code of Conduct; claims must be accurate and non-misleading.
- [ ] **Feedback & Complaints page** — required; must name the Aged Care Quality and Safety
      Commission and the NDIS Commission as external escalation paths.
- [ ] **Privacy Policy** — must satisfy APP 1, cover collection of *sensitive* health
      information, name overseas disclosure (Vercel/Sanity/Resend), and state Australian
      data residency for submissions.
- [ ] **Collection notice** on every form that gathers health or personal information,
      with explicit consent for sensitive information.
- [ ] **ABN/ACN** displayed in the footer.
- [ ] **WCAG 2.2 AA** verified — a genuine legal exposure under the Disability
      Discrimination Act 1992, and a reputational one for a disability services provider.
- [ ] **Pricing claims** aligned to Support at Home caps (1 July 2026) and the
      1 October 2026 removal of personal care co-contributions.
- [ ] No testimonial published without written consent; no client photograph without a
      signed release.

I am not a lawyer, and this list is a build checklist rather than legal advice — the
registration and privacy items should be confirmed with your compliance adviser.

---

## 7. Verification

**Automated (CI on every PR):**
- `pnpm typecheck` · `pnpm lint` · `pnpm test` (Vitest)
- `pnpm test:e2e` — Playwright: navigate every top-level route, submit each form with a
  test payload, exercise job-board filters, complete a candidate registration
- `axe-core` against all 26 routes — **any violation fails the build**
- Lighthouse CI budget: Performance ≥ 90, Accessibility = 100, SEO ≥ 95 on mobile

**Manual before launch:**
- Keyboard-only pass through the entire site, including the job board and every form
- VoiceOver (macOS/iOS) and NVDA (Windows) on the homepage, a service page, and the
  registration form
- 200% browser zoom and 320px viewport — no horizontal scroll, nothing clipped
- Real-device check on an older Android phone, not just a simulator
- Send one enquiry per type; confirm routing to the correct inbox, the confirmation email,
  and the Postgres row
- Upload a CV; confirm it is stored privately and is not publicly reachable by URL
- `prefers-reduced-motion` and forced-colours (Windows High Contrast) rendering
- Verify the site renders with JavaScript disabled — forms must still submit

**Post-launch:** submit `sitemap.xml` to Google Search Console, validate JSON-LD in the
Rich Results Test, confirm `JobPosting` markup is indexed for Google Jobs, and set up
uptime monitoring.

---

## Open items for kickoff

1. **Domain** — `hidayahhealthcare.com.au` availability and eligibility (`.com.au`
   requires an ABN). Register before phase 1.
2. **Tagline** — choose from the three candidates in §1.
3. **Heading typeface** — Fraunces vs Source Serif 4, decided on the real homepage hero.
4. **Real content** — the site needs your actual stat band numbers (people supported,
   staff, years, locations), team bios, service areas, and at least three testimonials.
   These cannot be invented; placeholder stats must not ship.
5. **Phone number and inbox routing** — a 1300 number and per-stream email addresses.
6. **Photography** — stock imagery is the fastest way to look like every other provider.
   Budget a half-day shoot with real staff and consenting clients before launch.
