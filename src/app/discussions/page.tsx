import { DiscussionCard } from "@/components/community/DiscussionCard";
import { CommonryIllustration } from "@/components/brand/CommonryIllustration";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { directorySnapshot, discussionsByActivity } from "@/content";
import { createMetadata } from "@/seo/createMetadata";
import { formatDate } from "@/utils/datetime";

export const metadata = createMetadata({
  title: "Discussions",
  description:
    "Threads from every community on Commonry — starter troubles, rate conversations, route planning, and what actually grows on a north-facing balcony.",
  canonical: "/discussions",
  keywords: ["community discussions", "forum", "threads", "advice"],
});

export default function DiscussionsPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Conversations"
        title="What members are talking about"
        description={`Every thread on Commonry stays readable without an account. Ordered by most recent activity, as of ${formatDate(directorySnapshot)}.`}
        trail={[
          { label: "Home", href: "/" },
          { label: "Discussions", href: "/discussions" },
        ]}
        visual={
          <CommonryIllustration
            name="shared-ideas"
            alt="Four fictional neighbors exchange colorful ideas around a table."
            sizes="(min-width: 768px) 38vw, 100vw"
            imageClassName="aspect-video object-cover"
          />
        }
      />

      <Section spacing="flush">
        <Container>
          {discussionsByActivity.length === 0 ? (
            <EmptyState
              title="No threads yet"
              description="Nothing has been posted across any community. Conversations usually start in the days after a gathering."
              action={
                <ButtonLink href="/communities">Browse communities</ButtonLink>
              }
            />
          ) : (
            <>
              <h2 className="sr-only">All discussions</h2>

              <ul className="grid gap-6 md:grid-cols-2">
                {discussionsByActivity.map((discussion) => (
                  <li key={discussion.slug}>
                    <DiscussionCard discussion={discussion} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </Container>
      </Section>
    </Page>
  );
}
