import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { AboriginalFlag } from "@/components/site/AboriginalFlag";
import { nav, legalNav, utilityNav, site } from "@/lib/site";

export function Footer() {
  return (
    /* The CTA band above is navy too, so without a rule the two run
       together into one slab and the footer loses its edge. */
    <footer className="mt-auto border-t border-white/15 bg-navy-900 text-sand-50">
      <Container width="wide">
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="reversed" />
            <p className="mt-5 max-w-xs text-navy-100">{site.positioning}</p>
            <p className="mt-5">
              <a
                href={site.emailHref}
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
                              className="text-sm text-navy-100 no-underline hover:underline"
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
                    className="text-navy-100 no-underline hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Acknowledgement of Country — standard practice for an
            Australian care provider, and expected by government clients.
            Wording supplied by the directors (18 Sep 2026). The flag has a
            faint outline so its black half stays distinct on navy-900. */}
        <div className="border-t border-white/15 py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <AboriginalFlag className="h-10 w-auto shrink-0 rounded-sm ring-1 ring-white/30" />
            <p className="prose-measure m-0 text-sm text-navy-100">
              Hidayah Care Australia acknowledges the Traditional Owners of Country
              throughout Australia, and their continuing connection to land, sea and
              community. We pay our respects to them and their cultures, and to Elders
              both past and present.
            </p>
          </div>
          <p className="prose-measure mt-4 text-sm text-navy-100">
            We welcome people of every faith, culture, language, ability, gender and
            sexuality.
          </p>
          {/* States the delivery model, which is accurate today. Licensing
              status is deliberately omitted until the Labour Hire Authority
              confirms whether it applies. */}
          <p className="mt-4 text-sm text-navy-100">
            {site.deliveryModelStatement}
            {site.labourHireLicence
              ? ` Victorian labour hire licence ${site.labourHireLicence}.`
              : ""}
            {/* Never imply registration we do not hold — a provider checking
                the NDIS register will find nothing. Says "applied" until the
                Commission grants it; see `site.ndisRegistration`. */}
            {site.ndisRegistration === "registered" && site.ndisRegistrationNumber
              ? ` NDIS provider registration ${site.ndisRegistrationNumber}.`
              : site.ndisRegistration === "applied"
                ? " Our NDIS provider registration application is with the NDIS Quality and Safeguards Commission."
                : ""}
          </p>
          <p className="mt-4 text-sm text-navy-100">
            {/* The ABN is shown against the registered legal entity, not the
                trading name — they currently differ. See the README. */}
            {site.legalEntity} · ABN {site.abn} · © {new Date().getFullYear()}
          </p>
        </div>
      </Container>
    </footer>
  );
}
