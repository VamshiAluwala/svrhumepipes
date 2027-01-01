import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site, telLink, mailLink, whatsappLink } from "@/lib/site";
import { SpunPipe } from "@/components/SpunPipe";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us - RCC Hume Pipes Enquiry",
  description:
    "Contact SVR Hume Pipes, Hyderabad. Call +91 90145 01596 or WhatsApp +91 94400 55286, or send your pipe sizes for a quote. Directions and plant hours.",
  path: "/contact",
  keywords: ["contact hume pipes hyderabad", "rcc pipes enquiry", "hume pipes phone number hyderabad"],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <section className="relative isolate overflow-hidden bg-steel-950 text-white py-14 lg:py-20">
        <SpunPipe className="-right-24 -top-20 h-[320px] w-[320px] opacity-30 lg:-right-16 lg:-top-32 lg:h-[560px] lg:w-[560px]" />
        <Container className="relative text-center">
          <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Get in Touch
          </h1>
          <p className="max-w-2xl mx-auto text-ivory-200/80 text-lg">
            Send us your requirement and we'll respond with a factory-direct quotation
            within 24 working hours. Or WhatsApp us for an instant reply.
          </p>
          <p className="mt-4 font-semibold text-white">{site.serviceNote}</p>
        </Container>
      </section>

      {/* CONTACT CARDS */}
      <section className="py-12 bg-white border-b border-steel-100">
        <Container>
          <div className="grid gap-3 md:gap-5 md:grid-cols-3">
            <a
              href={telLink}
              className="group flex items-center gap-4 md:block rounded-2xl border border-steel-200 hover:border-brand-500 hover:shadow-lg bg-white p-4 md:p-6 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 md:mb-3 group-hover:bg-brand-600 group-hover:text-white transition">
                <PhoneIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm text-steel-500">Call us directly</div>
                <div className="text-lg font-bold text-steel-900 group-hover:text-brand-700">
                  {site.phoneDisplay}
                </div>
                <div className="text-xs text-steel-500 mt-1">{site.hours.weekdays}</div>
              </div>
            </a>
            <a
              href={mailLink}
              className="group flex items-center gap-4 md:block rounded-2xl border border-steel-200 hover:border-brand-500 hover:shadow-lg bg-white p-4 md:p-6 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0 md:mb-3 group-hover:bg-brand-600 group-hover:text-white transition">
                <MailIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm text-steel-500">Email enquiry</div>
                <div className="text-lg font-bold text-steel-900 group-hover:text-brand-700 break-all">
                  {site.email}
                </div>
                <div className="text-xs text-steel-500 mt-1">We reply within a few hours</div>
              </div>
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 md:block rounded-2xl border border-steel-200 hover:border-[#25D366] hover:shadow-lg bg-white p-4 md:p-6 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0 md:mb-3 group-hover:bg-[#25D366] group-hover:text-white transition">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="text-sm text-steel-500">WhatsApp us</div>
                <div className="text-lg font-bold text-steel-900 group-hover:text-green-700">
                  {site.whatsappDisplay}
                </div>
                <div className="text-xs text-steel-500 mt-1">Fastest response - try now</div>
              </div>
            </a>
          </div>
        </Container>
      </section>

      {/* FORM + INFO */}
      <section className="py-12 lg:py-20 bg-steel-50">
        <Container>
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="rounded-2xl bg-white border border-steel-200 shadow-lg p-6 lg:p-8">
              <ContactForm
                heading="Send us your enquiry"
                subheading="Fill in the form and our sales team will get back to you within 24 working hours."
              />
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl bg-white border border-steel-200 p-6 lg:p-8">
                <h2 className="font-display text-2xl font-bold text-steel-900 mb-4">
                  Factory &amp; office address
                </h2>
                <address className="not-italic text-steel-700 leading-relaxed">
                  <strong>{site.legalName}</strong>
                  <br />
                  {site.address.street}
                  <br />
                  {site.address.locality}, {site.address.city}
                  <br />
                  {site.address.region} - {site.address.postalCode}
                  <br />
                  {site.address.countryName}
                </address>
                <div className="mt-4 grid gap-2 text-sm">
                  <div><strong className="text-steel-800">Phone:</strong> <a href={telLink} className="text-brand-700 hover:underline">{site.phoneDisplay}</a></div>
                  <div><strong className="text-steel-800">Email:</strong> <a href={mailLink} className="text-brand-700 hover:underline">{site.email}</a></div>
                  <div><strong className="text-steel-800">GST:</strong> {site.gst}</div>
                </div>
                <div className="mt-4 pt-4 border-t border-steel-100 text-sm">
                  <div><strong>Working hours:</strong></div>
                  <div className="text-steel-700">{site.hours.weekdays}</div>
                  <div className="text-steel-700">{site.hours.sunday}</div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-steel-200 shadow-sm bg-white">
                <iframe
                  src={site.address.mapEmbed}
                  width="100%"
                  height="320"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SVR Hume Pipes location on Google Maps"
                />
                <a
                  href={site.address.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold py-3 transition"
                >
                  <MapPinIcon className="h-4 w-4" /> Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* DIRECTIONS + QUOTE CHECKLIST */}
      <section className="py-12 lg:py-20 bg-white">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-steel-900">How to reach the plant</h2>
            <p className="mt-4 text-steel-700 leading-relaxed">
              The plant is at {site.address.street}, {site.address.locality}. {site.address.directions}.
              Search &quot;SVR Hume Pipes&quot; in Google Maps or use the map above, and call{" "}
              <a href={telLink} className="text-brand-700 font-semibold">{site.phoneDisplay}</a> before you
              arrive so the right person meets you at the gate.
            </p>
            <h3 className="mt-6 font-semibold text-steel-900">Plant hours</h3>
            <p className="mt-2 text-steel-700">
              {site.hours.weekdays}. Loading and collection by your own vehicle can be arranged at any time with a call ahead.
            </p>
            <h3 className="mt-6 font-semibold text-steel-900">Collecting pipes yourself</h3>
            <p className="mt-2 text-steel-700 leading-relaxed">
              Bring a vehicle sized for the load. Pipes above 600 mm are loaded by our crane; check your vehicle&apos;s
              rated capacity against the weights in our{" "}
              <a href="/guides/hume-pipe-size-weight-chart" className="text-brand-700 font-semibold">size and weight chart</a>.
            </p>
          </div>
          <div className="rounded-2xl border border-steel-200 bg-ivory-50 p-6 lg:p-8">
            <h2 className="font-display text-2xl font-bold text-steel-900">What to send for a quick quote</h2>
            <p className="mt-3 text-steel-700">Send these on WhatsApp or in the form and we can quote a delivered price, usually within 24 working hours:</p>
            <ol className="mt-4 list-decimal pl-5 space-y-2 text-steel-700">
              <li>Pipe diameter (internal, in mm)</li>
              <li>Class: NP2, NP3 or NP4 (or the road type, if you are unsure)</li>
              <li>Joint type: plain with collars, or socket and spigot</li>
              <li>Quantity: number of pipes or running metres</li>
              <li>Site location (a Google Maps pin is best)</li>
              <li>Whether you need crane unloading at site</li>
              <li>Any tender or test certificate requirements</li>
            </ol>
            <a
              href={whatsappLink("Hi SVR, quote request. Diameter: , Class: , Joint: , Quantity: , Site location: ")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#25D366] text-white px-5 py-3 font-semibold"
            >
              <WhatsAppIcon className="h-5 w-5" /> Send details on WhatsApp
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
