import { MemberCard } from "@/components/community/MemberCard";
import { CommonryIllustration } from "@/components/brand/CommonryIllustration";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader, SectionHeading } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { members } from "@/content";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: "Members",
  description:
    "The organizers and regulars who keep Commonry’s communities running - who they are, what they do, and which groups they hold together.",
  canonical: "/members",
  keywords: ["community organizers", "members", "member directory"],
});

export default function MembersPage() {
  const organizers = members.filter((member) => member.organizes.length > 0);
  const regulars = members.filter((member) => member.organizes.length === 0);

  return (
    <Page>
      <PageHeader
        eyebrow="Member directory"
        title="The people who keep this going"
        description="Communities do not run themselves. These are the members who book the rooms, plan the routes, fire the kiln, and answer the same beginner question for the fortieth time without sounding tired."
        trail={[
          { label: "Home", href: "/" },
          { label: "Members", href: "/members" },
        ]}
        visual={
          <CommonryIllustration
            name="community-members"
            alt="A diverse group of five fictional community organizers with a camera, plant cutting, book, cup, and running rope."
            sizes="(min-width: 768px) 38vw, 100vw"
            imageClassName="aspect-[4/3] object-cover"
          />
        }
      />

      <Section spacing="flush">
        <Container>
          <SectionHeading
            eyebrow="Organizers"
            title={`${organizers.length} members organize a community`}
          />

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {organizers.map((member) => (
              <li key={member.handle}>
                <MemberCard member={member} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {regulars.length > 0 ? (
        <Section className="bg-surface">
          <Container>
            <SectionHeading
              eyebrow="Also here"
              title="Members and moderators"
              description="Not everyone runs a group. These members show up, reply, and moderate."
            />

            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {regulars.map((member) => (
                <li key={member.handle}>
                  <MemberCard member={member} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}
    </Page>
  );
}
