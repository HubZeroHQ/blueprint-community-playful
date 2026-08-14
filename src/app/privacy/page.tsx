import { LegalPage } from "@/components/layout/LegalPage";
import { privacy } from "@/content/legal";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: privacy.title,
  description:
    "What Commonry would collect, why, how long it would keep it, and what it does not do with member information.",
  canonical: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage document={privacy} href="/privacy" />;
}
