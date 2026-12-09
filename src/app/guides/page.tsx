import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/Container";
import { guides } from "@/data/guides";

export const metadata: Metadata = buildMetadata({
  title: "Hume Pipe Guides - Sizes, Prices, Laying, Classes",
  description: "Practical guides on RCC hume pipes: size and weight chart, price factors, laying and jointing, and NP3 vs NP4 for road culverts.",
  path: "/guides",
  keywords: guides.flatMap((g) => g.keywords.slice(0, 3)),
});

export default function GuidesIndex() {
  return (
    <section className="py-12 lg:py-20 bg-white">
      <Container className="max-w-3xl">
        <h1 className="font-serif text-3xl lg:text-4xl font-bold text-steel-900 tracking-tightest">Hume pipe guides</h1>
        <ul className="mt-8 divide-y divide-ivory-300 border-y border-ivory-300">
          {guides.map((g) => (
            <li key={g.slug} className="py-5">
              <Link href={`/guides/${g.slug}`} className="font-serif text-xl font-bold text-steel-900 hover:text-brand-700">{g.title}</Link>
              <p className="mt-1 text-sm text-steel-700">{g.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
