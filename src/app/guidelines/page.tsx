import { LegalPage } from "@/components/layout/LegalPage";
import { guidelines } from "@/content/legal";
import { createMetadata } from "@/seo/createMetadata";

export const metadata = createMetadata({
  title: guidelines.title,
  description:
    "Six rules that apply to every community on Commonry, and the reasoning behind each. Organizers may add to them but never subtract.",
  canonical: "/guidelines",
  keywords: ["community guidelines", "moderation", "code of conduct"],
});

export default function GuidelinesPage() {
  return <LegalPage document={guidelines} href="/guidelines" />;
}
