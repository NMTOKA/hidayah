import { revalidatePath } from "next/cache";
import { parseBody } from "next-sanity/webhook";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Sanity webhook target. Publishing a document in the Studio revalidates
 * the affected pages rather than waiting for the next deploy.
 *
 * Set up in Sanity → API → Webhooks:
 *   URL     https://hidayahhealthcare.com.au/api/revalidate
 *   Dataset production
 *   Trigger on: create, update, delete
 *   Secret  same value as SANITY_REVALIDATE_SECRET
 *   Payload {"_type": _type, "slug": slug.current}
 *
 * The signature is verified — an unsigned or wrongly signed request is
 * rejected, so this endpoint cannot be used to force cache churn.
 */
type WebhookPayload = { _type: string; slug?: string };

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { message: "SANITY_REVALIDATE_SECRET is not configured" },
      { status: 500 },
    );
  }

  let body: WebhookPayload | null;
  let isValidSignature: boolean | null;
  try {
    ({ isValidSignature, body } = await parseBody<WebhookPayload>(req, secret));
  } catch {
    return NextResponse.json({ message: "Malformed request" }, { status: 400 });
  }

  if (!isValidSignature) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }
  if (!body?._type) {
    return NextResponse.json({ message: "Missing _type" }, { status: 400 });
  }

  const revalidated: string[] = [];
  const touch = (path: string) => {
    revalidatePath(path);
    revalidated.push(path);
  };

  switch (body._type) {
    case "page": {
      // Sanity stores the homepage slug as "/".
      const slug = body.slug === "/" || !body.slug ? "" : body.slug;
      touch(slug ? `/${slug}` : "/");
      break;
    }
    case "job":
      touch("/careers/jobs");
      if (body.slug) touch(`/careers/jobs/${body.slug}`);
      break;
    case "post":
      touch("/insights");
      if (body.slug) touch(`/insights/${body.slug}`);
      break;
    case "siteSettings":
      // Settings appear in the header and footer of every page, so the
      // whole site is stale. Revalidating the layout covers all of it.
      revalidatePath("/", "layout");
      revalidated.push("/ (layout)");
      break;
    default:
      return NextResponse.json(
        { message: `Unhandled type: ${body._type}` },
        { status: 200 },
      );
  }

  // The sitemap changes whenever any content document does.
  touch("/sitemap.xml");

  return NextResponse.json({ revalidated, now: Date.now() });
}
