# Hidayah Care Australia

Website for Hidayah Care Australia Pty Ltd — a disability support provider delivering
**NDIS supports** on behalf of registered providers in Melbourne's north, under written
subcontract, and directly for self- and plan-managed participants.

**Tagline:** Guided by care.

The business and website plan — the model, pricing, growth stages, brand and
**launch gates** — is at [`docs/PLAN.md`](docs/PLAN.md).

## Progress tracker

Business milestones and build tasks are tracked in [`docs/ROADMAP.md`](docs/ROADMAP.md).
Most remaining blockers are not code.

## What this business actually is

Hidayah delivers **NDIS supports** — household tasks, personal care and community access
— *on behalf of* registered providers, under written subcontract, using its own workers
under its own supervision. It also works directly with self- and plan-managed participants,
which does not require registration.

It is **not** a registered NDIS provider (the application is with the Quality and
Safeguards Commission and has not been granted) and **not** a labour hire agency (we
deliver a service, we do not supply workers to work under someone else's direction).

> **Repositioned to NDIS only on 19 Dec 2026.** Aged care, Support at Home, CHSP and the
> associated provider model under the Aged Care Act 2024 were removed from the site
> entirely. Do not reintroduce any of it. See Phase 3c in `docs/ROADMAP.md`.

Two earlier framings were wrong and have been corrected: a consumer-facing care provider,
then a staffing agency. Old URLs 301 to current equivalents in `next.config.ts`.

**Why this matters commercially.** A registered provider engaging us is accountable for our
workers as if they were its own, must notify the Commission of the arrangement, and must
evidence oversight. The site is built to make accepting that accountability feel safe —
which is why `/services/compliance` and `/services/how-we-work-together` are the two most
important pages on it.

### Labour hire licensing — the launch blocker

Victorian labour hire licensing turns on whether workers are **supplied to a host** to work
in that host's business, or whether we **deliver a service** under our own direction. The
subcontracted delivery model looks like the latter, which may put us outside the scheme —
but classification depends on the actual contracts and is unconfirmed.

Until it is settled the site must not describe itself as supplying labour. Penalties for
advertising labour hire while unlicensed are $167,280 for a corporation.

`site.labourHireApplies` is `null` and `site.labourHireLicence` is `null`, so the footer
states the delivery model — which is accurate — and says nothing about licensing either
way. Confirm with the Labour Hire Authority on **1300 545 200**, then set
both fields.

Verify status: <https://www.labourhireauthority.vic.gov.au/check-a-provider-s-licence-status/>
Authority enquiries: 1300 545 200.

## Naming — read before changing

Three names exist and they are not interchangeable:

| Field in `lib/site.ts` | Value | Where it belongs |
|---|---|---|
| `name` | Hidayah Care Australia | Brand, page titles, prose |
| `legalEntity` | Hidayah Care Australia Pty Ltd | Beside the ABN, in the footer |
| `registeredBusinessName` | Hidayah Care Australia Pty Ltd | Formal identification — service agreements, regulator-facing pages. Confirmed Dec 2026 as the same as `legalEntity` |

**ABN 68 701 505 857** — verified against the ABR: checksum valid, active from
18 Aug 2026, GST registered, VIC 3064.

The site originally said "Hidayah Health Care Australia". That name is **not registered**
to this ABN, so pairing it with the ABN in the footer would have been misleading. It was
renamed to match the ABR record. Do not reintroduce "Health" without first registering
that business name with ASIC.

Service is **domestic assistance only**, and the service area is **Melbourne's north**
(based in Roxburgh Park). Earlier drafts claimed national, then Victoria-wide, coverage and
advertised personal care and nursing; those pages are parked in `draftServicePages` and
`draftSectorPages` until the business expands. The director is Thien Basiroh.

There is **no phone number** on the site. `admin@thehca.com.au` is the only published
contact channel.

## Running locally

```bash
npm install
cp .env.example .env.local   # then fill in DATABASE_URL
npm run dev                  # http://localhost:3000
npm run build
```

### Checks

```bash
npm run typecheck
npm run lint
npm run a11y                 # axe-core, WCAG 2.2 AA, real browser
```

`npm run a11y` builds nothing — run `npm run build` first. It starts a production
server on port 3210 (or reuses one already there), drives headless Chromium over one
route per template at 1280×900, and exits non-zero on any violation, so it can gate a
deploy. Pass `--url` to audit somewhere else, including the deployed site:

```bash
npm run a11y -- --url https://hidayah-jade.vercel.app
```

Two things worth knowing before trusting a green run. It uses a real browser rather
than jsdom **because colour-contrast is the rule that matters most here**, and jsdom
cannot compute it — it reports "incomplete" and the audit quietly proves nothing. And
the viewport is 1280 deliberately: below roughly that width the footer collapses in a
way that produces a known false positive on this site, so a narrow run is not evidence
of a regression. Mobile layout is checked by hand.

axe catches roughly a third of WCAG issues. A clean run means no *automatically
detectable* violations — it is not a substitute for keyboard and screen-reader testing.

## Stack

| Layer | Choice | Status |
|---|---|---|
| Framework | Next.js 16 (App Router, RSC) + TypeScript | ✅ |
| Styling | Tailwind CSS v4, tokens in `styles/tokens.css` | ✅ |
| Content | Typed files in `content/`, read through `lib/content/source.ts` | ✅ |
| Database | Neon Postgres, `ap-southeast-2` (Sydney), project `icy-lab-04712231` | ✅ |
| Forms | Server Actions + Zod + honeypot | ✅ |
| CMS | Sanity — schemas, Studio, seed script all built | 🟡 needs a project ID |
| Email | Resend — templates, routing, confirmations | 🟡 needs an API key |
| Security headers | HSTS, nosniff, frame-deny, permissions policy | ✅ |
| Studio | Embedded at `/studio` | ✅ 404s until a project ID is set |
| Hosting | Vercel | ⬜ not yet deployed |

## Architecture

### Content is data, not JSX

Pages are `PageDoc` objects composed of typed blocks, rendered by
`components/blocks/BlockRenderer.tsx`. This is why 26 pages cost roughly what 3 pages
cost, and it is the same model Healthcare Australia uses to run 228 pages cheaply.

The block union in `lib/content/types.ts` is exhaustive — adding a block type without
handling it in the renderer is a TypeScript error, not a silent blank section.

`SectionTone` is split into `LightSectionTone` (blocks that render dark ink text) and the
full set. A block that renders ink text cannot be placed on a dark ground; the type
forbids it rather than leaving it to review.

### Sanity

Everything is built: schemas, an embedded Studio at `/studio`, GROQ queries, a seed
script, and a publish webhook. The only missing piece is a Sanity project, which needs a
browser login.

**Finishing the setup — three commands:**

```bash
npx sanity login
npx sanity init --project-plan free   # creates the project, prints a project ID
# put the project ID in .env.local as NEXT_PUBLIC_SANITY_PROJECT_ID,
# then create an Editor token at sanity.io/manage -> API -> Tokens
# and put it in SANITY_API_TOKEN
npm run sanity:seed
```

`npm run sanity:seed:dry` prints what would be written without writing it. The seed is
idempotent — every document has a deterministic id and is written with `createOrReplace`
inside a single transaction, so re-running produces the same dataset rather than
duplicates.

**The switchover is an environment variable.** While `NEXT_PUBLIC_SANITY_PROJECT_ID` is
unset, the site reads content from `content/` and `/studio` returns 404. Set it, and the
same pages read from Sanity. No code changes.

**Sanity failing never takes the site down.** Every fetch goes through
`sanity/lib/fetch.ts`, which returns null on any error, and every caller falls back to
the file content. This is verified: with an unreachable project configured, all routes
still return 200 with full content and the fallback is logged per query. An out-of-date
phone number is survivable; a blank complaints page is not.

**Publishing updates the live site.** Point a Sanity webhook at `/api/revalidate` with
`SANITY_REVALIDATE_SECRET` as the shared secret — setup details are in the route file.
The signature is verified, so the endpoint cannot be used to force cache churn.

### Content is the seed, not dead weight

The typed files in `content/` remain useful after migration: they are the seed data and
the fallback. Keep them roughly in step with Sanity, or re-seed from them after a major
content restructure.

## Design tokens

`styles/tokens.css` is the single source of truth. Because the palette and type scale are
declared in Tailwind v4's `@theme` block, Tailwind generates the utilities directly —
use `bg-jade-700`, `text-2xl`, `rounded-card`, **not** `bg-[var(--color-jade-700)]`.
Arbitrary `text-[var(--…)]` values are ambiguous between font-size and colour and will
silently resolve to the wrong property.

### Colour rules that are not negotiable

Every text pairing is contrast-verified against `sand-50`. Four colours are
**decorative only**:

| Token | Ratio | Rule |
|---|---|---|
| `gold-400` | 2.10 | **Never text.** Fill only — as a button fill it carries `ink-900` at 7.37 (AAA) |
| `gold-600` | 3.04 | Non-text, or large text ≥24px |
| `clay-500` | 3.75 | Non-text, or large text |
| `jade-500` | 4.23 | Non-text: hover, borders, illustration |

For accent **text**, use `gold-700` (6.63 AA) or `gold-800` (7.38 AAA).

### Typography

Fraunces for headings, Public Sans (the Australian Government Design System face) for
everything else. Base size is **18px**, set as `font-size: 112.5%` on `:root` so a reader
who has already enlarged their browser text still gets their own scaling on top. 14px is
the floor anywhere on the site, including legal text.

## Accessibility

WCAG 2.2 AA is a build requirement, not an audit item — there is real exposure under the
Disability Discrimination Act 1992, and more so for a disability services provider.

Nine representative routes currently pass axe-core with **0 violations**, covering the
homepage, content pages, the job board, job detail, all three forms, and the legal pages.

Still to do manually: screen reader passes (VoiceOver, NVDA), 200% zoom, and an older
Android device.

### Running axe — read this first

**Run accessibility checks at a realistic viewport (1280px or wider).** At very narrow
widths the footer's four columns stack into a single ~2700px column, and axe-core's
background-colour detection gives up on elements that tall. It then falls back to the
`body` background and reports the whole footer as failing contrast at 1.13:1.

That is a false positive. The footer computes to `rgb(10, 59, 52)` (jade-900) with
jade-100 text — a real ratio of **10.26 (AAA)**. The same pages report 0 violations at
1280×900. If you see a wall of footer contrast failures, check the viewport before
changing any colours.

## Email

Notification and confirmation email is built: per-stream routing, HTML templates, and
reply-to set to the sender so staff can just hit reply.

**Email is best-effort and never blocks a submission.** The row is written to Postgres
first. If sending then fails — no API key, unverified domain, Resend outage — the person
still sees success, the submission is still safe, and `notified_at` stays NULL.

**Find submissions nobody was emailed about:**

```sql
SELECT 'enquiries' AS source, id::text, created_at FROM enquiries WHERE notified_at IS NULL
UNION ALL SELECT 'job_applications', id::text, created_at FROM job_applications WHERE notified_at IS NULL
UNION ALL SELECT 'referrals', id::text, created_at FROM referrals WHERE notified_at IS NULL
ORDER BY created_at DESC;
```

Run this until `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` are set, because until then
**every** submission lands in the database with nobody notified.

### Setting Resend up

```bash
# 1. Sign up at resend.com and create an API key with sending access
# 2. Put it in .env.local:
#      RESEND_API_KEY=re_...
#      RESEND_FROM="Hidayah Care Australia <onboarding@resend.dev>"
#      ENQUIRY_TO_EMAIL=you@example.com
# 3. Verify it works — sends one of each template so you can see them:
npm run email:test -- you@example.com
```

`.env.local` is currently set to the sandbox sender. `onboarding@resend.dev` works
immediately but **only delivers to the email address on your own Resend account** — so
while it is in use, `ENQUIRY_TO_EMAIL` must be that same address or nothing arrives.

`RESEND_FROM` has no default. If it is unset, sending is refused and logged, rather than
silently failing against an unverified domain. `thehca.com.au` is registered and its DNS
is at GoDaddy: add it under Resend → Domains, add the records Resend gives you in GoDaddy's
DNS panel (they sit on `resend._domainkey` and a `send.` subdomain, and do not touch the
Microsoft 365 mail records), then switch `RESEND_FROM` to `noreply@thehca.com.au` and
re-run the test.

`npm run email:test` also reports routing gaps — a working API key with no
`ENQUIRY_TO_EMAIL` still means real submissions reach nobody.

**Routing.** Everything falls back to `ENQUIRY_TO_EMAIL`. Per-stream inboxes
(`INBOX_AGED_CARE`, `INBOX_NDIS`, `INBOX_STAFFING`, `INBOX_CAREERS`, `INBOX_REFERRALS`,
`INBOX_COMPLAINTS`, `INBOX_ACCESSIBILITY`) override it. Route complaints to someone
accountable rather than a shared inbox — they carry regulatory timeframes, and the
notification email says so.

**Confirmations never echo the person's message back.** Enquiries can contain health
information and email addresses are often shared within a household.

## Security headers

Set in `next.config.ts` for every route: HSTS (2 years, preload), `nosniff`,
`X-Frame-Options: DENY`, `strict-origin-when-cross-origin`, a deny-all permissions
policy, and `X-Robots-Tag: noindex` on `/studio`. `X-Powered-By` is off.

**No Content-Security-Policy yet.** Next injects inline scripts and the Studio loads from
several Sanity origins, so a real CSP needs nonce middleware and per-route allowances.
Worth doing before launch — but a silently broken CSP is worse than none, so it is left
as a deliberate follow-up rather than a half-configured header.

## Database

Neon Postgres in Sydney. Three tables: `enquiries`, `job_applications`, `referrals`.

Form submissions contain health information — *sensitive information* under the Privacy
Act 1988 — so they are stored in Australia rather than in a marketing tool or an overseas
form service. Every form captures explicit consent (APP 3.3) at the point of collection.

Referrals deliberately collect **initials and postcode only** for the person being
referred, not a full identity, until that person has consented and become a client.

## Before launch — placeholders that must be replaced

Search for `TODO`:

- `lib/site.ts` — email, **ABN** (required in the footer)
- `content/pages/home.ts` — the stat band renders `—`. Real figures only.
- `content/pages/about.ts` — founding story, real locations (the team page names roles
  deliberately, not people)
- `content/pages/legal.ts` — privacy policy and terms need a lawyer, not a template
- `content/jobs.ts` — empty; add a real vacancy or leave it
- `content/posts.ts` — drafts, need editorial review

**Registration claims.** Do not publish "registered provider" language until the
registration category has been confirmed against the register for every service the site
advertises. Advertising a service you are not registered to deliver is a compliance
breach, not a marketing error.

## Brand assets

`brand/` holds `badge-master.png`, the business's own badge, and `regenerate.py`,
which cuts the three served assets in `public/brand/` from it: `logo.png` (the full
badge, masked to its circle), `icon.png` (the emblem alone) and `apple-icon.png`.

The master has the **"Aged Care & Disability Support" line removed** (19 Dec 2026).
The organisation is NDIS only and the line contradicted every other surface on the
site. The wordmark, emblem, ring and motto are untouched. If amended artwork arrives
from the business, replace `badge-master.png` and run `python3 -I brand/regenerate.py`
— do not scale one served asset from another, because the emblem is a different crop
rather than a smaller badge.

The generated geometric "Guiding Star" mark that preceded this (`mark.svg`,
`lockup-*.svg` and friends) was a placeholder nobody had signed off, and is deleted.

The lockups use live `<text>` with Fraunces and Public Sans. **Convert to outlines before
sending to any printer or signwriter** — they will not have the fonts.

## Repository and deployment

- **GitHub:** `NMTOKA/hidayah` (private)
- **Vercel:** `chalk-den/hidayah`, connected to that repo, production branch `main`
- **Region:** `syd1`, pinned in `vercel.json`

**Every push to `main` deploys to production automatically.** There is no manual step.

### The protection setting is load-bearing

SSO protection is set to `all_except_custom_domains`. Every `*.vercel.app` URL — preview
*and* production — sits behind Vercel login, which is why pushing does not publish
anything.

**Attaching a custom domain removes that protection and makes the site publicly live.**
For a labour hire business advertising without a licence, that is a $167,280 exposure.
The safe order is: licence granted → `site.labourHireLicence` set → domain attached.
Not the reverse.

To harden it so custom domains are covered too, set protection to `standard` in
Vercel → Settings → Deployment Protection, and lift it deliberately at launch.

## Deploying to Vercel

Environment variables to set in the Vercel project:

| Variable | Needed for |
|---|---|
| `DATABASE_URL` | Forms. Must be the Sydney Neon project. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Switches content to Sanity. Omit to stay on files. |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `SANITY_API_TOKEN` | Seed script only — not needed at runtime for published content. |
| `SANITY_REVALIDATE_SECRET` | The publish webhook. |
| `RESEND_API_KEY`, `RESEND_FROM` | Email. Domain must be verified in Resend. |
| `ENQUIRY_TO_EMAIL` | Catch-all inbox. Everything falls back to it. |
| `INBOX_*` | Optional per-stream routing. |

The region is pinned to **Sydney (`syd1`)** in `vercel.json`, so server actions run next
to the database. `vercel.json` also sets `framework: nextjs` explicitly — without it the
project preset looked for a `dist` directory and the deploy failed.

**Current deployment:** preview only, at `chalk-den/hidayah`, protected by Vercel SSO.

It is deliberately **not** in production. The site collects health information through its
forms while `legal/privacy` is still a TODO stub, which is a Privacy Act problem (APP 1),
and the ABN and registration claims are unconfirmed. Promote with `vercel deploy --prod`
once the items in the compliance checklist are cleared.

## Known advisories

`npm audit` reports issues in `@sanity/cli`'s build-time dependency chain (js-yaml,
smol-toml, uuid). These are CLI tooling, not shipped to the browser and not on any
production request path. `npm audit fix` would downgrade Sanity, so they are left as-is
and reviewed at each Sanity upgrade.
