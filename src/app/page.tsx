import Link from "next/link";

import { CommonryIllustration } from "@/components/brand/CommonryIllustration";
import { CommunityCard } from "@/components/community/CommunityCard";
import { DiscussionCard } from "@/components/community/DiscussionCard";
import { EventCard } from "@/components/community/EventCard";
import { StatGrid } from "@/components/community/Stat";
import { CommonGround } from "@/components/home/CommonGround";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/shared/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/config/site";
import {
  communities,
  directorySnapshot,
  directoryTotals,
  discussionsByActivity,
  requireCommunity,
  requireMember,
  requireTopic,
  stories,
  topics,
  upcomingEvents,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { accentStyle } from "@/utils/accent";
import { cn } from "@/utils/cn";
import { formatDate } from "@/utils/datetime";

export const metadata = createMetadata({
  description: site.description,
  canonical: "/",
  keywords: [
    "local communities",
    "interest groups",
    "community events",
    "meetups",
    "discussion forums",
  ],
});

const howItWorks = [
  {
    title: "Start with one interest",
    body: "Not a profile, not a questionnaire. Pick the thing you would happily spend a Saturday on and see which groups already meet about it.",
  },
  {
    title: "Read before you commit",
    body: "Every community publishes what it actually does - the rituals, the cadence, the house rules - so you know what you are walking into before you give up an evening.",
  },
  {
    title: "Show up once",
    body: "Every listing says where to meet, what to bring, when it ends, and who to look for. Coming to one thing is a complete act of participation.",
  },
];

export default function HomePage() {
  const featured = communities.slice(0, 6);
  const nextEvents = upcomingEvents.slice(0, 3);
  const liveDiscussions = discussionsByActivity.slice(0, 3);

  return (
    <Page>
      {/* -- Hero ------------------------------------------------------- */}
      <section className="relative overflow-hidden pt-[calc(var(--header-height)+3rem)] pb-16 md:pb-24">
        <div
          aria-hidden="true"
          className="commonry-speckle pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-grape-wash blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 -right-24 h-80 w-80 rounded-full bg-tangerine-wash blur-3xl"
        />

        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-pill border border-edge bg-surface px-4 py-2 text-sm font-semibold shadow-lift">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-lagoon"
                />
                {directoryTotals.communities} communities across{" "}
                {site.contact.address.city}
              </p>

              <h1 className="mt-6 font-display text-[2.75rem] leading-[0.98] font-semibold tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl">
                Find your people,
                <br />
                <span className="text-grape">then go and meet them.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
                Commonry helps {site.contact.address.city}&rsquo;s interest groups
                say who they are, when they meet, and what happens when you show up.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/communities" size="lg">
                  Browse communities
                </ButtonLink>
                <ButtonLink href="/events" variant="outline" size="lg">
                  See what&rsquo;s on
                </ButtonLink>
              </div>

            </div>

            <CommonryIllustration
              name="common-ground-hero"
              alt="Six fictional neighbors gather around a shared table with books, bread, plants, pottery, photography, and electronics."
              priority
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="mx-auto w-full max-w-2xl rotate-[1deg]"
              imageClassName="aspect-[3/2] object-cover"
            />
          </div>
        </Container>
      </section>

      {/* -- Directory totals -------------------------------------------- */}
      <Section spacing="tight" className="border-y border-edge bg-surface">
        <Container>
          <StatGrid
            items={[
              {
                value: String(directoryTotals.communities),
                label: "Communities",
                detail: "Each run by its own members",
              },
              {
                value: directoryTotals.members.toLocaleString("en-US"),
                label: "Memberships",
                detail: "Across every group in the directory",
              },
              {
                value: String(directoryTotals.upcomingEvents),
                label: "Upcoming gatherings",
                detail: `Listed as of ${formatDate(directorySnapshot)}`,
              },
              {
                value: String(directoryTotals.neighborhoods),
                label: "Districts",
                detail: "From Portwell to Rill Harbor",
              },
            ]}
          />
        </Container>
      </Section>

      {/* -- Signature experience ---------------------------------------- */}
      <Section id="common-ground">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Common ground"
              title="Tell us what you are into. We will tell you who already meets about it."
              description="The hardest part of joining anything is knowing where to start. Pick up to three interests and the directory narrows to the groups that share them."
            />
          </Reveal>

          <Reveal className="mt-12">
            <CommonGround topics={topics} communities={communities} />
          </Reveal>
        </Container>
      </Section>

      {/* -- Featured communities ---------------------------------------- */}
      <Section className="bg-surface">
        <Container>
          <SectionHeading
            eyebrow="Communities"
            title="Thirteen groups, none of them the same"
            description="A ceramics club with one kiln. A running group that will not discuss your pace. A reading group that circulates the same annotated paperback."
            action={
              <ButtonLink href="/communities" variant="outline">
                See all {directoryTotals.communities}
              </ButtonLink>
            }
          />

          <Reveal className="mt-12">
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((community, index) => (
                <li
                  key={community.slug}
                  data-reveal-child
                  style={{ ["--reveal-index" as string]: index }}
                >
                  <CommunityCard community={community} />
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      {/* -- Upcoming events --------------------------------------------- */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="What’s on"
            title="The next three things happening"
            description="Every listing states the finish time, the cost, and what to bring - including when the answer is nothing."
            action={
              <ButtonLink href="/events" variant="outline">
                Full calendar
              </ButtonLink>
            }
          />

          <Reveal className="mt-12">
            <ul className="grid gap-6 lg:grid-cols-3">
              {nextEvents.map((event, index) => (
                <li
                  key={event.slug}
                  data-reveal-child
                  style={{ ["--reveal-index" as string]: index }}
                >
                  <EventCard event={event} />
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      {/* -- Discussions --------------------------------------------------- */}
      <Section className="bg-surface">
        <Container>
          <SectionHeading
            eyebrow="Conversations"
            title="What members are actually arguing about"
            description="Threads stay readable without an account, because the useful ones are the reason people find these groups at all."
            action={
              <ButtonLink href="/discussions" variant="outline">
                All discussions
              </ButtonLink>
            }
          />

          <Reveal className="mt-12">
            <ul className="grid gap-6 lg:grid-cols-3">
              {liveDiscussions.map((discussion, index) => (
                <li
                  key={discussion.slug}
                  data-reveal-child
                  style={{ ["--reveal-index" as string]: index }}
                >
                  <DiscussionCard discussion={discussion} />
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      {/* -- Member stories ------------------------------------------------ */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Why people stayed"
            title="Four members on the thing that made the difference"
          />

          <Reveal className="mt-12">
            <ul className="grid gap-6 md:grid-cols-2">
              {stories.map((story, index) => {
                const member = requireMember(story.memberHandle);
                const community = requireCommunity(story.communitySlug);
                const topic = requireTopic(community.topicSlug);

                return (
                  <li
                    key={story.slug}
                    data-reveal-child
                    style={{
                      ...accentStyle(topic.accent),
                      ["--reveal-index" as string]: index,
                    }}
                  >
                    <figure className="flex h-full flex-col rounded-2xl border border-edge bg-[var(--topic-wash)] p-6 sm:p-8">
                      <blockquote className="flex-1 font-display text-xl leading-snug font-semibold text-balance sm:text-2xl">
                        &ldquo;{story.quote}&rdquo;
                      </blockquote>

                      <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                        <Avatar name={member.name} seed={member.handle} />

                        <span className="text-sm">
                          <Link
                            href={`/members/${member.handle}`}
                            className="font-semibold underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-current"
                          >
                            {member.name}
                          </Link>
                          <span className="block text-ink-soft">
                            {community.name}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </Container>
      </Section>

      {/* -- How it works -------------------------------------------------- */}
      <Section className="bg-surface">
        <Container>
          <SectionHeading
            eyebrow="How Commonry works"
            title="Three steps, and the third one is the only hard part"
            action={
              <ButtonLink href="/about" variant="outline">
                More about Commonry
              </ButtonLink>
            }
          />

          <Reveal className="mt-12">
            <ol className="grid gap-6 md:grid-cols-2">
              {howItWorks.map((step, index) => (
                <li
                  key={step.title}
                  data-reveal-child
                  style={{ ["--reveal-index" as string]: index }}
                  className={cn(
                    "rounded-2xl border border-edge bg-paper p-6 sm:p-8",
                    index === 2 && "md:col-span-2 md:grid md:grid-cols-[auto_1fr] md:items-start md:gap-x-6"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-grape font-display text-lg font-semibold text-white"
                  >
                    {index + 1}
                  </span>

                  <h3 className={cn("mt-5 font-display text-xl font-semibold", index === 2 && "md:mt-1")}>
                    {step.title}
                  </h3>

                  <p className={cn("mt-2.5 leading-relaxed text-ink-soft", index === 2 && "md:col-start-2")}>
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </Section>
    </Page>
  );
}
