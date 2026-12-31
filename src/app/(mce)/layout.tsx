import type { Metadata, Viewport } from "next";
import { Averia_Serif_Libre, Instrument_Sans, Instrument_Serif } from "next/font/google";
import { SierraTracking } from "@/components/sierra-tracking";
import { home, published, robotsFor } from "@/content/mce";
import { KeepAttribution } from "@/mce/keep-attribution";
import { Music } from "@/mce/music";
import { PortalProvider } from "@/mce/portal";
import "./mce.css";

const sans = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

// Titles, the same face as the bootcamp.
const display = Averia_Serif_Libre({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-display" });

// Only for the word that turns in each title.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", display: "swap", variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL("https://club.conscienciamce.com"),
  title: home.seo.title,
  description: home.seo.description,
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Consciencia MCE",
    images: [{ url: "/mce/og.jpg", width: 1200, height: 630 }],
  },
  icons: {
    icon: "/club/wp-content/uploads/2026/04/cropped-mce-32x32.webp",
    apple: "/club/wp-content/uploads/2026/04/cropped-mce-180x180.webp",
  },
  robots: robotsFor(published.club),
};

export const viewport: Viewport = { themeColor: "#0b0b0b", viewportFit: "cover" };

export default function MceLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <PortalProvider>{children}</PortalProvider>
        <KeepAttribution />
        <Music />
        {(published.club || published.masterclass) && <SierraTracking />}
      </body>
    </html>
  );
}
