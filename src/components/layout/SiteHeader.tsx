"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { navigation } from "@/config/navigation";
import { site } from "@/config/site";
import { cn } from "@/utils/cn";
import { isActivePath } from "@/utils/navigation";

/**
 * Commonry's floating navigation.
 *
 * Two appearance states, each derived independently rather than from each
 * other: `resting` (the bar sits on the page, unbordered) and `raised` (the
 * visitor has scrolled, so the bar gains a surface and a tinted shadow). The
 * mobile drawer is a third, separate state and is never inferred from scroll.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [raised, setRaised] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* Navigating from inside the drawer closes it. Doing this on the link
     itself, rather than in an effect watching the pathname, keeps the drawer
     a plain piece of state instead of something derived from the route. */
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setRaised(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the drawer is open the page behind it must not scroll.
  useEffect(() => {
    if (!menuOpen) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-[var(--z-fixed)] px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex max-w-[var(--container-width)] items-center gap-3 rounded-pill",
          "px-3 py-2 transition-[background-color,box-shadow,border-color]",
          "duration-[var(--duration-normal)] ease-[var(--ease-soft)]",
          raised || menuOpen
            ? "border border-edge bg-surface/95 shadow-lift backdrop-blur-md"
            : "border border-transparent bg-transparent"
        )}
      >
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="group shrink-0 rounded-pill px-1 py-1"
        >
          <Logo
            decorative
            markClassName="motion-safe:group-hover:animate-[commonry-wiggle_600ms_var(--ease-spring)]"
          />
        </Link>

        <ul className="ml-2 hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center rounded-pill px-3.5 py-2",
                    "text-[0.95rem] font-semibold transition-colors",
                    "duration-[var(--duration-fast)]",
                    active
                      ? "bg-grape-wash text-grape-deep"
                      : "text-ink-soft hover:bg-paper-deep hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <ButtonLink
            href="/search"
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <SearchIcon />
            Search
          </ButtonLink>

          <ButtonLink href="/communities" size="sm" className="hidden sm:inline-flex">
            Find a community
          </ButtonLink>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full",
              "border-2 border-edge-strong bg-surface text-ink lg:hidden",
              "transition-transform duration-[var(--duration-fast)]",
              "ease-[var(--ease-spring)] active:scale-95"
            )}
          >
            <span className="sr-only">
              {menuOpen ? "Close menu" : "Open menu"}
            </span>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer. Composed for a thumb: large targets, each item
          carrying the description that the desktop bar has no room for. */}
      <div
        id="site-menu"
        hidden={!menuOpen}
        className={cn(
          "mx-auto mt-2 max-w-[var(--container-width)] overflow-hidden rounded-2xl",
          "border border-edge bg-surface shadow-lift-hover lg:hidden"
        )}
      >
        <ul className="divide-y divide-edge">
          {navigation.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                  className={cn(
                    "flex flex-col gap-0.5 px-5 py-4 transition-colors",
                    active ? "bg-grape-wash" : "hover:bg-paper"
                  )}
                >
                  <span className="font-display text-lg font-semibold">
                    {item.label}
                  </span>
                  <span className="text-sm text-ink-soft">
                    {item.description}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-2 border-t border-edge bg-paper p-4 sm:flex-row">
          <ButtonLink
            href="/communities"
            onClick={closeMenu}
            className="w-full sm:flex-1"
          >
            Find a community
          </ButtonLink>
          <ButtonLink
            href="/search"
            variant="outline"
            onClick={closeMenu}
            className="w-full sm:flex-1"
          >
            Search Commonry
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4 4" />
    </svg>
  );
}
