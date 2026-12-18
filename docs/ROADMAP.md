# Hidayah — progress tracker

> **What this business is.** Hidayah Care Australia Pty Ltd is a **disability support
> provider** delivering NDIS supports *on behalf of* registered providers, under written
> subcontract, using its own workers under its own supervision — and directly for self- and
> plan-managed participants. We are not a registered NDIS provider (the application is with
> the Commission), we do not hold the participant relationship where we subcontract, and we
> are not a labour hire agency.
>
> **Repositioned to NDIS only on 19 Dec 2026.** Aged care — Support at Home, CHSP,
> residential, and the associated provider model under the Aged Care Act 2024 — was removed
> from the site and these documents entirely. See
> [Phase 3c](#phase-3c--ndis-only-repositioning--complete-19-dec-2026).

| | |
|---|---|
| **Legal entity** | Hidayah Care Australia Pty Ltd |
| **ABN** | 68 701 505 857 — active 18 Aug 2026, GST registered |
| **Registered name** | Hidayah Care Australia Pty Ltd — confirmed Dec 2026 |
| **Director** | Thien Basiroh |
| **Operations Manager** | Nazir Mtoka |
| **Service** | Household tasks, personal care and community access, for NDIS participants |
| **Location / service area** | Roxburgh Park, VIC 3064 · Hume City Council area, Melbourne's north |
| **Website** | Built, 42 pages, deployed to Vercel production — **publicly reachable**, see below |
| **Repo** | `NMTOKA/hidayah` (private) → auto-deploys `main` to Vercel production |

> **Tick it off here:** [Hidayah Launch Tracker](https://claude.ai/artifact/8ZVDJKFvwZc3NnatzTZVni)
> — the same items as this file, as a page whose ticks persist and are shared with
> whoever you give access. Deliberately *not* deployed to Vercel: production cannot be
> password-protected on this plan, and this file names every gap in the business.
> Regenerate it after editing this file with
> `node docs/tools/build-roadmap-page.mjs`, then republish to the same URL.

**Current phase:** pre-launch. The site is complete enough to launch; the business is not.
As at 29 Sep 2026 there are **no workers engaged, no insurance bound and no provider
partnerships**, so Hidayah cannot yet deliver an hour of care. Since then the registration and governance work has started with Provider+ (see [Phase 2c](#phase-2c--provider-registration-and-governance-added-19-dec-2026)), but none of the five audit documents exist yet. The economics, the standard
commercial terms and the path to a first shift are in `docs/BUSINESS-MODEL.md`; provider
due-diligence answers are in `docs/PARTNER-FAQ.md`.

> ⚠️ **The production deployment is public, deliberately.** As at 19 Dec 2026
> `https://hidayah-jade.vercel.app` returns 200 to anyone with the URL. Vercel
> Authentication was switched on at some point and was switched **off again on
> 19 Dec 2026 at the director's instruction**, so the site could be shared without a
> token. This overrides the launch gate below — it was a deliberate call, not an
> oversight.
>
> What still holds the line: every response carries `X-Robots-Tag: noindex, nofollow`
> and `robots.txt` disallows everything, so the site cannot be indexed and nobody
> finds it by searching. Only people given the URL can read it.
>
> **Treat the site as published when you change it.** To make it findable at launch,
> set `SITE_LIVE=true` in the Vercel environment — that is the switch, and it belongs
> at the very end of [Phase 6](#phase-6--launch-gate). To put protection back, set
> `ssoProtection` to `deploymentType: "all"` on the project.

> ⚠️ **There is no delivery workforce yet.** The first support worker starts
> **8 January 2027**. Until then nothing on the site may claim workers, training,
> screening or language coverage in the present tense — the copy says "will" and
> `/about/quality-and-safety` states the start date outright. The named community
> languages (Arabic, Turkish, Urdu, Somali, Bengali) were removed from the home and
> services pages on 19 Dec 2026 for the same reason. **Publish a language list only
> when there is a roster to evidence it**, and move the tense back only as staff are
> actually engaged and trained.

> **Complaints SLA:** acknowledge within **1 business day**, respond within **21 days**,
> matching the Risk Register. The site previously said 2 days and 30 days. The general
> enquiry and referral target is a separate commitment and remains **2 business days**.

> **Contact details** are single-sourced from `lib/site.ts`: `admin@thehca.com.au` and
> `0426 940 929`, both confirmed against the business's records 19 Dec 2026. The home
> page had a different number hard-coded; it now reads from `site.phone`.

**The one thing blocking launch:** no confirmed regulatory classification. Until the
Labour Hire Authority confirms whether labour hire licensing applies to subcontracted
delivery, the site must not be made *findable* — `SITE_LIVE` stays false and the domain
stays off Vercel. The site being readable by URL was accepted on 19 Dec 2026 as a
separate, smaller risk. See [Phase 1](#phase-1--regulatory-clarity).

---

## Legend

`[ ]` not started · `[~]` in progress · `[x]` done · 🔴 blocks launch · 💰 costs money

---

## Phase 1 — Regulatory clarity

**Nothing else matters until this is settled.** Advertising labour hire services in
Victoria without a licence is an offence carrying **$167,280** for a corporation. Whether
that applies to us is genuinely open: licensing turns on whether we *supply workers* who
work under a host's direction, or *deliver a service* under our own. Subcontracted
delivery under our own supervision looks like the latter.

- [ ] 🔴 **Call the Labour Hire Authority — 1300 545 200.** Describe the model
      specifically: we deliver NDIS supports under subcontract to registered providers,
      using our own workers under our own supervision. Ask directly whether a licence is
      required.
  - Record the answer, the date, and the name of who you spoke to
- [ ] 🔴 If a licence **is** required: apply. Set `site.labourHireLicence` once granted
- [ ] If a licence is **not** required: set `site.labourHireApplies = false` and remove the
      licence line from the footer
- [ ] 🔴 💰 **Professional indemnity and public liability insurance**, plus WorkSafe Victoria
      workers compensation registration before anyone is employed. **Nothing can be delivered
      until this is bound** — a first provider approach arrived 29 Sep 2026 and could not be
      answered with a capacity offer because of it. Fastest item on the critical path: a
      broker can usually bind in 2–5 business days. See `docs/BUSINESS-MODEL.md`,
      "From zero to the first shift"
- [ ] 💰 Legal review of a **subcontract template** for registered provider agreements —
      scope, worker screening, Code of Conduct, incident reporting, indemnities

**Useful:** [LHA licence check](https://www.labourhireauthority.vic.gov.au/check-a-provider-s-licence-status/) ·
[NDIS Commission provider register](https://www.ndiscommission.gov.au/)

---

## Phase 2 — Contact details

Small, cheap, and blocks a surprising amount. The phone number alone surfaces in ~20 places
on the site, all from `lib/site.ts`.

- [x] **Phone number** — **removed from the site (16 Sep 2026)**, at the business's request.
      Email is now the only published contact channel, so every "call us" became "email
      us" — including the form fallback message and the complaints page
- [~] 🔴 **Email address** — `admin@thehca.com.au` (16 Sep 2026), replacing
      `nazirm@thehca.com.au`. The domain's mail is on Microsoft 365 (MX and SPF verified
      11 Sep 2026), but **confirm the `enquire@` mailbox or alias actually exists and
      someone reads it** — send a test message from an outside address. It is now the only
      way to reach the business from the site, complaints included
- [x] 🔴 **Domain** — `thehca.com.au`, registered with GoDaddy (5 Sep 2026). `site.url` now
      points at it, so canonicals, Open Graph URLs and the sitemap do too
- [ ] The domain currently serves a **separate GoDaddy site ("The HCA")**, not this one.
      Decide what happens to it — attaching the domain to Vercel replaces it
- [ ] **Resend domain verification** — now unblocked. Add `thehca.com.au` in Resend, add its
      records in GoDaddy DNS, then set `RESEND_FROM=noreply@thehca.com.au` in Vercel
- [x] Update `lib/site.ts`: `email`, `emailHref`, `url` (`phone` removed)

> ⚠️ **Do not attach the domain until [Phase 6](#phase-6--launch-gate) is clear.** Attaching
> it, and setting `SITE_LIVE=true`, is what makes the site findable. Note the site is
> already *reachable* — see the warning at the top of this file.

---

## Phase 3 — Site repositioning ✅ complete

Corrected the site from "staffing agency" to subcontracted delivery. See
`docs/PLAN.md` for the current business model.

- [x] Restructure from consumer care provider to B2B
- [x] `/staffing/*` → `/services/*`, with redirects
- [x] New page: **How we work together** — the subcontract relationship, worker screening,
      Code of Conduct, incident reporting, and the oversight evidence we provide
- [x] Rewrite `/services/compliance` around the real anxiety: a registered provider is
      accountable for our workers as if they were its own
- [x] Terminology sweep — "supply staff" → "deliver services", "Request staff" →
      "Discuss a partnership"
- [x] Reframe `/sectors/*` as partners rather than markets
- [x] Fix the stale TODO in `content/pages/about.ts` about obtaining provider registration —
      wrong for this model
- [x] Footer: delivery model statement, licence line conditional

---

## Phase 3b — Domestic assistance focus ✅ complete (16 Sep 2026)

The business is launching with **domestic assistance only**, shaped by the partnership
email Thien sends to registered providers. The site had been advertising personal care,
nursing (with Registered and Enrolled Nurses and AHPRA monitoring that do not exist yet),
residential aged care and disability delivery.

- [x] New page `/services/domestic-assistance`; homepage, `/services`, careers and
      metadata rewritten around it
- [x] Personal care and nursing parked in `draftServicePages` (`content/pages/services.ts`),
      with restore instructions; their URLs 307 rather than 404
- [x] Residential aged care, disability and the `/sectors` overview parked in
      `draftSectorPages` (superseded by Phase 3c — the aged care pages are now deleted)
- [x] Culturally responsive care rewritten for work inside someone's home — halal
      kitchens, shoes at the door, prayer spaces, visit timing — rather than personal care
- [x] Service area narrowed from Victoria-wide to Melbourne's north. Geelong, Ballarat and
      Bendigo removed
- [x] NDIS standards and NDIS Commission contact removed from `/about/quality-and-safety`
- [x] Residential and disability options hidden from the contact form (the enum values
      stay, for the database and older submissions)
- [ ] Confirm the exact suburbs or council areas we cover, and put them on `/about/locations`
- [x] Corrected the price caps claim (16 Sep 2026) — superseded by Phase 3c, which removed
      the Support at Home material entirely
- [ ] Confirm the household tasks scope list against each partner's service definitions and
      the participant's plan before it goes into an agreement
- [ ] **Before restoring nursing:** a named clinical governance lead on `/about/team`

---

## Phase 3c — NDIS-only repositioning ✅ complete (19 Dec 2026)

The fourth and, with luck, final repositioning: consumer care provider → staffing agency →
aged care and NDIS associated provider → **NDIS only**. Every reference to aged care,
Support at Home, CHSP, the Aged Care Act 2024, the Aged Care Quality and Safety Commission
and the associated provider model was removed from the site and from these documents.

- [x] Site identity changed from "associated provider under the Aged Care Act 2024" to a
      disability support provider delivering NDIS supports under subcontract
- [x] `/sectors/home-care-providers` (Support at Home and CHSP) **rewritten** as
      `/sectors/support-coordinators` — a genuinely different audience, since a coordinator
      refers rather than subcontracts and the participant engages us directly
- [x] `/sectors/residential-aged-care` **deleted**. It had been parked in
      `draftSectorPages` and has no NDIS equivalent we could honestly deliver
- [x] Two insights rewritten: `support-at-home-delivery-capacity` → `ndis-delivery-capacity`,
      `overseeing-an-associated-provider` → `overseeing-a-subcontracted-provider`. The
      `"Aged care"` post category was dropped from the union
- [x] The six fabricated draft vacancies **deleted** — four were aged care roles, two named
      regions (Geelong, Ballarat) we do not serve
- [x] Complaints escalation switched from the ACQSC (1800 951 822) to the NDIS Commission
      (1800 035 544) everywhere: `/legal/feedback-and-complaints`, the email templates and
      the form success messages. OPAN replaced with the Disability Advocacy Finder
- [x] "Standard 1" and the strengthened Aged Care Quality Standards replaced with the NDIS
      Practice Standards and the NDIS Code of Conduct
- [x] `registeredBusinessName` corrected to **Hidayah Care Australia Pty Ltd**
- [x] `associatedProviderStatement` renamed `deliveryModelStatement`
- [x] `INBOX_AGED_CARE` retired from `lib/email/client.ts` and `.env.example`
- [x] All old URLs redirect permanently; typecheck, lint and build pass

> **One deliberate exception.** The `aged_care` value stays in the `enquiry_kind` Postgres
> enum and in `ENQUIRY_KINDS`. Dropping an enum value needs a migration, it is already
> hidden from the contact form, and its label never renders. Do not re-enable it.

**Still to do, and it is not a website task:**

- [x] The **logo** read "Aged Care & Disability Support" while every other surface said
      NDIS only. The line was painted out of the artwork on 19 Dec 2026 — see Phase 4

---

## Phase 4 — Real content

Everything here is currently a placeholder. **Do not invent any of it** — this audience
checks, and a registered provider doing due diligence will notice.

- [x] **Logo** — resolved 19 Dec 2026. The supplied badge carried "Aged Care & Disability
      Support" under the wordmark while the site, the metadata and every document said NDIS
      only, and a provider doing due diligence would have seen it before reading a word.
      The two lines were painted out of the artwork and the cream ground cloned back over
      them; the wordmark, emblem, ring and motto are the business's own and untouched. The
      master and the regeneration script live in `brand/`.
      **Worth confirming with a designer before anything is printed** — this is a raster
      retouch of a JPEG, which is fine at screen sizes but is not a vector original. If the
      business has the source file, regenerating from that would be better.
      The palette has since been rebuilt around the mark's navy, green and gold
- [x] **Stat band** — replaced with process commitments rather than figures. A company
      registered in Aug 2026 has no headcount worth publishing, and a thin number a
      partner can check is worse than none. Revisit only when a figure genuinely helps
- [~] **Team page** — **published (16 Sep 2026)** naming Thien Basiroh, Director, with her
      agreement. It says plainly that we deliver no clinical services, so there is no
      clinical governance lead to name yet. Still to add: Thien's background and
      qualifications, and a real photograph or none
- [ ] **Founding story** (`about/our-story`) — specific and personal. A generic version is
      worse than none
- [ ] **Languages actually spoken** across the current workforce
      (`content/pages/services.ts`)
- [ ] **Service areas** — the real regions we can cover, not aspirational ones
- [~] **Vacancies** — **unpublished (11 Sep 2026).** The six examples had invented
      reference numbers, pay ranges and dates, emitted `JobPosting` structured data, and the
      board was publicly reachable — so a real worker could apply for a role that does not
      exist. `jobs` is now empty and the board shows an honest empty state; the examples live
      in `draftJobs` with restore instructions, and their slugs 307 to `/careers/jobs`.
      To publish a real role, replace **every** field, especially `salary` and `reference`
- [x] **Insights** — rewritten for the registered-provider reader (9 Sep 2026). Three of the
      four were addressed to families choosing care and one described Hidayah as an
      "agency"; slugs changed, with redirects. The careers piece stays aimed at workers
- [ ] **Torres Strait Islander flag** — the footer Acknowledgement of Country (added 18 Sep 2026)
      shows the Aboriginal flag only. Its copyright is held by the Commonwealth and it may be
      used on websites without permission. The Torres Strait Islander flag's copyright is held
      by the Torres Strait Island Regional Council, which requires permission to reproduce it
      (info@tsirc.qld.gov.au, credit to designer Bernard Namok). Once granted, add official
      artwork beside `components/site/AboriginalFlag.tsx`
- [ ] Photography — budget a half-day with real staff. Stock imagery is the fastest way to
      look like every other provider

---

## Phase 5 — Legal and infrastructure

- [ ] 🔴 💰 **Privacy policy** — a lawyer, not a template. The forms collect health
      information, which is *sensitive information* under the Privacy Act 1988 and needs
      explicit consent (already implemented) plus a compliant APP 1 policy
- [ ] 🔴 💰 **Terms of use**
- [x] Feedback & complaints page — written, names both regulators
- [x] Accessibility statement — corrected 11 Sep 2026. It claimed accessibility checks ran
      automatically on every deploy; no CI existed. It now describes what actually runs
- [x] CI — `.github/workflows/ci.yml` runs typecheck, lint and build on every push and PR to
      `main`. The accessibility statement depends on this; weaken one, correct the other
- [ ] 🔴 **Resend** — API key + `ENQUIRY_TO_EMAIL`. Production has **neither** (confirmed
      11 Sep 2026), so every submission — complaints included — saves to the database with
      **nobody notified**. Check with:
      `SELECT * FROM enquiries WHERE notified_at IS NULL ORDER BY created_at;`
  - Interim, **not** a design decision: the form success message now follows what
    actually happened (`outcome()` in `app/actions/submit.ts`) — it gives the phone number
    instead of promising a reply when no email went out. This corrects itself once Resend
    is set. The complaints page lists phone and direct email before the form for the same
    reason; the form becomes an equal option once Resend is set
- [ ] Route complaints to an accountable person via `INBOX_COMPLAINTS`, not a shared inbox
- [ ] **Sanity** — `npx sanity login && npx sanity init`, then `npm run sanity:seed`.
      Optional; the site runs on file content until then
- [x] Vercel protection — **not available on this plan for production.** Mitigated instead
      with a `SITE_LIVE` flag gating `robots.txt` and `X-Robots-Tag` (9 Sep 2026). Upgrading
      the plan is the only way to actually gate access

---

## Phase 2b — NDIS (added 7 Oct 2026)

Two audiences: registered NDIS providers who subcontract
to us, and self- or plan-managed participants who come to us directly (`/ndis/for-participants`).

- [x] Site restructured for both streams — services, partners hub, disability providers page,
      participant page, homepage, nav, footer, contact form, governance page
- [x] Live services: domestic assistance / household tasks, personal care, community access
- [~] 🔴 **NDIS registration** — application lodged with the Quality and Safeguards
      Commission, not granted. `site.ndisRegistration` is `"applied"`. Set it to
      `"registered"` with the number once granted, and update `/about/quality-and-safety`
- [ ] 🔴 **No supported independent living until registration is granted.** Since
      1 July 2026 SIL requires registration regardless of plan management (registration
      group 0138), and the transition pathway covers only providers delivering SIL before
      that date — our ABN starts 18 Aug 2026, so it cannot apply. The page is written and
      parked in `draftServicePages`; `/services/supported-independent-living` redirects
- [ ] Confirm **motor insurance covers carrying clients** before any community access
      transport. A standard policy generally does not
- [ ] NDIS Worker Screening Checks and Worker Orientation Module for every worker
- [ ] Confirm pricing against the **NDIS Pricing Arrangements and Price Limits** — the
      participant page states we charge within them
- [ ] A named **clinical governance lead** before personal care volume grows

---

## Phase 2c — Provider+ registration and governance (added 19 Dec 2026)

Registration is being pursued through **Provider+**. Meetings held 22 Oct, 11 Nov and
2 Dec 2026. The detail — document contents, register list, delegates, screening timeline —
is in **`docs/GOVERNANCE.md`**; this is the tracker.

**Registration groups in the application:** therapeutic supports, group-based activity
in the community. (Early childhood intervention was listed here and on
`/about/quality-and-safety` until 19 Dec 2026; it is not among the business's eleven
groups and was removed from both.) Each has a nominated delegate holding
professional body membership. `/about/quality-and-safety` names them as applied-for and
explicitly not delivered. **They do not become services until registration is granted and
the people to deliver them are engaged** — the site has already been corrected twice for
claiming capability ahead of fact.

- [x] Roles set in writing: Director Thien Basiroh, Operations Manager Nazir Mtoka
- [x] Site updated with what is publishable — team page, governance page, service area
- [ ] Org chart and a written position description per role
- [ ] 🔴 **Business plan** — the heaviest audit item. Numbers pull from
      `docs/BUSINESS-MODEL.md`, not restated. Needs SWOT, forecasting, marketing,
      delegation of responsibility, and the capacity answers (40-hour week, transport
      share, weeks operational, pricing arrangement)
- [ ] Business continuity plan — what is the plan, what do you take, where do you go
- [ ] Emergency preparedness checklist, against the **Hume** municipal emergency
      management plan 2025–2027, not a generic template
- [ ] Communication plan — monitored mobile, who calls participants, what they say,
      participant contact list with our number as the last resort
- [ ] Internal audit register, plus the eight registers in `docs/GOVERNANCE.md` §4
- [ ] Blank templates ready to show at audit: complaints form, participant file,
      incident register
- [ ] Conflict of interest declaration (outstanding from 2 Dec)
- [ ] Self-assessment (outstanding from 2 Dec)
- [ ] 💰 Worker screening check + Working With Children Check — **screening sets the
      first-shift date**, up to four weeks for NDIS Worker Screening
- [ ] Register the worker screening employer number
- [ ] 💰 SCHADS employment contracts via an HR consultancy, not drafted in-house
- [ ] Confirm the signed-off vision, mission and values match the four value statements
      already live on `/about/our-story`

---

## Phase 6 — Launch gate

**Every line must be true before the domain is attached.** Attaching it publishes the site.

- [ ] Labour hire classification confirmed, and licensed if required
- [ ] Insurances in place
- [ ] Subcontract template reviewed
- [ ] Privacy policy and terms published, lawyer-reviewed
- [ ] ABN in the footer *(already done)*
- [ ] `admin@thehca.com.au` live and monitored — it is the only contact channel
- [ ] Resend sending, and a test enquiry confirmed received by a human
- [ ] No placeholder statistics anywhere
- [ ] **No fabricated content published** — no example vacancies, invented pay, invented
      people or unverified languages. `jobs` in `content/jobs.ts` holds only real openings
- [ ] `grep -rn 'TODO' content/` shows hits only inside comments — **never inside a
      `paragraphs` array.** Six of them rendered as visible body copy until 9 Sep 2026,
      because `RichText` prints whatever is in that array
- [x] Team page names a real person — Thien Basiroh
- [ ] No claim of registration or licensing we do not hold
- [ ] Accessibility pass: keyboard, VoiceOver/NVDA, 200% zoom, older Android device
- [ ] Languages named on the homepage and `/services/culturally-responsive-care` confirmed
      against the actual workforce, or cut
- [ ] No service advertised that we do not deliver. As of 7 Oct 2026 that means domestic
      assistance / household tasks, personal care and community access — and **not**
      supported independent living, nursing, residential delivery, SDA, behaviour support
      or anything involving restrictive practices
- [ ] Then, and only then: attach the domain in Vercel and set `SITE_LIVE=true`

---

## Done

- [x] Brand — the Guiding Star mark (interlaced squares, *khatam* construction), jade/gold/sand
      palette with every text pairing contrast-verified, Fraunces + Public Sans at an 18px base
- [x] ABN verified against the ABR — checksum valid, entity confirmed
- [x] Renamed to match the ABR record. "Hidayah Health Care Australia" was registered to
      nobody; pairing it with the ABN would have been misleading
- [x] Next.js 16 + Tailwind v4, block-driven content model, 38 pages
- [x] Neon Postgres in `ap-southeast-2` (Sydney) — health information stays onshore
- [x] Three forms with Zod validation, explicit consent, honeypot, and `notified_at` audit
- [x] Email layer — templates, per-stream routing, complaint escalation with regulator
      numbers. Needs only an API key
- [x] Sanity integration — schemas, Studio, seed script, and file-content fallback so a CMS
      outage cannot take the site down
- [x] Security headers; SSO-protected deployment
- [x] Zero axe violations across tested routes
- [x] GitHub + Vercel wired, auto-deploy on push
- [x] Honesty pass (11 Sep 2026) — fabricated vacancies unpublished; Organization JSON-LD
      corrected (`areaServed` Australia → Victoria, unverified `knowsLanguage` removed, ABN
      added); `npm run lint` fixed from 4 errors to 0; abandoned "Hidayah Health Care" name
      removed from `.env.example` and the README; header "Call" link raised from 23px to
      48px; the accessibility page's tap-target line narrowed to what was measured — controls
      are 48px+, footer text links are 19–27px and meet WCAG 2.2 target size by spacing
- [x] Consent links on the enquiry and registration forms open the privacy policy in a new
      tab. They used to navigate away and **discard everything typed**; swapping to `<Link>`
      did not fix that (the App Router unmounts the form — checked in the browser)
- [x] Placeholder sweep (9 Sep 2026) — six `TODO` strings were rendering as body copy on
      `/about/our-story`, `/about/quality-and-safety`, `/about/locations`, `/legal/privacy`,
      `/legal/terms` and `/services/culturally-responsive-care`. Replaced with copy that is
      true today; the drafting notes moved into code comments
- [x] Repositioning finished (9 Sep 2026) — the About cluster still opened "We supply nurses
      and care staff", and the site-wide default description in `app/layout.tsx` was still
      the original consumer one. The 404 page pointed at three consumer-era routes
- [x] Accessibility re-verified at 1280px: 0 axe violations; full keyboard traversal of
      `/contact` with a visible 3px ring on every control and the honeypot correctly skipped;
      no horizontal scroll or clipped text at 640px (= 1280px at 200% zoom)

---

## Notes for whoever picks this up

- **Run axe at 1280px width.** Narrower viewports produce a false positive on the footer —
  see the README.
- **Focus rings only appear under real `Tab` presses.** The site styles `:focus-visible`,
  which a scripted `element.focus()` does not trigger — testing that way reports every
  control as having no focus indicator, and that is a false alarm.
- **Pages are data, not JSX.** Adding a page means adding a `PageDoc` to `content/pages/`,
  not writing a component.
- **`RESEND_FROM` has no default** — sending is refused rather than silently failing against
  an unverified domain.
- **Commit attribution:** this repo uses the GitHub noreply address. Commits authored as
  `nazirmtoka@yahoo.com` are unattributed on GitHub and get **blocked** by Vercel on a
  private repo. Adding that email to your GitHub account fixes it retroactively.
