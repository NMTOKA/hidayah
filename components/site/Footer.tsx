import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { nav, legalNav, utilityNav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-jade-900 text-sand-50">
      <Container width="wide">
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="reversed" />
            <p className="mt-5 max-w-xs text-jade-100">{site.positioning}</p>
            <p className="mt-5">
              <a
                href={site.phoneHref}
                className="text-lg font-semibold text-sand-50"
              >
                {site.phone}
              </a>
            </p>
            <p className="mt-2">
              <a
                href={`mailto:${site.email}`}
                className="font-semibold break-all text-sand-50"
              >
                {site.email}
              </a>
            </p>
          </div>

          {/* Primary sections, split across two columns */}
          {[nav.slice(0, 2), nav.slice(2, 5)].map((group, i) => (
            <nav key={i} aria-label={`Footer navigation ${i + 1}`}>
              <ul className="m-0 list-none space-y-6 p-0">
                {group.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-semibold text-sand-50 no-underline"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <ul className="m-0 mt-2 list-none space-y-1 p-0">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              className="text-sm text-jade-100 no-underline hover:underline"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Footer utilities">
            <ul className="m-0 list-none space-y-2 p-0">
              {[...utilityNav, ...legalNav].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-jade-100 no-underline hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Acknowledgement of Country — standard practice for an
            Australian care provider, and expected by government clients. */}
        <div className="border-t border-white/15 py-8">
          <p className="prose-measure text-sm text-jade-100">
            Hidayah Care Australia acknowledges the Traditional Custodians of the lands
            on which we work and live, and pays respect to Elders past and present. We welcome
            people of every faith, culture, language, ability, gender and sexuality.
          </p>
          {/* States the associated provider relationship, which is accurate
              today. Licensing status is deliberately omitted until the
              Labour Hire Authority confirms whether it applies. */}
          <p className="mt-4 text-sm text-jade-100">
            {site.associatedProviderStatement}
            {site.labourHireLicence
              ? ` Victorian labour hire licence ${site.labourHireLicence}.`
              : ""}
          </p>
          <p className="mt-4 text-sm text-jade-100">
            {/* The ABN is shown against the registered legal entity, not the
                trading name — they currently differ. See the README. */}
            {site.legalEntity} · ABN {site.abn} · © {new Date().getFullYear()}
          </p>
        </div>
      </Container>
    </footer>
  );
}
