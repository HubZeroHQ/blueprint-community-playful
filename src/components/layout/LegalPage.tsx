import { Container } from "@/components/layout/Container";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import type { LegalDocument } from "@/content/legal";
import { formatDateLong } from "@/utils/datetime";

/**
 * Guidelines, privacy, and terms share one reading layout - same measure, same
 * rhythm, same "last updated" treatment - so the three never drift apart.
 */
export function LegalPage({
  document,
  href,
}: {
  document: LegalDocument;
  href: string;
}) {
  return (
    <Page>
      <PageHeader
        eyebrow="Policy"
        title={document.title}
        description={document.summary}
        trail={[
          { label: "Home", href: "/" },
          { label: document.title, href },
        ]}
      >
        <p className="text-sm text-ink-soft">
          Last updated{" "}
          <time dateTime={document.updated}>
            {formatDateLong(document.updated)}
          </time>
        </p>
      </PageHeader>

      <Section spacing="flush">
        <Container size="text">
          <div className="space-y-12">
            {document.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.01em]">
                  {section.heading}
                </h2>

                <div className="mt-4 space-y-4 leading-relaxed text-ink-soft">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>

                {section.list ? (
                  <ul className="mt-4 space-y-3">
                    {section.list.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-grape"
                        />
                        <span className="leading-relaxed text-ink-soft">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </Page>
  );
}
