import type { PageDoc } from "@/lib/content/types";

/**
 * Sectors cluster — who we staff.
 *
 * This is the reframed Support at Home / CHSP material. The knowledge is
 * the same, but the reader is now a provider under funding pressure, not a
 * family seeking care. Demonstrating that we understand their funding model
 * positions us as a supplier who gets it, rather than a competitor.
 *
 * Regulatory facts, verified September 2026:
 *  - Support at Home replaced Home Care Packages and STRC on 1 Nov 2025
 *  - Eight classification levels; quarterly budgets, not annual
 *  - Clinical care fully government funded
 *  - Price caps on every service from 1 July 2026
 *  - Personal care fully government funded, no co-contribution, from 1 Oct 2026
 *  - Aged Care Act 2024 and the seven strengthened Quality Standards from 1 Nov 2025
 */
export const sectorPages: PageDoc[] = [
  {
    slug: "sectors",
    title: "Who we staff",
    description:
      "Hidayah supplies nurses and care staff to residential aged care facilities, home care providers and disability services across Victoria.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Who we work with",
        heading: "We staff the organisations delivering care.",
        body:
          "Different settings fail in different ways when staffing is thin. A residential facility loses continuity; a home care provider loses the client. We staff each on its own terms rather than treating them as one market.",
        primary: { href: "/contact", label: "Request staff" },
      },
      {
        _type: "serviceGrid",
        id: "sectors",
        heading: "Settings we staff",
        cards: [
          {
            audience: "Our primary focus",
            title: "Residential aged care",
            href: "/sectors/residential-aged-care",
            description:
              "Facilities and nursing homes across Victoria — roster lines, short-notice cover and block bookings.",
          },
          {
            audience: "Community",
            title: "Home care providers",
            href: "/sectors/home-care-providers",
            description:
              "Support at Home and CHSP providers who need care staff to send to clients.",
          },
          {
            audience: "Community",
            title: "Disability providers",
            href: "/sectors/disability-providers",
            description:
              "SIL, SDA and community access services needing screened support workers.",
          },
        ],
      },
      {
        _type: "ctaBand",
        heading: "Not sure we cover your setting?",
        body: "Tell us what you run and where. We will tell you honestly whether we can staff it.",
        primaryLabel: "Request staff",
      },
    ],
  },

  {
    slug: "sectors/residential-aged-care",
    title: "Staffing for residential aged care",
    description:
      "Nurses, AINs and personal care workers for Victorian aged care facilities — credentialed to the strengthened Quality Standards and rostered back to the same floor.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Residential aged care facilities",
        heading: "Continuity is the whole point.",
        body:
          "A different agency worker every shift costs you more than the hourly rate — in handover time, in resident distress, and in the risk that someone misses a change in condition. We roster the same people back to the same facility wherever we possibly can.",
        primary: { href: "/contact", label: "Discuss your roster gaps" },
        secondary: { href: "/staffing/credentialing", label: "How we credential" },
      },
      {
        _type: "featureSplit",
        id: "cover",
        eyebrow: "What we cover",
        heading: "The gaps facilities actually have.",
        body: "Most clients use more than one of these at once.",
        points: [
          "Short-notice shift cover, including overnight",
          "Planned leave and known roster gaps",
          "Ongoing cover for a defined roster line",
          "Weekend and public holiday cover",
          "Temp-to-permanent, where you want to work with someone before you hire",
          "Permanent recruitment",
        ],
      },
      {
        _type: "richText",
        id: "standards",
        heading: "Working under the strengthened Quality Standards",
        tone: "jade-tint",
        paragraphs: [
          "The Aged Care Act 2024 and the seven strengthened Quality Standards have applied since 1 November 2025. Your agency workforce sits inside your obligations, which means our compliance becomes your compliance problem if we get it wrong.",
          "Standard 1 covers diversity explicitly, and it is usually hardest to meet with agency cover. Cultural matching is the part of our workforce we have built deliberately, rather than a line in a capability statement.",
          "We keep credentialing records current and can produce evidence for any worker on request, in a form you can put in front of an assessor.",
        ],
      },
      {
        _type: "featureSplit",
        id: "diversity",
        eyebrow: "Standard 1",
        heading: "Cultural matching, at allocation.",
        body:
          "For facilities with CALD residents, this is usually the hardest standard to evidence with agency staff.",
        tone: "gold-tint",
        points: [
          "Workers matched on language when the shift is allocated",
          "Gender-matched personal care arranged as the default",
          "Halal food handling understood, including separate utensils",
          "Prayer and observance supported without the resident having to explain",
          "Ramadan rostering that accounts for changed meal and medication timing",
        ],
        cta: {
          href: "/staffing/culturally-matched-staff",
          label: "How cultural matching works",
        },
      },
      {
        _type: "ctaBand",
        heading: "Struggling with a particular roster line?",
        body:
          "Tell us the shift pattern you cannot fill. We will tell you honestly whether we can cover it consistently in your area.",
        primaryLabel: "Request staff",
      },
    ],
  },

  {
    slug: "sectors/home-care-providers",
    title: "Staffing for home care providers",
    description:
      "Care staff for Support at Home and CHSP providers in Victoria. We understand quarterly budgets, price caps and what they do to your margin.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Support at Home and CHSP providers",
        heading: "We know what your funding actually allows.",
        body:
          "Since November 2025 you have been running quarterly budgets instead of annual ones, under price caps since July, with personal care fully government funded from 1 October 2026. Any supplier who does not understand that will quote you rates your funding cannot carry.",
        primary: { href: "/contact", label: "Discuss your staffing needs" },
      },
      {
        _type: "richText",
        id: "context",
        heading: "What changed, and why it affects staffing",
        paragraphs: [
          "Support at Home replaced Home Care Packages and the Short-Term Restorative Care Programme on 1 November 2025. Eight classification levels replaced four, so funding tracks assessed need much more closely — and your staffing mix has to follow it more closely too.",
          "Budgets are released quarterly rather than annually. That changes the planning horizon: you cannot smooth a staffing shortfall across a year the way you once could, and an unfilled roster in one quarter is harder to recover from.",
          "Clinical care is fully government funded, and from 1 October 2026 personal care is too, with no co-contribution. Price caps have applied to every service since 1 July 2026. Together that means the margin question has moved from what you can charge to what you can deliver reliably at a capped rate.",
          "We quote against that reality rather than against a rate card written for a different funding model.",
        ],
      },
      {
        _type: "featureSplit",
        id: "supply",
        eyebrow: "What we supply",
        heading: "Staff who can go into a client's home.",
        body: "Screened, insured and credentialed for community work, which is not the same as facility work.",
        tone: "jade-tint",
        points: [
          "Personal care and daily living support",
          "Domestic assistance and meal preparation",
          "Transport to appointments and community access",
          "Nursing for clinical care in the home",
          "Social support and companionship",
          "Respite so a family carer can have a break",
        ],
      },
      {
        _type: "featureSplit",
        id: "chsp",
        eyebrow: "CHSP",
        heading: "Entry-level services, staffed reliably.",
        body:
          "CHSP clients typically receive one or two services a week. Low volume per client makes consistency harder to roster, not easier — and a missed visit is more visible.",
        points: [
          "Cover for regular weekly visits, not just crisis gaps",
          "The same worker back to the same client wherever possible",
          "Workers who understand the difference between CHSP and a package",
          "Honest answers about which suburbs we can cover consistently",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Need care staff for your clients?",
        body:
          "Tell us your service areas and the gaps you are carrying. We will tell you honestly what we can staff.",
        primaryLabel: "Request staff",
      },
    ],
  },

  {
    slug: "sectors/disability-providers",
    title: "Staffing for disability providers",
    description:
      "Screened disability support workers for SIL, SDA and community services in Victoria — matched to the household, not just the shift.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "SIL, SDA and community providers",
        heading: "Matched to the household, not just the shift.",
        body:
          "In a supported independent living house, a poor match does not just make a shift awkward — it can escalate into an incident you then have to report. We take matching as seriously as availability.",
        primary: { href: "/contact", label: "Discuss your staffing needs" },
      },
      {
        _type: "featureSplit",
        id: "settings",
        eyebrow: "Settings we staff",
        heading: "Where our support workers are placed.",
        body: "Coverage varies by location — ask us about your specific area.",
        points: [
          "Supported Independent Living (SIL)",
          "Specialist Disability Accommodation (SDA)",
          "Community access and social participation",
          "In-home disability support",
          "Short term accommodation and respite",
          "Overnight active and sleepover shifts",
        ],
      },
      {
        _type: "featureSplit",
        id: "screening",
        eyebrow: "Before placement",
        heading: "Screening and training.",
        body: "Verified before a first shift and tracked to expiry.",
        tone: "jade-tint",
        points: [
          "NDIS Worker Screening Check, verified and monitored",
          "NDIS Worker Orientation Module completed",
          "Understanding of the NDIS Code of Conduct",
          "Positive behaviour support awareness",
          "Restrictive practices — what they are and the obligations around them",
          "Manual handling and infection control",
          "Incident reporting obligations under the NDIS Commission",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Need cover for a SIL house?",
        body:
          "Tell us the setting, the shift pattern and the participant profile. We will be straight with you about what we can staff consistently.",
        primaryLabel: "Request staff",
      },
    ],
  },
];
