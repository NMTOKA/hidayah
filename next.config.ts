import type { NextConfig } from "next";

/**
 * Security headers.
 *
 * Applied to every route. A Content-Security-Policy is deliberately NOT
 * set here: Next injects inline scripts, and the Sanity Studio loads
 * from several Sanity origins, so a CSP needs nonce middleware and
 * per-route allowances to avoid silently breaking the Studio or the
 * forms. That is worth doing before launch, but a broken CSP is worse
 * than none — see the README.
 */
const securityHeaders = [
  // 2 years, preload-eligible. Only meaningful once HTTPS is live.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Nothing on this site should ever be framed by another origin.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // We ask for none of these. Deny them explicitly.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

/**
 * Is this deployment meant to be found?
 *
 * The Vercel plan here cannot protect production, so the .vercel.app URL
 * is publicly reachable well before launch. Until SITE_LIVE is set, every
 * response carries X-Robots-Tag: noindex and robots.txt disallows
 * everything, so the unfinished site cannot be indexed by anyone who
 * finds the URL.
 *
 * Set SITE_LIVE=true in the Vercel environment as the last step of the
 * launch gate — at the same time the custom domain is attached, not
 * before. See docs/ROADMAP.md Phase 6.
 */
export const siteIsLive = process.env.SITE_LIVE === "true";

const nextConfig: NextConfig = {
  // Do not advertise the framework version.
  poweredByHeader: false,

  /**
   * The site was restructured repeatedly — from a consumer care provider, to
   * a staffing business, to an aged care and NDIS associated provider, and
   * in Dec 2026 to NDIS only. These old URLs were published in the sitemap
   * and a live deploy, so they redirect rather than 404.
   */
  async redirects() {
    return [
      { source: "/aged-care", destination: "/sectors", permanent: true },
      { source: "/aged-care/support-at-home", destination: "/sectors", permanent: true },
      { source: "/aged-care/chsp", destination: "/sectors", permanent: true },
      { source: "/aged-care/private-care", destination: "/services", permanent: true },
      { source: "/aged-care/culturally-responsive-care", destination: "/services/culturally-responsive-care", permanent: true },
      { source: "/disability-ndis", destination: "/sectors/disability-providers", permanent: true },
      { source: "/disability-ndis/participants", destination: "/sectors/disability-providers", permanent: true },
      { source: "/disability-ndis/coordinators", destination: "/sectors/disability-providers", permanent: true },
      { source: "/for-providers", destination: "/services", permanent: true },
      { source: "/for-providers/aged-care-facilities", destination: "/sectors", permanent: true },
      { source: "/for-providers/disability-community", destination: "/sectors/disability-providers", permanent: true },
      // Repositioned from staffing to associated provider: we deliver
      // services under subcontract rather than supplying labour.
      { source: "/staffing", destination: "/services", permanent: true },
      { source: "/staffing/nurses", destination: "/services/nursing", permanent: true },
      { source: "/staffing/care-staff", destination: "/services/personal-care", permanent: true },
      { source: "/staffing/credentialing", destination: "/services/compliance", permanent: true },
      { source: "/staffing/culturally-matched-staff", destination: "/services/culturally-responsive-care", permanent: true },
      { source: "/for-providers/clinical-governance", destination: "/services/compliance", permanent: true },
      // Still parked: nursing has no clinical governance lead. SIL is parked
      // for a harder reason — it requires NDIS registration we have applied
      // for but do not hold. See draftServicePages.
      { source: "/services/nursing", destination: "/services", permanent: false },
      { source: "/services/supported-independent-living", destination: "/sectors/disability-providers", permanent: false },
      // Repositioned to NDIS only (Dec 2026). The aged care partner pages are
      // gone: home care providers was rewritten into support coordinators,
      // and residential aged care was deleted — it has no NDIS equivalent we
      // could honestly deliver. Permanent, because they are not coming back.
      { source: "/sectors/home-care-providers", destination: "/sectors/support-coordinators", permanent: true },
      { source: "/sectors/residential-aged-care", destination: "/sectors", permanent: true },
      // NDIS participants land on /ndis often enough to be worth catching.
      { source: "/ndis", destination: "/ndis/for-participants", permanent: false },
      // Consumer referral route makes no sense here.
      { source: "/refer", destination: "/contact", permanent: true },
      // The six example vacancies were unpublished — they were never real
      // openings, and the board was publicly reachable. Temporary, because
      // a role at one of these slugs may genuinely open later.
      { source: "/careers/jobs/registered-nurse-aged-care-melbourne-north", destination: "/careers/jobs", permanent: true },
      { source: "/careers/jobs/aged-care-support-worker-melbourne-north", destination: "/careers/jobs", permanent: true },
      { source: "/careers/jobs/disability-support-worker-sil-geelong", destination: "/careers/jobs", permanent: false },
      { source: "/careers/jobs/enrolled-nurse-ballarat", destination: "/careers/jobs", permanent: false },
      { source: "/careers/jobs/occupational-therapist-bendigo", destination: "/careers/jobs", permanent: false },
      { source: "/careers/jobs/rostering-coordinator-craigieburn", destination: "/careers/jobs", permanent: false },
      // Insights rewritten for the provider audience; slugs changed with them.
      { source: "/insights/support-at-home-what-changed", destination: "/insights/ndis-delivery-capacity", permanent: true },
      { source: "/insights/my-aged-care-assessment-what-to-expect", destination: "/insights/overseeing-a-subcontracted-provider", permanent: true },
      // Rewritten again in Dec 2026 when the site repositioned to NDIS only.
      { source: "/insights/support-at-home-delivery-capacity", destination: "/insights/ndis-delivery-capacity", permanent: true },
      { source: "/insights/overseeing-an-associated-provider", destination: "/insights/overseeing-a-subcontracted-provider", permanent: true },
      { source: "/insights/culturally-appropriate-aged-care", destination: "/insights/vetting-a-delivery-partner-on-diversity", permanent: true },
      { source: "/insights/agency-nursing-what-to-look-for", destination: "/insights/what-to-look-for-in-a-care-employer", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: siteIsLive
          ? securityHeaders
          : [...securityHeaders, { key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // The Studio is an authoring tool, never a search result.
      {
        source: "/studio/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
