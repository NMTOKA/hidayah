# Hidayah — the economics of delivering an hour of care

> **What this is for.** When a registered provider asks "what do you charge?", the answer
> has to come from a cost model, not a guess. This file is that model: what an hour of
> delivered care actually costs once wages, on-costs, paid travel and idle time are counted,
> and what you have to charge to survive it.
>
> Use it with the **Rate & Margin Calculator** (see the link at the bottom) — the calculator
> does the arithmetic, this file explains what the arithmetic means.

---

## The one thing to understand first

**You do not sell the hours you pay for.** Under the SCHADS Award, time spent travelling
between clients is paid working time. So is training, supervision and team meeting time. A
worker paid for 38 hours in a week might be in front of clients for 32 of them.

Everything in this model follows from that. A rate that looks profitable per *paid* hour can
lose money per *billable* hour, and short visits scattered across a wide area are where it
happens. Two examples, same worker, same wage:

| | Tight cluster, 3-hour visits | Spread out, 1-hour visits |
|---|---|---|
| Client-facing hours per 8h shift | 7.0 | 4.5 |
| Paid travel between clients | 0.5 h | 2.5 h |
| Admin / handover | 0.5 h | 1.0 h |
| **Billable share of paid time** | **88%** | **56%** |
| Cost per billable hour (Level 2 casual) | ~$53 | ~$83 |

Same award rate. A 57% difference in what it costs you to sell an hour. **This, not the
hourly rate, is where the business is won or lost** — which is why the minimum booking and
the service area are commercial decisions, not administrative ones.

---

## The cost stack

Work upward. Every layer is a cost per **billable** hour — an hour you can actually invoice.

### 1. The award rate

Social, Community, Home Care and Disability Services Industry Award (**MA000100**),
**Schedule E — Home Care Employee**. Rates rose **4.75%** from the first full pay period on
or after **1 July 2026** (Annual Wage Review 2026).

| Classification | Typical use | Permanent | Casual (+25%) |
|---|---|---|---|
| Home Care Employee L1 | Domestic assistance, social support | ~$32.61 | ~$40.76 |
| Home Care Employee L2 | Personal care, Cert III | ~$36.22 | ~$45.28 |
| Home Care Employee L3 | Senior / complex personal care | ~$40.49 | ~$50.61 |

> ⚠️ **Verify before quoting.** These are indicative and change every July. Confirm the exact
> rate for the classification you are employing against the Fair Work **Pay and Conditions
> Tool** (fairwork.gov.au) — get it wrong and you underquote for a whole contract term, or
> underpay staff, which is far worse. Classification depends on the *work performed*, not on
> the job title you give it.

**Penalty rates change the maths completely.** For permanent home care employees:

| When | Multiplier | What it does to your cost |
|---|---|---|
| Mon–Fri ordinary | 100% | baseline |
| Saturday | 150% | +50% on the largest line in the stack |
| Sunday | 200% | cost roughly doubles |
| Public holiday | 250% | cost roughly two and a half times |

If you quote one flat rate across all seven days, you are subsidising weekend work out of
weekday margin. Quote weekend and public holiday rates that mirror the penalty, or decline
the work.

### 2. Statutory on-costs — add to the wage

| Cost | Rate | Notes |
|---|---|---|
| Superannuation guarantee | **12%** | Payable on ordinary time earnings, including paid leave |
| Workers compensation (VIC) | **~2.5%** (assume) | WorkSafe premium varies by industry classification and claims history. **Get a real quote** — community care sits above the all-industry average |
| Payroll tax (VIC) | **0%** below threshold | Victorian threshold is $1m in annual wages. You are exempt until roughly 20 FTE. Metropolitan rate 4.85% above it. **Model it before you cross it** — it arrives as a step, not a slope |

Combined, roughly **+14.5%** on the wage while you are under the payroll tax threshold.

### 3. Leave and public holidays — permanent staff only

A permanent employee is paid for time they are not working:

| Entitlement | Hours per FTE year |
|---|---|
| Ordinary hours paid (38 × 52) | 1,976 |
| less annual leave (4 weeks) | −152 |
| less public holidays (~11 days) | −84 |
| less personal/carer's leave (10 days) | −76 |
| **Hours actually worked** | **≈1,664** |

So you pay for **1,976** hours to get **1,664** worked hours — a factor of **1.19**, or
**+19%**. Annual leave loading (17.5% on four weeks) adds roughly another 1.5%.

**Casuals do not carry this**, which is the entire point of the 25% casual loading. Note
what that means: the casual loading (25%) is slightly *more* than the leave factor (19%), so
a casual hour costs a little more than a permanent hour — but you only pay for hours you
actually roster. Casuals are not cheaper; they are *flexible*. The trade is:

- **Casual** — no idle-time risk, no leave liability, costs ~5% more per worked hour, and
  the worker can decline shifts, which is a continuity risk a provider will ask about.
- **Permanent part-time** — slightly cheaper per hour, far better continuity (the thing
  providers actually value), but you carry the cost of any gap between rostered and billable
  hours. Only commit to guaranteed hours you have contracted demand for.

Start casual, convert to permanent part-time as soon as a provider gives you committed
recurring volume. That sequencing is the whole workforce strategy.

### 4. Utilisation — the multiplier that decides everything

```
Cost per billable hour  =  cost per paid hour  ÷  utilisation
```

Utilisation is billable hours ÷ paid hours. Realistic ranges:

| Pattern | Utilisation |
|---|---|
| Long visits, tight suburb cluster | 0.85 – 0.90 |
| Mixed metropolitan run | 0.75 – 0.85 |
| Short visits across a wide area | 0.55 – 0.70 |

At 0.70 utilisation you need to charge **21% more** than at 0.85 for the same margin. Almost
every "our rates are too high" conversation is actually a utilisation problem.

### 5. Travel costs — on top of paid travel time

Paid travel *time* is already in the stack above. The **vehicle allowance** is separate:
roughly **$0.99/km** when a worker uses their own car for work (verify the current figure —
it is indexed). Spread over the visit:

- 10 km between clients, 1-hour visit → **$9.90 per billable hour**
- 10 km between clients, 3-hour visit → **$3.30 per billable hour**

Another reason minimum booking length is a commercial term.

### 6. Overhead — what it costs to be a business

Per billable hour, allocated across your expected volume:

| Item | Indicative annual |
|---|---|
| Public liability + professional indemnity | $2,000 – $5,000 |
| Rostering / care management software | $1,500 – $6,000 |
| Screening, police checks, onboarding | $150 – $250 per worker |
| Training (paid time + course cost) | budget per worker |
| Supervision and clinical oversight | the real one — a proportion of someone's salary |
| Accounting, insurance broker, legal | $3,000 – $8,000 |
| Phones, devices, PPE, consumables | varies |

At low volume overhead per hour is brutal: $30,000 of overhead across 5,000 billable hours
is **$6.00/hour**; across 1,000 hours it is **$30.00/hour**. **Overhead recovery is the
argument for winning volume**, and the reason a first contract can be worth taking at a
slim margin.

### 7. Margin

What is left. For labour-based subcontracting, **10–20% net on the rate** is a realistic
target. Below 10% a single bad week — a cancelled shift you still pay for, a worker calling
in sick with an agency backfill — wipes it out.

---

## Worked example

Domestic assistance, Home Care Employee Level 1, casual, weekday, 2-hour visits, tight
metropolitan cluster:

| Step | Calculation | $/hour |
|---|---|---|
| Base rate (L1 casual, incl. 25% loading) | 32.61 × 1.25 | 40.76 |
| Super + workers comp | × 1.145 | 46.67 |
| Leave factor | casual — none | 46.67 |
| Utilisation | ÷ 0.88 | **53.03** |
| Vehicle allowance | 8 km × $0.99 ÷ 2 h | 3.96 |
| Overhead | allocated | 6.00 |
| **Total cost per billable hour** | | **$62.99** |
| Margin @ 12% | | 7.56 |
| **Quote (ex GST)** | | **$70.55** |
| **Quote (inc GST)** | | **$77.61** |

Change one input and watch it move:

| Change | New cost/hr | Effect |
|---|---|---|
| 1-hour visits instead of 2 | $70.90 | **+$7.91** — travel per hour doubles, utilisation drops |
| Utilisation 0.70 instead of 0.88 | $70.63 | **+$7.64** |
| Sunday work | $109.28 | **+$46.29** — you must charge a Sunday rate |
| Volume triples (overhead → $2/hr) | $58.99 | **−$4.00** |

---

## GST — get this right, it is worth 10%

**Your supply to a registered provider is taxable. Charge GST.**

The principle is the same one the ATO states for subcontracted care generally: a supply
made *to a participant* can be GST-free where the statutory conditions are met, but a
supply made *to another provider* is a supply to that provider, not to the participant,
and is generally **not** GST-free.

> ⚠️ **Re-verify this for the NDIS before you quote.** The reasoning carries over, but the
> provision does not: NDIS supports are GST-free under s38-38 of the GST Act, which has its
> own conditions — a written agreement with the participant, a support in the participant's
> plan, and a support of a kind the Health Minister has determined. Subcontracted supply
> sits outside those conditions. Confirm your actual service mix with your accountant
> rather than relying on this paragraph.

Practical consequences:

1. **Quote ex-GST and state "plus GST"** — always. Otherwise you will be held to a
   GST-inclusive price and lose a tenth of your revenue.
2. Hidayah is **registered for GST** (confirmed on the ABR), so this is a compliance
   obligation, not a choice.
3. It is usually neutral for the provider — they claim the input tax credit — but it is
   never neutral for you if you forget to add it.
4. **Confirm your specific service mix with your accountant.** The GST treatment of care
   services is genuinely fiddly and the answer differs by service type.

---

## What the market will bear

**You cannot exceed the price limit.** The NDIA publishes the *NDIS Pricing Arrangements
and Price Limits* and republishes them each year. For a given support there is a ceiling.
You may charge less; you may not charge more. Check the current edition before you quote
anything — not this document.

That changes the shape of the negotiation completely. A provider subcontracting to you is
not deciding whether your price is fair in the abstract. They are deciding whether your
price leaves them anything inside a ceiling they also cannot exceed. Your quote and their
margin come out of the same fixed number.

**Why this matters for your quote:** the provider is not just deciding whether your price is
fair. They are deciding whether it fits inside what they can charge a client from a quarterly
budget, under scrutiny, with caps possibly returning in 2027. A quote that only works if they
pass costs through will not survive. **Get the current IHACPA unit price for each service you
intend to deliver before you quote** — it tells you the ceiling the provider is working under.

---

## Break-even

Fixed costs ÷ margin per billable hour = hours you must sell.

| Annual fixed cost | Margin/hr $8 | Margin/hr $12 | Margin/hr $18 |
|---|---|---|---|
| $20,000 | 2,500 h | 1,667 h | 1,111 h |
| $40,000 | 5,000 h | 3,333 h | 2,222 h |
| $60,000 | 7,500 h | 5,000 h | 3,333 h |

For scale: one full-time-equivalent worker delivers roughly **1,450 billable hours** a year
(1,664 worked × 0.87 utilisation). So $40,000 of fixed cost at $12/hour margin needs about
**2.3 FTE fully booked, all year**. That is the real shape of this business — it does not
work on one worker and two clients, and the first provider contract is mostly about
**covering overhead**, not making money.

---

## The commercial terms that protect the model

Every one of these exists because of a number above. Put them in the subcontract:

1. **Minimum booking: 2 hours.** Below this, travel and the award's minimum engagement
   destroy the margin.
2. **Defined service area.** Quote by cluster, not "Victoria-wide". Say no to outliers, or
   price them separately.
3. **Separate weekend, public holiday and after-hours rates**, mirroring the award penalties.
4. **Cancellation terms — under 24 hours is billable.** You still have to pay a casual their
   minimum engagement. Providers accept this when it is stated up front; they resent it when
   it appears on an invoice.
5. **Travel charged where it is not absorbed** — either in the rate for a cluster, or per km
   beyond a stated radius. Never absorb uncosted travel.
6. **Annual rate review tied to the Award**, each July. Award rates rise every year and you
   cannot absorb it. Say so at the start, in writing.
7. **Payment terms: 14 days.** You pay staff weekly or fortnightly regardless of when the
   provider pays you. Which brings us to the thing that actually kills small providers.

---

## Cash flow — the risk that is not margin

You pay wages **weekly or fortnightly**. A provider pays on **30-day terms**, sometimes 45.
At 500 billable hours a month and $55/hour of wage cost, you are funding roughly **$27,500**
of working capital before the first invoice is paid. Growth makes this worse, not better:
every new client widens the gap before it closes it.

Three things to do about it:
- Negotiate **14-day terms** in the subcontract, and invoice **fortnightly**, not monthly.
- Hold a cash buffer of at least **two pay cycles** before taking on committed volume.
- Watch it deliberately. A profitable roster you cannot fund is still a business that stops.

---

## From zero to the first shift

As at **29 September 2026**: no workers engaged, no insurance bound, no provider partnerships.
Hidayah cannot currently deliver an hour of care. This is the critical path to being able to
say yes — ordered by dependency, not by preference.

### The order matters

```
Insurance quotes  ─┐
WorkCover register ├─→  Recruit  →  Screen & induct  →  First shift
Volume indication ─┘     (1–2 wks)     (2–4 wks)
   (from provider)
```

**Nothing starts before insurance is at least quoted**, and **no shift happens before it is
bound**. Delivering care in someone's home uninsured is not a risk to be managed; it is the
one thing that can end the company and follow the directors personally.

### 1. Insurance — days, not weeks

| Cover | Typical requirement | Indicative annual cost |
|---|---|---|
| Public liability | $10m–$20m | $1,500 – $3,500 |
| Professional indemnity | $5m–$10m | $800 – $2,500 |
| WorkSafe VIC workers compensation | mandatory once employing | ~2.5% of wages |

> ⚠️ Ranges only, for budgeting. **Get three broker quotes** — disability support is a
> specialist class and a general broker will either overprice it or write the wrong policy.
> Use a broker who has placed community and disability care before, and tell them you
> subcontract delivery to registered NDIS providers and also work directly with self- and
> plan-managed participants. The policy wording matters more than the premium.

A broker can usually bind cover in **2–5 business days**. This is the fastest item on the list
and the one that unblocks everything else — start it today.

**WorkCover registration** is separate and mandatory in Victoria once you employ and expect
rateable remuneration above the registration threshold. Register before the first shift, not
after. Confirm the current threshold and timeframe with WorkSafe directly.

### 2. Recruitment — 1–2 weeks to offer, and easier with a contract in hand

The chicken-and-egg: you recruit better against real demand, and you win demand by having
workers. The way out is to **ask the provider for an indication of suburbs, service types and
weekly hours**, then recruit against it. That is exactly what the reply in
`PARTNER-FAQ.md` asks for.

Recruit **casuals first**. No guaranteed hours means no idle-time risk while volume is
uncertain, and you convert the good ones to permanent part-time the moment a provider commits
to recurring volume. Two to three workers is enough to start — one primary and one backup per
client, which is what you are promising.

Budget per worker before they earn anything: police or NDIS screening check, induction time
(paid), training, PPE — roughly **$150–$250** plus paid induction hours.

### 3. Screening — the long pole, 2–4 weeks

| Check | Typical turnaround |
|---|---|
| National police check (VIC) | 1–10 business days |
| NDIS Worker Screening Check | up to 4 weeks, sometimes longer |
| Reference checks, right to work, qualifications | days |

**This is what sets the start date.** A worker without a verified check must not attend —
where you deliver under a registered provider's registration, a screening gap is their
compliance failure as much as yours. Never let a start date pressure you past this.

Confirm current turnaround times before promising a date, and promise a date you can beat.

### 4. Working capital — the part that is easy to forget

You pay staff weekly or fortnightly; a provider pays on 14–30 day terms. Before the first
invoice clears you are funding wages out of your own pocket.

At 40 hours a week and roughly $50/hour of wage cost, a 30-day gap is about **$8,600** of
working capital for one modest contract — and it grows as you grow. Hold at least **two pay
cycles** in reserve before committing to volume.

### Realistic timeline

| Week | What happens |
|---|---|
| 0 | Send the honest reply. Start insurance quotes the same day |
| 1 | Insurance bound, certificates issued. WorkCover registered. Advertise roles |
| 2–3 | Interview, reference, make offers. Lodge screening checks |
| 3–5 | Screening returns. Induct and train. Confirm start date with the provider |
| 5–6 | First shift, small: one or two clients, one suburb |
| 10 | Four-week review with the provider. Scale or stop |

**3–6 weeks** is honest. Say that, then beat it.

### What this opportunity is actually worth

Do not take it for the money — the first contract is about **covering overhead** and earning a
reference. Two workers delivering 40 billable hours a week at a $7.50/hour margin is roughly
**$15,000 a year** of contribution. That will not pay anybody a salary. What it buys is a
provider who will take a reference call, which is the thing standing between you and the
second contract, and the third.

Price it to be sustainable, not to win. A rate you cannot deliver on for twelve months is
worse than no contract, because failing mid-contract is how a small provider becomes
unreferenceable.

---

## What is still unknown

These change the numbers and none of them can be resolved from a desk:

- [ ] **Exact award classification** for each service type — confirm against Fair Work
- [ ] **Workers compensation premium** — a real WorkSafe quote for your industry classification
- [ ] **Insurance premiums** — public liability, professional indemnity
- [ ] **IHACPA unit prices** for the specific services you will deliver
- [ ] **Labour hire licensing** — still open; see `docs/ROADMAP.md` Phase 1
- [ ] Whether an **enterprise agreement** ever applies instead of the Award

---

**The calculator:** every figure above is an input you can change, in the Rate & Margin
Calculator. Use it before quoting anybody.

**Sources.** Fair Work Ombudsman (SCHADS MA000100, pay and allowances; travel between
participants is paid time); Annual Wage Review 2026 (4.75%, from 1 July 2026); ATO guidance
on subcontracted care supplies (a supply to another provider is generally not GST-free);
NDIS Pricing Arrangements and Price Limits, published by the NDIA.
**Verify all rates and price limits before quoting — both change annually.**
