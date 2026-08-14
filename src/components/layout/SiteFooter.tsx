import Link from "next/link";

import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/layout/Container";
import { footerNavigation } from "@/config/navigation";
import { site, siteAddressLine } from "@/config/site";
import { directorySnapshot } from "@/content";
import { formatDate } from "@/utils/datetime";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-edge bg-paper-deep">
      <Container className="py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
          <div>
            <Logo />

            <p className="mt-4 max-w-sm text-ink-soft">
              {site.tagline} Commonry helps local groups publish who they are,
              when they meet, and what happens when you show up.
            </p>

            <address className="mt-6 space-y-1 text-sm not-italic text-ink-soft">
              <p>{siteAddressLine}</p>
              <p>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="underline decoration-grape decoration-2 underline-offset-4 hover:text-ink"
                >
                  {site.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="underline decoration-grape decoration-2 underline-offset-4 hover:text-ink"
                >
                  {site.contact.phone}
                </a>
              </p>
            </address>
          </div>

          <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-3">
            {footerNavigation.map((group) => (
              <div key={group.title}>
                <h2 className="font-display text-sm font-semibold tracking-wide text-ink-faint uppercase">
                  {group.title}
                </h2>

                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-block text-ink-soft transition-transform duration-[var(--duration-fast)] ease-[var(--ease-spring)] hover:translate-x-1 hover:text-ink motion-reduce:transform-none"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-edge-strong pt-8 text-sm text-ink-soft md:flex-row md:items-center md:justify-between">
          <p>
            © {site.founded}–2026 {site.name}. Directory snapshot of{" "}
            {formatDate(directorySnapshot)}.
          </p>

          <p>
            A{" "}
            <a
              href={site.author.url}
              className="font-semibold underline decoration-grape decoration-2 underline-offset-4 hover:text-ink"
            >
              HubZero
            </a>{" "}
            Blueprint demonstration. {site.name} is a fictional company.
          </p>
        </div>
      </Container>
    </footer>
  );
}
