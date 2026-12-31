import { privacy } from "@/content/legal";
import { LegalPage, legalMetadata } from "@/mce/legal-page";

export const metadata = legalMetadata(privacy);

export default function PrivacyPage() {
  return <LegalPage doc={privacy} />;
}
