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

The ATO is explicit: home care you supply *to a care recipient* while receiving government
subsidy is GST-free, but *"if an approved provider engages a subcontractor to perform home
care services for them, this is a supply by the subcontractor to the approved provider and
is generally not GST-free."* Domestic assistance is in any case treated differently from
personal care for GST purposes.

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

**Price caps were deferred.** They were due to start on 1 July 2026; in May 2026 the
government deferred them — reported as a 12-month deferral toward 1 July 2027, with a
readiness checkpoint in January 2027. They are **not gone**, and prices are being watched.

Instead, IHACPA published **Support at Home Pricing Advice 2026–27** (June 2026): unit
prices for each service on the Support at Home service list, built from the Support at Home
Cost Collection and the Aged Care Financial Report. IHACPA is explicit that these are **not**
caps, benchmarks or guidance for provider pricing — but they are the clearest public
statement of what the regulator considers the efficient cost of delivery.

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

**Sources.** Fair Work Ombudsman (SCHADS MA000100, pay and allowances; travel between clients
is paid time); Annual Wage Review 2026 (4.75%, from 1 July 2026); ATO, *GST and home care —
government funded home care* (subcontracted supply to an approved provider generally not
GST-free); IHACPA, *Support at Home Pricing Advice 2026–27*; price cap deferral announced
May 2026. **Verify all rates before quoting — they change annually.**
