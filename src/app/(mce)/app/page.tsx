import { platform } from "@/content/legal";
import { LegalPage, legalMetadata } from "@/mce/legal-page";

export const metadata = legalMetadata(platform);

export default function PlatformPage() {
  return <LegalPage doc={platform} />;
}
