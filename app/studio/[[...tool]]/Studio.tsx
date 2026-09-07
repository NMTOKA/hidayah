"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

/**
 * Client boundary for the Studio.
 *
 * The Studio is a browser application. Without "use client" here its
 * module graph is compiled under the react-server condition, where swr
 * resolves to a build with no default export and the build fails.
 */
export default function Studio() {
  return <NextStudio config={config} />;
}
