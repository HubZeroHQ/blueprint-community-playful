import Link from "next/link";

import { StatGrid } from "@/components/community/Stat";
import { CommonryIllustration } from "@/components/brand/CommonryIllustration";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader, SectionHeading } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { JsonLd } from "@/components/shared/JsonLd";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { site, siteAddressLine } from "@/config/site";
import {
  directorySnapshot,
  directoryTotals,
  faqs,
  requireCommunity,
  requireMember,
  stories,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { faqJsonLd } from "@/seo/schema";
import { formatDate } from "@/utils/datetime";

export const metadata = createMetadata({
  title: "About",
  description:
    "Commonry is a directory and organizing tool for local interest communities. It does not run the groups - the organizers do. Here is how it works and who it is for.",
  canonical: "/about",
  keywords: ["about Commonry", "how it works", "community platform"],
});

const principles = [
  {
    title: "Groups belong to their members",
    body: "Commonry does not moderate a community’s day-to-day conversation, choose its topics, or set its rules. Organizers do that, within the platform guidelines. The tool should make the boring parts easier and then leave the room.",
  },
  {
    title: "Publish the practicalities",
    body: "The reason people do not attend is almost never interest. It is not knowing where to stand, what it costs, what to bring, or when it ends. Every listing on Commonry answers all four.",
  },
  {
    title: "A small commitment is a complete one",
    body: "Coming to one thing counts. Groups that treat a missed month as a failure lose people permanently, so nothing on Commonry chases attendance.",
  },
  {
    title: "Growth is not the measure",
    body: "The number worth watching is how many members come back, not how many joined. Several of the healthiest communities here have deliberately capped their gatherings.",
  },
];

const timeline = [
  {
    year: "2019",
    title: "Four groups and a spreadsheet",
    body: "Commonry began as a shared calendar for four Marrowfield groups who kept double-booking the same community hall.",
  },
  {
    year: "2021",
    title: "Organizer tools",
    body: "Scheduling, listings, and the first version of the community guidelines, written with organizers rather than for them.",
  },
  {
    year: "2023",
    title: "Discussions opened up",
    body: "Threads became readable without an account, which turned out to be how most members find a group in the first place.",
  },
  {
    year: "2026",
    title: `${directoryTotals.communities} communities`,
    body: `Now covering ${directoryTotals.neighborhoods} districts, with ${directoryTotals.upcomingEvents} gatherings on the calendar this season.`,
  },
];

export default function AboutPage() {
  const lucia = requireMember("lucia-brant");
  const arun = requireMember("arun-desai");

  return (
    <Page>
      <JsonLd data={faqJsonLd(faqs)} />

      <PageHeader
        eyebrow="About"
        title="A directory for groups that already work"
        description="Commonry is not a social network and it does not run any of the communities listed on it. It is the place those groups publish who they are, when they meet, and what happens when you show up."
        trail={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      <Section spacing="flush">
        <Container>
          <CommonryIllustration
            name="shared-interests"
            alt="Separate paths and interests overlap into shared circles, then branch into small fictional communities."
            sizes="(min-width: 1280px) 1248px, 100vw"
            className="mb-12"
            imageClassName="aspect-video object-cover"
          />
          <StatGrid
            className="border-y border-edge py-10"
            items={[
              {
                value: String(directoryTotals.communities),
                label: "Communities",
              },
              {
                value: directoryTotals.members.toLocaleString("en-US"),
                label: "Memberships",
              },
              {
                value: String(site.founded),
                label: "Founded",
              },
              {
                value: String(directoryTotals.neighborhoods),
                label: "Districts covered",
              },
            ]}
          />
        </Container>
      </Section>

      {/* -- Principles ---------------------------------------------------- */}
      <Section spacing="flush">
        <Container>
          <SectionHeading
            eyebrow="What we believe"
            title="Four positions that shape everything else"
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {principles.map((principle) => (
              <li
                key={principle.title}
                className="rounded-2xl border border-edge bg-surface p-6 sm:p-8"
              >
                <h3 className="font-display text-xl font-semibold">
                  {principle.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  {principle.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* -- History ------------------------------------------------------- */}
      <Section className="bg-surface">
        <Container>
          <SectionHeading
            eyebrow="How we got here"
            title="Seven years, mostly spent removing things"
          />

          <ol className="mt-10 space-y-8 border-l-2 border-edge pl-6 sm:pl-8">
            {timeline.map((entry) => (
              <li key={entry.year} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[calc(1.5rem+5px)] h-2.5 w-2.5 rounded-full bg-grape sm:-left-[calc(2rem+5px)]"
                />
                <p className="font-display text-sm font-semibold tracking-wide text-grape uppercase">
                  {entry.year}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold">
                  {entry.title}
                </h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
                  {entry.body}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* -- People -------------------------------------------------------- */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Who you would deal with"
            title="Two people, and neither runs a community"
            description="Commonry is deliberately small. Its staff support organizers rather than communities, which is why neither of these profiles organizes a group."
          />

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {[lucia, arun].map((person) => (
              <li
                key={person.handle}
                className="rounded-2xl border border-edge bg-surface p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <Avatar name={person.name} seed={person.handle} size="lg" />

                  <div>
                    <h3 className="font-display text-xl font-semibold">
                      <Link
                        href={`/members/${person.handle}`}
                        className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-grape"
                      >
                        {person.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-ink-soft">{person.role}</p>
                  </div>
                </div>

                <p className="mt-5 leading-relaxed text-ink-soft">
                  {person.bio[0]}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* -- Stories ------------------------------------------------------- */}
      <Section className="bg-surface">
        <Container>
          <SectionHeading
            eyebrow="In members' words"
            title="What actually made the difference"
          />

          <div className="mt-10 space-y-6">
            {stories.map((story) => {
              const member = requireMember(story.memberHandle);
              const community = requireCommunity(story.communitySlug);

              return (
                <article
                  key={story.slug}
                  className="rounded-2xl border border-edge bg-paper p-6 sm:p-8"
                >
                  <h3 className="font-display text-xl font-semibold">
                    {story.title}
                  </h3>

                  <div className="mt-3 space-y-3 leading-relaxed text-ink-soft">
                    {story.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                  </div>

                  <p className="mt-5 text-sm text-ink-faint">
                    <Link
                      href={`/members/${member.handle}`}
                      className="font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-grape"
                    >
                      {member.name}
                    </Link>
                    {" · "}
                    <Link
                      href={`/communities/${community.slug}`}
                      className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-grape"
                    >
                      {community.name}
                    </Link>
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* -- FAQ ----------------------------------------------------------- */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Questions"
            title="What people ask before joining anything"
          />

          <dl className="mt-10 divide-y divide-edge border-y border-edge">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-6">
                <dt className="font-display text-lg font-semibold">
                  {faq.question}
                </dt>
                <dd className="mt-2 max-w-3xl leading-relaxed text-ink-soft">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* -- Honesty note --------------------------------------------------- */}
      <Section className="bg-surface">
        <Container>
          <div className="rounded-2xl border-2 border-dashed border-edge-strong bg-paper p-7 sm:p-10">
            <h2 className="font-display text-2xl font-semibold">
              How this demonstration works
            </h2>

            <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-ink-soft">
              <p>
                {site.name} is a fictional company, built as a HubZero Blueprint
                to demonstrate a community architecture in a playful design
                language. Marrowfield, its districts, every community, member,
                gathering, and thread on this site were written for the
                demonstration. None of them exist.
              </p>

              <p>
                Nothing here is connected to a backend. There are no accounts,
                no database, and nothing is stored. Every figure is part of a
                fixed directory snapshot dated{" "}
                {formatDate(directorySnapshot)}, which is why they never change.
                Join, RSVP, follow, and reply controls open a short note
                explaining what they would do in a real deployment instead of
                pretending to have done it.
              </p>

              <p>
                The search on this site filters records already sent to your
                browser. The contact page opens your own email client rather
                than collecting anything.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/guidelines" variant="outline">
                Community guidelines
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact
              </ButtonLink>
            </div>

            <p className="mt-7 border-t border-edge pt-5 text-sm text-ink-faint">
              A{" "}
              <a
                href={site.author.url}
                className="font-semibold underline decoration-grape decoration-2 underline-offset-4"
              >
                HubZero
              </a>{" "}
              Blueprint demonstration. Registered office in the fiction:{" "}
              {siteAddressLine}.
            </p>
          </div>
        </Container>
      </Section>
    </Page>
  );
}
