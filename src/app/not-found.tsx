import { CommunityCard } from "@/components/community/CommunityCard";
import { CommonryIllustration } from "@/components/brand/CommonryIllustration";
import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { Section } from "@/components/layout/Section";
import { ButtonLink } from "@/components/ui/Button";
import { communities } from "@/content";
import { createMetadata } from "@/seo/createMetadata";

/*
 * Without its own metadata this page would inherit the root title and the
 * root canonical - telling a crawler that a 404 is the home page.
 */
export const metadata = createMetadata({
  title: "Page not found",
  description:
    "This address is not part of Commonry. Browse the community directory or search for what you were looking for.",
  noIndex: true,
});

/**
 * A 404 on a directory should still be a directory. Rather than a dead end,
 * this offers the three routes people actually arrive looking for, plus three
 * real communities to fall into.
 */
export default function NotFound() {
  const suggestions = communities.slice(0, 3);

  return (
    <Page>
      <Section
        spacing="none"
        className="pt-[calc(var(--header-height)+3rem)] pb-16 md:pb-24"
      >
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(20rem,1.1fr)]">
            <div>
              <p className="font-display text-sm font-semibold tracking-wide text-grape uppercase">
                404
              </p>

              <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.02em] text-balance sm:text-5xl md:text-6xl">
                This page wandered off on its own
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
                The address you followed is not part of Commonry. A community may
                have been renamed, or a gathering may have already happened and been
                archived.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/communities" size="lg">
                  Browse communities
                </ButtonLink>
                <ButtonLink href="/search" variant="outline" size="lg">
                  Search the directory
                </ButtonLink>
                <ButtonLink href="/" variant="ghost" size="lg">
                  Back home
                </ButtonLink>
              </div>
            </div>

            <CommonryIllustration
              name="missing-common-ground"
              alt="Three fictional neighbors search a folded paper landscape for a missing shared circle."
              priority
              sizes="(min-width: 768px) 48vw, 100vw"
              imageClassName="aspect-[3/2] object-cover"
            />
          </div>
        </Container>
      </Section>

      <Section spacing="flush">
        <Container>
          <h2 className="font-display text-2xl font-semibold">
            While you are here
          </h2>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((community) => (
              <li key={community.slug}>
                <CommunityCard community={community} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </Page>
  );
}
