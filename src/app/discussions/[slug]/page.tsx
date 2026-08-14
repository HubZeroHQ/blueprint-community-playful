import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { DiscussionCard } from "@/components/community/DiscussionCard";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader, SectionHeading } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { JsonLd } from "@/components/shared/JsonLd";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { DemoAction } from "@/components/ui/DemoAction";
import {
  directorySnapshot,
  discussions,
  discussionsForCommunity,
  getDiscussion,
  requireCommunity,
  requireMember,
  requireTopic,
} from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { discussionJsonLd } from "@/seo/schema";
import { accentStyle } from "@/utils/accent";
import { formatDate, formatRelative } from "@/utils/datetime";

interface DiscussionPageProps {
  params: Promise<{ slug: string }>;
}

/*
 * The directory is a fixed snapshot, so every valid address is known at build
 * time. Closing dynamic params means an unknown slug is answered with a real
 * 404 status by the server, rather than being rendered on demand and cached —
 * which serves the not-found page under a misleading 200.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return discussions.map((discussion) => ({ slug: discussion.slug }));
}

export async function generateMetadata({
  params,
}: DiscussionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const discussion = getDiscussion(slug);

  if (!discussion) {
    return createMetadata({
      title: "Discussion not found",
      description:
        "This thread is not on Commonry. It may have been moved to another community or archived.",
      noIndex: true,
    });
  }

  const community = requireCommunity(discussion.communitySlug);

  return createMetadata({
    title: discussion.title,
    description: discussion.excerpt,
    canonical: `/discussions/${discussion.slug}`,
    keywords: [community.name, "discussion", "community advice"],
  });
}

export default async function DiscussionPage({ params }: DiscussionPageProps) {
  const { slug } = await params;
  const discussion = getDiscussion(slug);

  if (!discussion) notFound();

  const community = requireCommunity(discussion.communitySlug);
  const topic = requireTopic(community.topicSlug);
  const author = requireMember(discussion.authorHandle);
  const alsoInCommunity = discussionsForCommunity(community.slug).filter(
    (candidate) => candidate.slug !== discussion.slug
  );

  return (
    <Page style={accentStyle(topic.accent)}>
      <JsonLd data={discussionJsonLd(discussion)} />

      <PageHeader
        eyebrow={community.name}
        title={discussion.title}
        trail={[
          { label: "Home", href: "/" },
          { label: "Discussions", href: "/discussions" },
          { label: discussion.title, href: `/discussions/${discussion.slug}` },
        ]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/members/${author.handle}`}
            className="group flex items-center gap-3"
          >
            <Avatar name={author.name} seed={author.handle} />
            <span>
              <span className="block font-semibold underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-[var(--topic)]">
                {author.name}
              </span>
              <span className="block text-sm text-ink-soft">{author.role}</span>
            </span>
          </Link>

          <p className="text-sm text-ink-soft">
            Posted{" "}
            <time dateTime={discussion.postedAt.slice(0, 10)}>
              {formatDate(discussion.postedAt)}
            </time>
            {" · "}
            {discussion.replies.length}{" "}
            {discussion.replies.length === 1 ? "reply" : "replies"}
          </p>
        </div>
      </PageHeader>

      <Section spacing="flush">
        <Container size="text">
            <article className="space-y-5 text-lg leading-relaxed">
              {discussion.body.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </article>

            <section
              aria-labelledby="replies"
              className="mt-14 border-t border-edge pt-10"
            >
              <h2 id="replies" className="font-display text-2xl font-semibold">
                {discussion.replies.length}{" "}
                {discussion.replies.length === 1 ? "Reply" : "Replies"}
              </h2>

              <ol className="mt-8 space-y-8">
                {discussion.replies.map((reply, index) => {
                  const replier = requireMember(reply.handle);

                  return (
                    <li
                      key={`${reply.handle}-${index}`}
                      className="rounded-2xl border border-edge bg-surface p-5 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <Avatar name={replier.name} seed={replier.handle} />

                        <p className="text-sm">
                          <Link
                            href={`/members/${replier.handle}`}
                            className="font-semibold underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-[var(--topic)]"
                          >
                            {replier.name}
                          </Link>
                          <span className="block text-ink-soft">
                            {formatRelative(reply.postedAt, directorySnapshot)}
                          </span>
                        </p>
                      </div>

                      <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
                        {reply.body.map((paragraph) => (
                          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-10 rounded-2xl border border-edge bg-paper-deep p-6">
                <h3 className="font-display text-lg font-semibold">
                  Add to this thread
                </h3>
                <p className="mt-2 leading-relaxed text-ink-soft">
                  Replying requires an account in {community.name}.
                </p>

                <DemoAction
                  className="mt-4"
                  variant="outline"
                  label="Write a reply"
                  explanation="In a deployment with accounts, this would open a reply editor and post to the thread once you were signed in. This blueprint has no accounts, no editor, and nowhere to store a reply — so nothing here is editable."
                />
              </div>
            </section>
        </Container>
      </Section>

      {alsoInCommunity.length > 0 ? (
        <Section className="bg-surface">
          <Container>
            <SectionHeading
              eyebrow="Same community"
              title={`More from ${community.name}`}
              action={
                <ButtonLink
                  href={`/communities/${community.slug}`}
                  variant="outline"
                >
                  About {community.name}
                </ButtonLink>
              }
            />

            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {alsoInCommunity.map((candidate) => (
                <li key={candidate.slug}>
                  <DiscussionCard
                    discussion={candidate}
                    showCommunity={false}
                  />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </Page>
  );
}
