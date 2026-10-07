"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { nav, site } from "@/lib/site";

export function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTop, setMobileTop] = useState(0);
  const headerRef = useRef<HTMLElement>(null);

  /* The mobile menu is a fixed panel from the bottom of the header to the
     bottom of the screen, scrolling on its own. It used to sit inside the
     sticky header, so once the menu was taller than the screen its lower
     items were unreachable and a swipe scrolled the page behind instead.
     While it is open the page underneath is locked, and the panel's top is
     re-measured on resize because the utility bar wraps on narrow screens. */
  useEffect(() => {
    if (!mobileOpen) return;
    function place() {
      if (headerRef.current) setMobileTop(headerRef.current.getBoundingClientRect().bottom);
    }
    function onResize() {
      if (window.matchMedia("(min-width: 80rem)").matches) setMobileOpen(false);
      else place();
    }
    place();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  // Escape closes any open menu, and clicking outside closes desktop dropdowns.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-sand-200 bg-sand-50"
    >
      {/* Utility bar — the direct contact route stays visible at every
          breakpoint. Email, because the site publishes no phone number. */}
      <div className="bg-jade-900 text-sand-50">
        <Container width="wide">
          <div className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
            <p className="m-0">Aged care &amp; NDIS support in Melbourne&apos;s north</p>
            <a
              href={site.emailHref}
              className="inline-flex min-h-[var(--tap-min)] items-center font-semibold text-sand-50 underline underline-offset-4"
            >
              Email {site.email}
            </a>
          </div>
        </Container>
      </div>

      <Container width="wide">
        <div className="flex items-center justify-between gap-4 py-4">
          <Link href="/" className="no-underline" aria-label={`${site.name} — home`}>
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="m-0 flex list-none items-center gap-1 p-0">
              {nav.map((item) => (
                <li key={item.href} className="relative">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={openMenu === item.href}
                        aria-controls={`menu-${item.label.replace(/\W/g, "")}`}
                        onClick={() =>
                          setOpenMenu(openMenu === item.href ? null : item.href)
                        }
                        className="min-h-[var(--tap-min)] rounded-button px-3 py-2 text-sm font-semibold text-ink-900 hover:bg-jade-100"
                      >
                        {item.label}
                        <span aria-hidden="true" className="ml-1 text-[0.7em]">
                          ▼
                        </span>
                      </button>
                      {openMenu === item.href && (
                        <ul
                          id={`menu-${item.label.replace(/\W/g, "")}`}
                          className="absolute left-0 top-full z-50 m-0 w-80 list-none rounded-card border border-sand-200 bg-sand-50 p-2 shadow-card"
                        >
                          <li>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-button px-3 py-3 font-semibold no-underline hover:bg-jade-100"
                            >
                              {item.label} overview
                            </Link>
                          </li>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setOpenMenu(null)}
                                className="block rounded-button px-3 py-3 no-underline hover:bg-jade-100"
                              >
                                <span className="block font-semibold text-ink-900">
                                  {child.label}
                                </span>
                                {child.description && (
                                  <span className="mt-0.5 block text-sm text-ink-600">
                                    {child.description}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex min-h-[var(--tap-min)] items-center rounded-button px-3 py-2 text-sm font-semibold text-ink-900 no-underline hover:bg-jade-100"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden xl:block">
            <ButtonLink href="/contact">Discuss a partnership</ButtonLink>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="min-h-[var(--tap-min)] rounded-button border border-jade-700 px-4 py-2 font-semibold text-jade-700 xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </Container>

      {/* Mobile navigation — plain nested list, no custom widget.
          Works with a screen reader and with JS disabled after hydration.
          Fixed and independently scrollable — see the effect above. */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Main (mobile)"
          style={{ top: mobileTop }}
          className="fixed inset-x-0 bottom-0 overflow-y-auto overscroll-contain border-t border-sand-200 bg-sand-50 xl:hidden"
        >
          <Container>
            <ul className="m-0 list-none p-0 py-4">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-sand-200 py-2 last:border-0">
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[var(--tap-min)] items-center font-semibold text-ink-900 no-underline"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="m-0 list-none p-0 pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex min-h-[var(--tap-min)] items-center text-ink-600 no-underline"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="pb-6">
              <ButtonLink href="/contact" className="w-full">
                Discuss a partnership
              </ButtonLink>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
