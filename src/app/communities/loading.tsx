import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { CardSkeletonGrid, PageSkeletonHeader } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main id="main-content" className="min-h-screen">
      <PageSkeletonHeader />

      <Section spacing="flush">
        <Container>
          <CardSkeletonGrid label="Loading communities" />
        </Container>
      </Section>
    </main>
  );
}
