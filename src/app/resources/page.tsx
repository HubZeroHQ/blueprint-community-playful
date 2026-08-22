import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader, SectionHeading } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { resources } from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { accentOrder, accentStyle } from "@/utils/accent";

export const metadata = createMetadata({
  title: "Organizer resources",
  description:
    "Practical material for people running a community - surviving a second year, running a critique, making a gathering people can actually attend, and winding one down well.",
  canonical: "/resources",
  keywords: [
    "community organizer resources",
    "running a community",
    "event planning",
    "moderation",
  ],
});

export default function ResourcesPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Resources"
        title="For the people doing the organizing"
        description="Everything here came out of watching communities on Commonry succeed and fail at the same things. It is written for organizers, and it is free to copy."
        trail={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
        ]}
      />

      <Section spacing="flush">
        <Container>
          <ul className="grid gap-6 lg:grid-cols-2">
            {resources.map((resource, index) => (
              <li
                key={resource.slug}
                id={resource.slug}
                style={accentStyle(accentOrder[index % accentOrder.length])}
                className="scroll-mt-32 rounded-2xl border border-edge bg-surface p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Chip>{resource.kind}</Chip>
                  <span className="text-sm text-ink-faint">
                    {resource.readingTime}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl leading-snug font-semibold tracking-[-0.01em] text-balance">
                  {resource.title}
                </h2>

                <p className="mt-3 leading-relaxed text-ink-soft">
                  {resource.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-edge pt-5">
                  {resource.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--topic)]"
                      />
                      <span className="leading-relaxed text-ink-soft">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="bg-surface">
        <Container>
          <div className="rounded-2xl border border-edge bg-grape-wash p-7 sm:p-10">
            <SectionHeading
              title="Thinking about starting something?"
              description="Read the second-year guide before you announce anything. Starting a group is easy; the part that needs planning happens around month fourteen."
              action={
                <ButtonLink href="/contact">Talk to us first</ButtonLink>
              }
            />
          </div>
        </Container>
      </Section>
    </Page>
  );
}
