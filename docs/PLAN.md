# Hidayah Care Australia — Business and Website Plan

> **Status: current plan, rewritten 17 September 2026.**
>
> This replaces the original plan written before the build, which set out to copy
> Healthcare Australia across four streams (aged care, NDIS, staffing and a job
> board). The business has since narrowed to one service delivered to one kind of
> customer. The original is in git history (`57473dc`) if you need its research.
>
> - Build tasks and launch progress: [`ROADMAP.md`](ROADMAP.md)
> - How the code works: [`README.md`](../README.md)
> - Business documents (contracts, SOPs, policies, business plan, financial model):
>   the shared **Hidayah Documents** folder on the directors' Desktop (iCloud). All are
>   drafts that a lawyer has not yet reviewed.

---

## 1. The business

**Hidayah Care Australia Pty Ltd** · ABN 68 701 505 857 · Roxburgh Park, VIC 3064
**Directors:** Thien Basiroh and Nazir Mtoka, with equal powers. Either may sign for
the company (confirm with a directors' resolution — see §8).

Hidayah is an **associated provider** under the Aged Care Act 2024. It delivers
**domestic assistance** — cleaning, laundry, changing linen, washing up, clearing trip
hazards and unaccompanied shopping — to older people in their own homes, **on behalf of
registered aged care providers**, in **Melbourne's north**.

| | |
|---|---|
| Customer | Registered providers delivering Support at Home or CHSP |
| People served | The provider's older clients |
| Who delivers | Hidayah's own permanent part-time employees, under the SCHADS Award |
| Who holds the client, funding and registration | The registered provider |
| Not offered yet | Personal care, nursing, NDIS services |

It is **not** a registered provider and **not** a staffing agency. Whether Victorian
labour hire licensing applies is still unconfirmed and is the first launch gate (§8).

---

## 2. Why this can work

- **Demand:** 106,977 people were approved and waiting for a Support at Home place on
  10 August 2026, and 98,606 were waiting for an assessment.
- **Workforce:** providers can't recruit enough workers. A partner that brings its own
  screened, trained and supervised workers, with the evidence to prove it, takes work
  off their hands.
- **Transition:** CHSP moves into Support at Home from 1 July 2027, and many Victorian
  councils have left home care. Clients in the north are changing providers.
- **Culture:** Hume and Whittlesea are among Victoria's most culturally diverse areas.
  Workers matched on language, faith and gender preference help providers meet the
  diversity requirement in the strengthened Quality Standards.
- **Pricing:** Support at Home price caps were due 1 July 2026 but were **deferred in
  May 2026** with no new date. Providers set their own prices; the national median for
  general house cleaning is about $110 an hour.

---

## 3. Commercial model

Hidayah charges providers an hourly rate for each hour delivered.

**The rate decides whether the business works.** After the home care wage increase of
about 15% from 1 October 2026, a billable hour costs about **$75** in wages, on-costs
and travel (assuming 78% of paid hours are billable).

| Rate to providers | Kept per hour | Billable hours per week to cover overheads |
|---|---|---|
| $78 | $3 | Not realistic |
| $80 | $5 | 81 |
| **$88 (target)** | **$13** | **32 — about 2 workers** |
| $95 | $20 | 21 |

**Base case at $88, with no Director pay:** first profitable month May 2027; year 1
revenue $238,000 at roughly break-even; year 2 revenue $871,000 and about $104,000
profit; 7 workers by October 2027 and 13 by October 2028; about $51,000 of cash needed
at the lowest point (plan for $60,000–70,000), mostly because workers are paid weekly
and providers pay after 30 days.

Every figure is an assumption in **HCA-BP-02 Start-up and Growth Model** and should be
tested — especially the rate, the Award classification and the insurance costs.

---

## 4. Customers and workers

**Winning providers** (business plan §4): target providers with waiting clients in the
north, providers taking on clients as CHSP changes, and multicultural providers. Contact
10 a week, hold a short first conversation, send the governance pack, and offer a small
pilot (2–5 clients in one cluster of suburbs, reviewed after 4 weeks). Aim for 60
contacted, 15 conversations, 2 pilots and 10–15 clients in the first 90 days of selling.

**Finding workers** (business plan §5): permanent part-time work close to home, paid
weekly, travel and training paid, prayer times respected, and a path to a Certificate
III. Recruit through the website, referrals, community networks, TAFE and employment
services. Keep a ready pool of pre-screened candidates and **hire in step with
confirmed clients**, because guaranteed hours cost money whether or not there is work.

---

## 5. Growth stages

| Stage | Target timing | What happens | Move on when |
|---|---|---|---|
| 0. Launch-ready | Now – Dec 2026 | Launch gates; platform trials; outreach; worker pool | Every gate done and a pilot agreed |
| 1. Prove it | Jan – Jun 2027 | 1–2 providers; up to 3 workers; 10–50 billable hours a week | Positive pilot reviews; above 32 billable hours a week |
| 2. Build | Jul 2027 – Jun 2028 | 3–5 providers; 7–10 workers; CHSP transition clients | Profitable 3 months running; cash recovering |
| 3. Expand services | From mid-2028 | Personal care, then nursing | Gates below |

**Before personal care:** Certificate III workers, extra training, updated insurance,
agreements and procedures, and 6 months of profitable trading.
**Before nursing:** a named clinical governance lead on `/about/team`, a clinical
governance framework, AHPRA checks, clinical indemnity cover and legal advice. The
nursing and personal care pages are already written and parked in
`content/pages/services.ts` (`draftServicePages`).

---

## 6. Operations

| Area | Choice | Status |
|---|---|---|
| Care management | CareMaster or ShiftCare — trial both | To choose |
| Accounting and payroll | Xero with payroll | To set up |
| Email and documents | Microsoft 365 (`thehca.com.au`); shared iCloud folder for drafts | Partly done |
| E-signature | DocuSign — templates for the provider agreement and employment contract | Account on trial until 17 Oct 2026 |
| Website | Next.js on Vercel, Neon Postgres in Sydney (§7) | Built; launch-gated |

**Document set** (in the Hidayah Documents folder):

| ID | Document |
|---|---|
| HCA-00 | Start Today Checklist |
| HCA-BP-01 / BP-02 | Business plan; start-up and growth model |
| HCA-C01 | Associated Provider Services Agreement (plus DocuSign version) |
| HCA-C02 | Employment Contract — Permanent Part-Time Domestic Assistance Worker (plus DocuSign version) |
| HCA-SOP-01 – 06 | Onboarding and screening; incidents; visits; referrals; complaints; privacy and records |
| HCA-POL-01 / 02 | Workplace grievances; gifts, benefits and conflicts of interest |
| — | Worker induction presentation |

---

## 7. Website

The site exists to make a registered provider comfortable engaging Hidayah — which
mostly means showing that the compliance risk they carry for our workers is managed.

**Stack:** Next.js 16 (App Router) and TypeScript · Tailwind CSS v4 with tokens in
`styles/tokens.css` · content as typed files in `content/`, with Sanity built but not
yet switched on · Neon Postgres in Sydney for form submissions · Resend for email (needs
an API key) · Vercel in Sydney · CI runs typecheck, lint and build on every push to
`main`.

**Pages:** homepage; Services (domestic assistance, how we work together, compliance,
culturally responsive care); Who we partner with (home care providers); Careers; About
(team, story, quality and governance, locations); Insights; Contact; four legal pages.

**Rules that matter here:**
- **Never advertise what Hidayah can't deliver.** Parked pages stay parked until the
  service is real.
- **Never invent** people, figures, vacancies or languages. Unverified claims are
  flagged in code comments.
- **Contact is email only** — `enquire@thehca.com.au`. No phone number is published.
- **Regulatory facts must be current and sourced.** The price caps claim was wrong for
  two months before it was caught.
- The production URL is publicly reachable but not indexed. Attaching `thehca.com.au`
  and setting `SITE_LIVE=true` is the final launch step, not before.

### Brand

- **Name:** *Hidayah* (هداية), Arabic for guidance. **Tagline:** "Guided by care."
- **Mark:** the Guiding Star — two interlaced squares (*khatam*), jade and gold. Reads as
  a compass rose and a star; not a religious symbol.
- **Palette:** jade (`#0F5C52` primary, `#0A3B34` dark), gold (`#D9A441` decorative only,
  `#6B4C06` for accent text), sand (`#FAF7F2` background), ink (`#14211E` text). Every
  text pairing is contrast-checked; gold-400 is never used for text.
- **Type:** Fraunces for headings, Public Sans for everything else. 18px base, 14px floor.
- **Voice:** plain English, short sentences, specific rather than reassuring. Say what we
  won't do as clearly as what we will.
- **Legal names:** "Hidayah Care Australia" in prose, "Hidayah Care Australia Pty Ltd"
  beside the ABN. Never "Hidayah Health Care" — that name isn't registered.

---

## 8. Launch gates

Nothing is delivered to a client until every item is done. Progress is tracked in
`ROADMAP.md` and the Start Today Checklist.

- [ ] Labour Hire Authority (1300 545 200) confirms whether a licence is needed, and one is
      obtained if so
- [ ] Public liability, professional indemnity and WorkSafe Victoria cover in place
- [ ] PAYG withholding registration with the ATO
- [ ] A lawyer has reviewed the contracts, SOPs and policies
- [ ] Directors' resolution confirming either director may sign contracts
- [ ] Privacy policy and website terms published, lawyer-reviewed
- [ ] Care management platform chosen and set up; Xero and payroll set up with the correct
      SCHADS classification
- [ ] `enquire@thehca.com.au` working and Resend configured, so enquiries reach a person
- [ ] Funding in place
- [ ] First workers cleared for delivery under HCA-SOP-01
- [ ] First provider agreement signed, and the provider has notified the Aged Care Quality
      and Safety Commission of the arrangement

**Before the domain goes live:** all of the above, no placeholder or unverified content
published, and a manual accessibility pass (keyboard, screen reader, 200% zoom, an older
Android phone).

---

## 9. Open decisions

1. Thien's mobile number, for incident contact in the SOPs, deck and agreement.
2. Funding amount, and when each director starts drawing pay.
3. Gift limit for workers (policy suggests $30).
4. Who handles a grievance about a director — the other director or an external HR adviser.
5. After-hours backup contact for incidents.
6. The exact suburbs or council areas covered.
7. Which languages workers actually speak — the five named on the site are unverified.

*The compliance content in this plan and the documents it refers to is a careful reading
of public guidance, not legal advice.*
