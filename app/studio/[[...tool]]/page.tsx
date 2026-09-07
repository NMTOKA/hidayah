import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { isSanityConfigured } from "@/sanity/env";
import Studio from "./Studio";

/* Defined here rather than re-exported from next-sanity/studio, which
   would pull the Studio's module graph into the server bundle. */
export const metadata: Metadata = {
  title: "Studio — Hidayah",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export const dynamic = "force-static";

export default function StudioPage() {
  // Until a Sanity project exists the Studio cannot mount, so serve a
  // 404 rather than a runtime crash.
  if (!isSanityConfigured) notFound();
  return <Studio />;
}
