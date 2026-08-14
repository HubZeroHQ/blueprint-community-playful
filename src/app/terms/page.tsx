import { LegalPage } from "@/components/layout/LegalPage";
import { terms } from "@/content/legal";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: terms.title,
  description:
    "The agreement between Commonry and the members and organizers who use it, including who is responsible for a gathering.",
  canonical: "/terms",
});

export default function TermsPage() {
  return <LegalPage document={terms} href="/terms" />;
}
