import { terms } from "@/content/legal";
import { LegalPage, legalMetadata } from "@/mce/legal-page";

export const metadata = legalMetadata(terms);

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
