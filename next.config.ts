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

const nextConfig: NextConfig = {
  // Do not advertise the framework version.
  poweredByHeader: false,

  /**
   * The site was restructured from a consumer care provider to a B2B
   * staffing business. These old URLs were published in the sitemap and
   * a preview deploy, so they redirect rather than 404.
   */
  async redirects() {
    return [
      { source: "/aged-care", destination: "/sectors/residential-aged-care", permanent: true },
      { source: "/aged-care/support-at-home", destination: "/sectors/home-care-providers", permanent: true },
      { source: "/aged-care/chsp", destination: "/sectors/home-care-providers", permanent: true },
      { source: "/aged-care/private-care", destination: "/services", permanent: true },
      { source: "/aged-care/culturally-responsive-care", destination: "/services/culturally-responsive-care", permanent: true },
      { source: "/disability-ndis", destination: "/sectors/disability-providers", permanent: true },
      { source: "/disability-ndis/participants", destination: "/sectors/disability-providers", permanent: true },
      { source: "/disability-ndis/coordinators", destination: "/sectors/disability-providers", permanent: true },
      { source: "/for-providers", destination: "/services", permanent: true },
      { source: "/for-providers/aged-care-facilities", destination: "/sectors/residential-aged-care", permanent: true },
      { source: "/for-providers/disability-community", destination: "/sectors/disability-providers", permanent: true },
      // Repositioned from staffing to associated provider: we deliver
      // services under subcontract rather than supplying labour.
      { source: "/staffing", destination: "/services", permanent: true },
      { source: "/staffing/nurses", destination: "/services/nursing", permanent: true },
      { source: "/staffing/care-staff", destination: "/services/personal-care", permanent: true },
      { source: "/staffing/credentialing", destination: "/services/compliance", permanent: true },
      { source: "/staffing/culturally-matched-staff", destination: "/services/culturally-responsive-care", permanent: true },
      { source: "/for-providers/clinical-governance", destination: "/services/compliance", permanent: true },
      // Team page unpublished until there are real people to name.
      { source: "/about/team", destination: "/about", permanent: false },
      // Consumer referral route makes no sense here.
      { source: "/refer", destination: "/contact", permanent: true },
    ];
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The Studio is an authoring tool, never a search result.
      {
        source: "/studio/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
