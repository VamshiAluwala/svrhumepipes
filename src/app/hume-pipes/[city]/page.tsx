import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { SpunPipe } from "@/components/SpunPipe";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { SizeEstimator } from "@/components/SizeEstimator";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { locations, getLocation } from "@/data/locations";
import { site, telLink, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

type Params = { params: { city: string } };

export function generateMetadata({ params }: Params): Metadata {
  const loc = getLocation(params.city);
  if (!loc) return {};
  return buildMetadata({
    title: `Hume Pipes in ${loc.city} | RCC Pipe Manufacturer`,
    description: `RCC hume pipes for ${loc.city}, made at our Hyderabad factory about ${loc.roadKm} km away. NP2, NP3, NP4, 150-2200 mm, factory price. Quote in 24 hours: 90145 01596.`,
    path: `/hume-pipes/${loc.slug}`,
    keywords: [
      `hume pipes in ${loc.city.toLowerCase()}`,
      `rcc pipes ${loc.city.toLowerCase()}`,
      `hume pipe supplier ${loc.city.toLowerCase()}`,
      `hume pipe price ${loc.city.toLowerCase()}`,
      `concrete pipes ${loc.city.toLowerCase()}`,
      `cement pipes ${loc.city.toLowerCase()}`,
      `spun pipes ${loc.city.toLowerCase()}`,
      `hume pipes near ${loc.city.toLowerCase()}`,
      `rcc pipe manufacturers in ${loc.city.toLowerCase()}`,
      `hume pipe manufacturers in ${loc.city.toLowerCase()}`,
    ],
  });
}

export default function LocationPage({ params }: Params) {
  const loc = getLocation(params.city);
  if (!loc) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: `Hume Pipes in ${loc.city}`, path: `/hume-pipes/${loc.slug}` },
  ];

  // ponytail: ~40 km/h average for a loaded trailer; adjust if real transit times differ.
  const hours = Math.max(1, Math.round(loc.roadKm / 40));

  const faqs = [
    {
      q: `How far is your plant from ${loc.city}?`,
      a: `About ${loc.roadKm} km by road. Our plant is at ${site.address.street}. Route: ${loc.route}. A loaded trailer takes roughly ${hours} hour${hours > 1 ? "s" : ""} on the road.`,
    },
    {
      q: `Which hume pipe class is common in ${loc.city}?`,
      a: loc.classAdvice,
    },
    {
      q: `How do I get a hume pipe price in ${loc.city}?`,
      a: `Call ${site.phoneDisplay} or WhatsApp ${site.whatsappDisplay} with your diameter, class (NP2/NP3/NP4) and quantity for a ${loc.city}-delivered quotation within 24 working hours.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema(
            `RCC Hume Pipe Supply in ${loc.city}`,
            `Supply of RCC hume pipes (spun / cement concrete pipes) to IS 458:2021 to ${loc.city}, ${loc.district}, Telangana, about ${loc.roadKm} km by road from our Hyderabad plant.`,
            loc.city
          ),
          faqSchema(faqs),
        ]}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-steel-950 text-white pt-6 pb-10 lg:pt-10 lg:pb-16">
        <SpunPipe className="-right-28 -top-16 h-[300px] w-[300px] opacity-40 lg:right-auto lg:top-auto lg:-left-64 lg:-bottom-80 lg:h-[720px] lg:w-[720px] lg:opacity-30" />
        <SpunPipe id="sp2" className="hidden lg:block -right-72 -top-48 h-[680px] w-[680px] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_40%,rgba(2,132,199,0.18),transparent)] pointer-events-none" />
        <Container className="relative">
          <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-12 items-center">
            {/* Left: copy + CTAs */}
            <div className="max-w-2xl lg:pt-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 ring-1 ring-white/10 px-3 py-1 text-xs font-medium text-ivory-200/90 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
                ISO 9001 · IS 458:2021 · {loc.district}
              </div>
              <h1 className="font-serif text-4xl lg:text-5xl font-bold leading-[1.05] tracking-tightest">
                Hume Pipes in{" "}
                <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-brand-600 bg-clip-text text-transparent">
                  {loc.city}
                </span>
              </h1>
              <p className="mt-5 text-base lg:text-lg text-ivory-200/80 leading-relaxed">{loc.intro}</p>
              <div className="mt-8 flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/contact"
                    className="btn-shimmer group sm:flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white px-7 py-3.5 font-semibold text-sm shadow-gold transition whitespace-nowrap"
                  >
                    Get {loc.city} quotation
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href={whatsappLink(`Hi SVR, I need RCC hume pipes delivered to ${loc.city}. Please share pricing.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 hover:bg-white/15 ring-1 ring-white/15 text-white px-7 py-3.5 font-semibold text-sm backdrop-blur transition whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> WhatsApp
                  </a>
                </div>
                <a
                  href={telLink}
                  className="inline-flex items-center justify-center gap-2 py-2 text-sm font-medium text-ivory-200/80 hover:text-white transition whitespace-nowrap"
                >
                  <PhoneIcon /> Call {site.phoneDisplay} · open 24 hours
                </a>
                <p className="text-center text-sm text-ivory-200/80">{site.serviceNote}</p>
              </div>
            </div>

            {/* Right: instant estimator */}
            <div className="relative w-full">
              <div className="absolute -inset-8 bg-brand-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="relative">
                <SizeEstimator />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* LOCAL DETAILS */}
      <section className="py-12 lg:py-20 bg-white">
        <Container>
          <SectionHeading
            eyebrow={`Supplying ${loc.city}`}
            title={`Hume pipe work in and around ${loc.city}`}
            subtitle={`Who buys here: ${loc.buyers.join(", ")}.`}
          />
          <div className="mt-8 lg:mt-10 grid gap-3 sm:gap-5 md:grid-cols-3">
            {loc.uses.map((u) => (
              <div key={u.title} className="rounded-2xl border border-ivory-300 bg-ivory-50 p-5 sm:p-6">
                <h3 className="font-serif text-lg font-bold text-steel-900">{u.title}</h3>
                <p className="mt-2 text-sm text-steel-700 leading-relaxed">{u.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-ivory-300 p-6">
              <h3 className="font-serif text-lg font-bold text-steel-900">Delivery to {loc.city}</h3>
              <ul className="mt-3 space-y-2 text-sm text-steel-700">
                <li><strong className="text-steel-900">Distance:</strong> about {loc.roadKm} km by road from our plant</li>
                <li><strong className="text-steel-900">Route:</strong> {loc.route}</li>
                <li><strong className="text-steel-900">Time on the road:</strong> roughly {hours} hour{hours > 1 ? "s" : ""} for a loaded trailer</li>
                <li><strong className="text-steel-900">Also delivering to:</strong> {loc.nearby.join(", ")}</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-ivory-300 p-6">
              <h3 className="font-serif text-lg font-bold text-steel-900">Which class to order</h3>
              <p className="mt-3 text-sm text-steel-700 leading-relaxed">{loc.classAdvice}</p>
              <Link href="/guides/np3-vs-np4-hume-pipes-road-culverts" className="mt-3 inline-block text-sm font-semibold text-brand-700 border-b border-brand-500">
                NP3 vs NP4 for road culverts
              </Link>
            </div>
          </div>

          {loc.projectsSupplied.length > 0 && (
            <div className="mt-8 rounded-2xl border border-ivory-300 p-6">
              <h3 className="font-serif text-lg font-bold text-steel-900">Projects we have supplied near {loc.city}</h3>
              <ul className="mt-3 list-disc pl-5 space-y-1 text-sm text-steel-700">
                {loc.projectsSupplied.map((pr) => <li key={pr}>{pr}</li>)}
              </ul>
            </div>
          )}

          <div className="mt-10 text-center">
            <Link href="/products/rcc-hume-pipes" className="btn-gold group">
              View pipe sizes &amp; specifications
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Container>
      </section>

      {/* LOCAL FAQ */}
      <section className="py-12 lg:py-20 bg-ivory-100">
        <Container>
          <SectionHeading eyebrow="FAQ" title={`Hume pipes in ${loc.city}: common questions`} />
          <div className="mt-10 max-w-3xl mx-auto divide-y divide-ivory-300 border border-ivory-300 bg-white">
            {faqs.map((f) => (
              <div key={f.q} className="p-6">
                <h3 className="font-serif text-lg font-bold text-steel-900">{f.q}</h3>
                <p className="mt-2 text-steel-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CONTACT */}
      <section className="py-12 lg:py-20 bg-white" id="inquiry">
        <Container className="max-w-3xl">
          <div className="rounded-2xl border border-ivory-300 bg-white shadow-classic p-5 sm:p-6 lg:p-8">
            <ContactForm productContext={`Hume Pipes, ${loc.city}`} />
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
