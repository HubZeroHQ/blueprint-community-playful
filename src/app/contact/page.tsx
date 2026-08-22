import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { site, siteAddressLine } from "@/config/site";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "How to reach Commonry - general questions, moderation reports, and press. Every route goes to a person, and moderation reports are prioritized.",
  canonical: "/contact",
  keywords: ["contact Commonry", "moderation report", "support"],
});

const routes = [
  {
    title: "General questions",
    body: "Starting a community, listing a gathering, or anything about how the directory works. Answered within two working days.",
    email: site.contact.email,
    accent: "--color-grape",
  },
  {
    title: "Moderation and reports",
    body: "Anything that crosses between communities, or that you would rather not raise with an organizer. Read by a person, and prioritized over everything else.",
    email: site.contact.moderation,
    accent: "--color-blush",
  },
  {
    title: "Press and partner venues",
    body: "Venues, libraries, and studios interested in hosting gatherings, and anyone writing about the platform.",
    email: site.contact.press,
    accent: "--color-lagoon",
  },
];

export default function ContactPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Contact"
        title="Three ways in, all of them a person"
        description="Commonry is small enough that there is no ticket queue. Pick the closest match and you will reach whoever actually handles it."
        trail={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <Section spacing="flush">
        <Container>
          <ul className="grid gap-6 lg:grid-cols-3">
            {routes.map((route) => (
              <li
                key={route.email}
                style={{ ["--topic" as string]: `var(${route.accent})` }}
                className="flex flex-col rounded-2xl border border-edge bg-surface p-6 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-12 rounded-pill bg-[var(--topic)]"
                />

                <h2 className="mt-5 font-display text-xl font-semibold">
                  {route.title}
                </h2>

                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">
                  {route.body}
                </p>

                <a
                  href={`mailto:${route.email}`}
                  className="mt-6 inline-block font-semibold break-words underline decoration-[var(--topic)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--topic-text)]"
                >
                  {route.email}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-6 rounded-2xl border border-edge bg-surface p-6 sm:p-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-xl font-semibold">By phone</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">
                {site.contact.hours}. Outside those hours, email is faster.
              </p>
              <a
                href={`tel:${site.contact.phoneHref}`}
                className="mt-4 inline-block font-display text-2xl font-semibold underline decoration-grape decoration-2 underline-offset-4"
              >
                {site.contact.phone}
              </a>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold">By post</h2>
              <address className="mt-3 leading-relaxed text-ink-soft not-italic">
                {site.name}
                <br />
                {site.contact.address.street}
                <br />
                {site.contact.address.district}
                <br />
                {site.contact.address.city} {site.contact.address.postalCode}
              </address>
            </div>
          </div>

          {/* Honest about the absence of a form rather than shipping one that
              silently discards what it collects. */}
          <div className="mt-10 rounded-2xl border-2 border-dashed border-edge-strong bg-paper p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold">
              Why there is no contact form here
            </h2>

            <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">
              This site is a HubZero Blueprint demonstration with no backend, so
              a form would have nowhere to send what you typed. Rather than
              collect a message and quietly drop it, the addresses above open
              your own email client - which is also the version that works
              without an account.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/about" variant="outline">
                More about this demonstration
              </ButtonLink>
              <a
                href={`mailto:${site.contact.email}`}
                className="inline-flex h-11 items-center justify-center rounded-pill bg-grape px-5 font-semibold text-white shadow-lift transition-[transform,background-color,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:bg-grape-deep hover:shadow-lift-hover motion-reduce:transform-none"
              >
                Email {site.name}
              </a>
            </div>

            <p className="mt-6 border-t border-edge pt-5 text-sm text-ink-faint">
              {siteAddressLine} is a fictional address, as is every other detail
              on this site.
            </p>
          </div>
        </Container>
      </Section>
    </Page>
  );
}
