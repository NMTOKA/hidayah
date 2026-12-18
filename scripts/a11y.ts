/**
 * Accessibility audit: axe-core against the real rendered site.
 *
 *   npm run a11y            # builds nothing; expects a server, or starts one
 *   npm run a11y -- --url http://localhost:3000
 *
 * Why a real browser and not jsdom: the rule that matters most here is
 * colour-contrast, and that needs computed styles and actual paint.
 * jsdom reports it as "incomplete" and the audit quietly proves nothing.
 *
 * Viewport is 1280x900 deliberately. Below about 1280 the footer
 * collapses in a way that produces a known false positive on this site,
 * so a narrow run is not evidence of a regression. Mobile layout is
 * checked by hand.
 *
 * Exit code is 1 if any violation is found, so this can gate a deploy.
 */
import { chromium, type Browser } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { spawn, type ChildProcess } from "node:child_process";

/** Every distinct template, not every page. Pages built from the same
 *  blocks fail the same way, so the list covers one of each kind plus
 *  the forms, which are where accessibility bugs actually cluster. */
const ROUTES = [
  "/",
  "/services",
  "/services/culturally-responsive-care",
  "/ndis",
  "/sectors",
  "/sectors/disability-providers",
  "/about",
  "/about/quality-and-safety",
  "/about/team",
  "/contact",
  "/refer-a-worker",
  "/careers",
  "/careers/register",
  "/careers/jobs",
  "/insights",
  "/legal/privacy",
  "/legal/feedback-and-complaints",
  "/not-a-real-page",
];

/* WCAG 2.2 AA is the target. "best-practice" is deliberately excluded:
   it flags things that are not conformance failures, and a run that
   cries wolf stops being run at all. */
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const argUrl = process.argv.indexOf("--url");
const BASE =
  argUrl !== -1 ? process.argv[argUrl + 1] : "http://localhost:3210";

async function reachable(url: string) {
  try {
    await fetch(url, { signal: AbortSignal.timeout(2000) });
    return true;
  } catch {
    return false;
  }
}

async function startServer(): Promise<ChildProcess> {
  const port = new URL(BASE).port || "3210";
  const child = spawn("npx", ["next", "start", "-p", port], {
    stdio: "ignore",
    detached: false,
  });
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    if (await reachable(BASE)) return child;
    await new Promise((r) => setTimeout(r, 500));
  }
  child.kill();
  throw new Error(
    `Server did not come up at ${BASE} within 60s. Run "npm run build" first.`,
  );
}

type Finding = {
  route: string;
  id: string;
  impact: string;
  help: string;
  helpUrl: string;
  nodes: { target: string; failure: string }[];
};

async function main() {
  let server: ChildProcess | undefined;
  let browser: Browser | undefined;

  try {
    if (!(await reachable(BASE))) {
      console.log(`Starting a production server at ${BASE} …`);
      server = await startServer();
    } else {
      console.log(`Using the server already at ${BASE}.`);
    }

    browser = await chromium.launch();
    const context = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      // Honour the site's reduced-motion handling rather than auditing
      // an animation state no user with this preference will ever see.
      reducedMotion: "reduce",
    });

    const findings: Finding[] = [];

    for (const route of ROUTES) {
      const page = await context.newPage();
      const res = await page.goto(`${BASE}${route}`, {
        waitUntil: "networkidle",
      });
      // The 404 route is meant to 404; anything else must not.
      const status = res?.status() ?? 0;
      const expect404 = route === "/not-a-real-page";
      if (expect404 ? status !== 404 : status >= 400) {
        console.error(`  ${route} returned ${status}`);
        process.exitCode = 1;
      }

      const { violations } = await new AxeBuilder({ page })
        .withTags(TAGS)
        .analyze();

      for (const v of violations) {
        findings.push({
          route,
          id: v.id,
          impact: v.impact ?? "unknown",
          help: v.help,
          helpUrl: v.helpUrl,
          nodes: v.nodes.map((n) => ({
            target: n.target.join(" "),
            failure: n.failureSummary?.replace(/\s+/g, " ").trim() ?? "",
          })),
        });
      }

      const n = violations.length;
      console.log(`  ${n === 0 ? "ok  " : "FAIL"}  ${route}${n ? `  (${n})` : ""}`);
      await page.close();
    }

    console.log("");
    if (findings.length === 0) {
      console.log(
        `No WCAG 2.2 AA violations across ${ROUTES.length} routes at 1280px.`,
      );
      return;
    }

    console.log(`${findings.length} violation group(s):\n`);
    for (const f of findings) {
      console.log(`${f.route}  [${f.impact}]  ${f.id}`);
      console.log(`  ${f.help}`);
      console.log(`  ${f.helpUrl}`);
      for (const node of f.nodes.slice(0, 5)) {
        console.log(`    ${node.target}`);
        if (node.failure) console.log(`      ${node.failure}`);
      }
      if (f.nodes.length > 5) {
        console.log(`    … and ${f.nodes.length - 5} more element(s)`);
      }
      console.log("");
    }
    process.exitCode = 1;
  } finally {
    await browser?.close();
    server?.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
