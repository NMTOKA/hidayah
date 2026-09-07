import type { PageDoc } from "@/lib/content/types";

/** B2B workforce supply — the second half of the HCA model. */
export const providerPages: PageDoc[] = [
  {
    slug: "for-providers",
    title: "Healthcare staffing for providers",
    description:
      "Registered nurses, enrolled nurses, AINs, support workers and allied health professionals for aged care, disability and community providers across Australia.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "For aged care, disability and community providers",
        heading: "Staff who turn up, and who know your residents.",
        body:
          "Agency staffing has a reputation problem, and it is largely deserved. We are trying to be the agency that sends the same faces back, keeps compliance current without being chased, and tells you early when we cannot fill a shift.",
        primary: { href: "/contact", label: "Discuss your staffing needs" },
        secondary: { href: "/for-providers/clinical-governance", label: "Our clinical governance" },
      },
      {
        _type: "serviceGrid",
        id: "sectors",
        heading: "Where we place",
        cards: [
          {
            audience: "Residential and home care",
            title: "Aged care facilities",
            href: "/for-providers/aged-care-facilities",
            description:
              "RNs, ENs, AINs and personal care workers for single shifts, block bookings and ongoing contracts.",
          },
          {
            audience: "SIL, SDA and community",
            title: "Disability & community",
            href: "/for-providers/disability-community",
            description:
              "Disability support workers for supported independent living, community access and residential settings.",
          },
          {
            audience: "How we operate",
            title: "Clinical governance",
            href: "/for-providers/clinical-governance",
            description:
              "Credentialing, mandatory training, incident management and how we evidence compliance for your audits.",
          },
        ],
      },
      {
        _type: "featureSplit",
        id: "roles",
        eyebrow: "Who we supply",
        heading: "The roles we recruit for.",
        body: "Every worker is credentialed before their first shift, not after it.",
        tone: "jade-tint",
        points: [
          "Registered Nurses",
          "Enrolled Nurses",
          "Assistants in Nursing and personal care workers",
          "Disability support workers",
          "Allied health professionals and allied health assistants",
          "Clinical and care management roles",
        ],
      },
      {
        _type: "featureSplit",
        id: "how",
        eyebrow: "How we work",
        heading: "Booking arrangements that suit how you actually staff.",
        body: "Most clients use more than one of these at once.",
        tone: "gold-tint",
        points: [
          "Ad-hoc shifts, including short notice",
          "Block bookings for planned leave and known gaps",
          "Ongoing contracts for a defined roster line",
          "Temp-to-permanent, where you want to try before you hire",
          "Permanent recruitment",
          "Escalation contact outside business hours for genuine emergencies",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Tell us where your gaps are.",
        body: "Your setting, your roster pattern and where you are struggling. We will tell you honestly what we can cover in your area.",
      },
    ],
  },

  {
    slug: "for-providers/aged-care-facilities",
    title: "Staffing for aged care facilities",
    description:
      "Nurses, AINs and personal care workers for residential aged care. Credentialed, trained to the strengthened Quality Standards, and consistent shift to shift.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "Residential and home care providers",
        heading: "Continuity is the whole point.",
        body:
          "A different agency worker every shift costs you more than the hourly rate — in handover time, in resident distress, and in the risk that someone misses something. We roster the same people back to the same facility wherever we possibly can.",
        primary: { href: "/contact", label: "Discuss your roster gaps" },
      },
      {
        _type: "featureSplit",
        id: "compliance",
        eyebrow: "Before a first shift",
        heading: "What every worker has completed.",
        body:
          "Compliance is verified before placement and tracked to expiry. You can request current evidence for any worker we have sent you.",
        points: [
          "AHPRA registration verified for RNs and ENs, and monitored for changes",
          "NDIS Worker Screening or police check, as the role requires",
          "Immunisation status verified and recorded",
          "Manual handling",
          "Infection prevention and control",
          "Basic life support",
          "Medication management, for roles that require it",
          "Elder abuse awareness and mandatory reporting obligations",
          "Dementia care",
        ],
      },
      {
        _type: "richText",
        id: "standards",
        heading: "Working under the strengthened Quality Standards",
        tone: "jade-tint",
        paragraphs: [
          "The Aged Care Act 2024 and the seven strengthened Quality Standards have applied since 1 November 2025. Your agency workforce is in scope of your obligations, which means our compliance becomes your compliance problem if we get it wrong.",
          "We keep credentialing records current and can produce evidence for any worker on request, in a form you can put in front of an assessor.",
          "If something goes wrong on one of our shifts, you hear it from us the same day. We would rather have an uncomfortable conversation early than have you find out at an audit.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Struggling with a particular roster line?",
        body: "Tell us the shift pattern you cannot fill. We will tell you honestly whether we can cover it consistently in your area.",
      },
    ],
  },

  {
    slug: "for-providers/disability-community",
    title: "Disability and community staffing",
    description:
      "Disability support workers for SIL, SDA, community access and residential settings — screened, trained and matched to the people they support.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "SIL, SDA and community providers",
        heading: "Support workers matched to the household, not just the shift.",
        body:
          "In a supported independent living house, a poor match does not just make a shift awkward — it can escalate into an incident. We take matching as seriously as availability.",
        primary: { href: "/contact", label: "Discuss your staffing needs" },
      },
      {
        _type: "featureSplit",
        id: "settings",
        eyebrow: "Settings we staff",
        heading: "Where our disability workers are placed.",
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
        tone: "gold-tint",
        points: [
          "NDIS Worker Screening Check, verified and monitored",
          "NDIS Worker Orientation Module",
          "Understanding the NDIS Code of Conduct",
          "Positive behaviour support awareness",
          "Restrictive practices — what they are and the obligations around them",
          "Manual handling and infection control",
          "Incident reporting obligations under the NDIS Commission",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Need cover for a SIL house?",
        body: "Tell us the setting, the shift pattern and the participant profile. We will be straight with you about what we can staff consistently.",
      },
    ],
  },

  {
    slug: "for-providers/clinical-governance",
    title: "Clinical governance",
    description:
      "How Hidayah credentials workers, manages incidents and evidences compliance — for aged care and NDIS providers who carry the regulatory risk.",
    blocks: [
      {
        _type: "hero",
        eyebrow: "How we operate",
        heading: "Our compliance becomes your compliance.",
        body:
          "When you engage agency staff, their conduct sits inside your regulatory obligations. That is a real risk to hand to a third party, so here is exactly how we manage it.",
        primary: { href: "/contact", label: "Request our governance pack" },
      },
      {
        _type: "featureSplit",
        id: "credentialing",
        eyebrow: "Credentialing",
        heading: "Verified before placement, tracked to expiry.",
        body:
          "Nobody is placed on the strength of a document they have promised to send later.",
        points: [
          "AHPRA registration verified at source for RNs and ENs, and re-checked for changes",
          "NDIS Worker Screening Check or police check, as the role requires",
          "Right to work verified",
          "Immunisation status recorded and current",
          "Qualifications sighted and verified",
          "Reference checks completed before a first placement",
          "Automatic suspension from rostering when a credential lapses",
        ],
      },
      {
        _type: "featureSplit",
        id: "incidents",
        eyebrow: "Incident management",
        heading: "You hear it from us, the same day.",
        body:
          "Incidents are reported to you on the day they occur, with a written account and a named contact.",
        tone: "jade-tint",
        points: [
          "Same-day notification to the client of any incident on our shift",
          "Written incident report within 24 hours",
          "Support for your reportable incident obligations to the Aged Care Quality and Safety Commission or the NDIS Commission",
          "Review of the worker's placement where appropriate",
          "Trend review, so a recurring problem is treated as a system issue rather than a series of one-offs",
        ],
      },
      {
        _type: "richText",
        id: "evidence",
        heading: "Evidence for your audits",
        paragraphs: [
          "You can request current compliance evidence for any worker we have placed with you, in a form you can put in front of an assessor.",
          "We can also provide summary reporting across all workers placed with your organisation — useful when you are preparing for a site audit and need to demonstrate that your agency workforce is in order.",
        ],
      },
      {
        _type: "ctaBand",
        heading: "Want to see the detail before you engage us?",
        body: "Ask for our governance pack — credentialing policy, incident procedure and a sample compliance report.",
      },
    ],
  },
];
