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
