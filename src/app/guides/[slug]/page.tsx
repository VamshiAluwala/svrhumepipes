import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { guides, getGuide } from "@/data/guides";
import { products } from "@/data/products";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

type Params = { params: { slug: string } };

export function generateMetadata({ params }: Params): Metadata {
  const g = getGuide(params.slug);
  if (!g) return {};
  return buildMetadata({ title: g.title, description: g.description, path: `/guides/${g.slug}`, type: "article", keywords: g.keywords });
}

export default function GuidePage({ params }: Params) {
  const g = getGuide(params.slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: g.title, path },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path, name: g.title, description: g.description, datePublished: g.updated, dateModified: g.updated }),
          breadcrumbSchema(crumbs),
          faqSchema(g.faqs),
        ]}
      />
      <article className="py-12 lg:py-20 bg-white">
        <Container className="max-w-3xl">
          <nav className="text-sm text-steel-500 mb-6">
            <Link href="/guides" className="hover:text-brand-700">Guides</Link>
          </nav>
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-steel-900 tracking-tightest">{g.title}</h1>
          <p className="mt-6 text-lg text-steel-800 leading-relaxed">{g.answer}</p>

          {g.sizeTable && (
            <div className="mt-8 overflow-x-auto rounded-2xl border border-ivory-300">
              <table className="w-full text-left text-sm">
                <thead className="bg-steel-900 text-white">
                  <tr>
                    {["Diameter (mm)", "Class", "Length (m)", "Wall (mm)", "Weight (kg)", "Weight per m (kg)"].map((h) => (
                      <th key={h} className="p-3 font-semibold whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-300">
                  {products[0].sizes.map((s) => (
                    <tr key={s.id}>
                      <td className="p-3 font-semibold text-steel-900">{s.diameterMM}</td>
                      <td className="p-3">{s.class}</td>
                      <td className="p-3">{s.lengthM}</td>
                      <td className="p-3">{s.wallThicknessMM}</td>
                      <td className="p-3">{s.weightKg}</td>
                      <td className="p-3">{Math.round(s.weightKg / s.lengthM)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {g.sections.map((sec) => (
            <section key={sec.heading} className="mt-10">
              <h2 className="font-serif text-2xl font-bold text-steel-900">{sec.heading}</h2>
              {sec.paragraphs?.map((t) => (
                <p key={t} className="mt-4 text-steel-700 leading-relaxed">{t}</p>
              ))}
              {sec.list && (
                <ul className="mt-4 list-disc pl-5 space-y-2 text-steel-700 leading-relaxed">
                  {sec.list.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
            </section>
          ))}

          <section className="mt-12">
            <h2 className="font-serif text-2xl font-bold text-steel-900">Common questions</h2>
            {g.faqs.map((f) => (
              <div key={f.q} className="mt-5">
                <h3 className="font-semibold text-steel-900">{f.q}</h3>
                <p className="mt-1 text-steel-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </section>

          <p className="mt-12 text-sm text-steel-500">Last updated {g.updated} by SVR Hume Pipes, Shamirpet, Hyderabad.</p>
        </Container>
      </article>
      <CTASection />
    </>
  );
}
