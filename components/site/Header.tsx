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
  const closeTimer = useRef<number | null>(null);

  /* Desktop dropdowns open on hover as well as on click.
     Click alone left a menu stranded open once the pointer moved away, which
     is what everyone expects to dismiss it.

     Hover is additive, never the only way in: the button still toggles on
     click and on Enter, so keyboard and touch are unaffected. Guarded on
     `(hover: hover) and (pointer: fine)` because a touch device reports a
     synthetic hover on tap, which would fight the click. The small close
     delay forgives a diagonal sweep across the menu's edge, and a menu with
     keyboard focus inside it is never closed by the pointer leaving. */
  const hoverCapable = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  function hoverOpen(href: string) {
    if (!hoverCapable()) return;
    cancelClose();
    setOpenMenu(href);
  }

  function hoverClose(href: string, menuId: string) {
    if (!hoverCapable()) return;
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      const menu = document.getElementById(menuId);
      if (menu && menu.contains(document.activeElement)) return;
      setOpenMenu((current) => (current === href ? null : current));
    }, 150);
  }

  useEffect(() => cancelClose, []);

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
      /* Translucent while scrolling, so the page reads as one surface
       moving under the nav rather than two stacked panels. The
       fallback is the solid sand, for browsers without backdrop-filter
       and for forced-colours mode. */
    className="sticky top-0 z-50 border-b border-sand-200 bg-sand-50 supports-[backdrop-filter]:bg-sand-50/85 supports-[backdrop-filter]:backdrop-blur-md"
    >
      {/* Utility bar — the direct contact route stays visible at every
          breakpoint. Email, because the site publishes no phone number. */}
      <div className="bg-navy-900 text-sand-50">
        <Container width="wide">
          <div className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
            <p className="m-0">NDIS support in Melbourne&apos;s north</p>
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
          {/* No aria-label: the wordmark inside is the name, and an
              aria-label would replace it rather than extend it. The
              destination is added as text only a screen reader reads,
              so the accessible name still contains what is visible. */}
          <Link href="/" className="no-underline">
            <Logo priority />
            <span className="sr-only"> — home</span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="m-0 flex list-none items-center gap-1 p-0">
              {nav.map((item) => {
                const menuId = `menu-${item.label.replace(/\W/g, "")}`;
                return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={item.children ? () => hoverOpen(item.href) : undefined}
                  onMouseLeave={
                    item.children ? () => hoverClose(item.href, menuId) : undefined
                  }
                  onBlur={
                    item.children
                      ? (e) => {
                          // Keyboard focus leaving the item closes it too.
                          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                            setOpenMenu((c) => (c === item.href ? null : c));
                          }
                        }
                      : undefined
                  }
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={openMenu === item.href}
                        aria-controls={menuId}
                        onClick={() => {
                          cancelClose();
                          setOpenMenu(openMenu === item.href ? null : item.href);
                        }}
                        className="min-h-[var(--tap-min)] rounded-button px-3 py-2 text-sm font-semibold text-ink-900 hover:bg-navy-50"
                      >
                        {item.label}
                        <span aria-hidden="true" className="ml-1 text-[0.7em]">
                          ▼
                        </span>
                      </button>
                      {openMenu === item.href && (
                        <ul
                          id={menuId}
                          className="absolute left-0 top-full z-50 m-0 w-80 list-none rounded-card border border-sand-200 bg-sand-50 p-2 shadow-card"
                        >
                          <li>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-button px-3 py-3 font-semibold no-underline hover:bg-navy-50"
                            >
                              {item.label} overview
                            </Link>
                          </li>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setOpenMenu(null)}
                                className="block rounded-button px-3 py-3 no-underline hover:bg-navy-50"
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
                      className="flex min-h-[var(--tap-min)] items-center rounded-button px-3 py-2 text-sm font-semibold text-ink-900 no-underline hover:bg-navy-50"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden xl:block">
            <ButtonLink href="/contact">Discuss a partnership</ButtonLink>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="min-h-[var(--tap-min)] rounded-button border border-navy-700/35 px-4 py-2 font-semibold text-navy-700 transition-colors hover:border-navy-700 hover:bg-navy-50 xl:hidden"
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
