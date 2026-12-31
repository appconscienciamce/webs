import type { Metadata } from "next";
import Link from "next/link";
import type { LegalBlock, LegalDoc } from "@/content/legal";
import { Brand } from "./parts";

/** Always indexable, unlike the rest while it is unpublished: other services check that these can be reached. */
export const legalMetadata = (doc: LegalDoc): Metadata => ({
  title: `${doc.title.replace(" Consciencia MCE", "")} · Consciencia MCE`,
  description: null,
  robots: { index: true, follow: true },
});

/** Turns [text](/address) into a link. */
const withLinks = (text: string) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return link ? (
      <Link key={i} href={link[2]}>
        {link[1]}
      </Link>
    ) : (
      part
    );
  });

const Blocks = ({ blocks }: { blocks: LegalBlock[] }) =>
  blocks.map((block, i) =>
    typeof block === "string" ? (
      <p key={i}>{withLinks(block)}</p>
    ) : (
      <ul key={i}>
        {block.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    ),
  );

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <Brand />
      <main className="legal">
        <p className="legal-kicker">{doc.kicker}</p>
        <h1>{doc.title}</h1>
        <Blocks blocks={doc.intro} />
        {doc.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <Blocks blocks={section.blocks} />
          </section>
        ))}
      </main>
    </>
  );
}
