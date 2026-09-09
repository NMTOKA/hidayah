import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * The Vercel plan here cannot protect production, so this site is publicly
 * reachable at its .vercel.app URL before it is ready to be found. Until
 * SITE_LIVE=true is set, robots.txt disallows everything and every response
 * also carries X-Robots-Tag: noindex (see next.config.ts).
 *
 * Flip SITE_LIVE as the last step of the launch gate, with the domain.
 */
export default function robots(): MetadataRoute.Robots {
  const live = process.env.SITE_LIVE === "true";
  return {
    rules: live
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    ...(live ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}
