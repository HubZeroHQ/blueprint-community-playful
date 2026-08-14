import { EventCard } from "@/components/community/EventCard";
import { CommonryIllustration } from "@/components/brand/CommonryIllustration";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader, SectionHeading } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { directorySnapshot, pastEvents, upcomingEvents } from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { formatDate, parseDateParts } from "@/utils/datetime";

export const metadata = createMetadata({
  title: "Events",
  description:
    "Every gathering coming up on Commonry — workshops, walks, swaps, and listening nights across Marrowfield, each with what to bring and when it finishes.",
  canonical: "/events",
  keywords: ["community events", "meetups", "workshops", "local events"],
});

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Groups the calendar by month so a long list reads as a schedule. */
function groupByMonth(events: typeof upcomingEvents) {
  const groups = new Map<string, typeof upcomingEvents>();

  for (const event of events) {
    const { year, month } = parseDateParts(event.start);
    const key = `${MONTHS[month - 1]} ${year}`;

    groups.set(key, [...(groups.get(key) ?? []), event]);
  }

  return [...groups.entries()];
}

export default function EventsPage() {
  const months = groupByMonth(upcomingEvents);

  return (
    <Page>
      <PageHeader
        eyebrow="What’s on"
        title="Gatherings across Marrowfield"
        description={`Everything on the calendar as of ${formatDate(directorySnapshot)}. Every listing states the finish time, the cost, and what to bring — including when the answer is nothing.`}
        trail={[
          { label: "Home", href: "/" },
          { label: "Events", href: "/events" },
        ]}
        visual={
          <CommonryIllustration
            name="local-gathering"
            alt="Eight fictional neighbors gather in a small room while a member demonstrates a handmade mobile."
            sizes="(min-width: 768px) 38vw, 100vw"
            imageClassName="aspect-video object-cover"
          />
        }
      />

      <Section spacing="flush">
        <Container>
          {upcomingEvents.length === 0 ? (
            <EmptyState
              title="Nothing on the calendar"
              description="No community has posted an upcoming gathering. Communities publish their next date after each meeting, so this rarely stays empty for long."
              action={
                <ButtonLink href="/communities">Browse communities</ButtonLink>
              }
            />
          ) : (
            <div className="space-y-16">
              {months.map(([month, monthEvents]) => (
                <section key={month} aria-labelledby={`month-${month}`}>
                  <h2
                    id={`month-${month}`}
                    className="font-display text-2xl font-semibold tracking-[-0.01em]"
                  >
                    {month}
                    <span className="ml-3 text-base font-normal text-ink-faint">
                      {monthEvents.length}{" "}
                      {monthEvents.length === 1 ? "gathering" : "gatherings"}
                    </span>
                  </h2>

                  <ul className="mt-6 grid gap-6 lg:grid-cols-2">
                    {monthEvents.map((event) => (
                      <li key={event.slug}>
                        <EventCard event={event} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </Container>
      </Section>

      {pastEvents.length > 0 ? (
        <Section className="bg-surface">
          <Container>
            <SectionHeading
              eyebrow="Event history"
              title="Recently gathered"
              description="What these communities have already done together. Attendance figures are the ones organizers recorded on the day."
            />

            <ul className="mt-10 grid gap-6 lg:grid-cols-2">
              {pastEvents.map((event) => (
                <li key={event.slug}>
                  <EventCard event={event} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </Page>
  );
}
