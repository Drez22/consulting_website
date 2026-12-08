import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import ContactForm from "../../components/ContactForm";
import { site } from "../../content/site";
import Arrow from "../../components/Arrow";
import JsonLd from "../../components/JsonLd";
import { graph, ids, routeNodes } from "../../lib/jsonld";

export const metadata: Metadata = pageMetadata("contact");

export default function ContactPage() {
  return (
    <section className="surface-ivory">
      <JsonLd data={graph(routeNodes("contact", { type: "ContactPage", extra: { about: { "@id": ids.organization } } }))} />
      <div className="wrap pt-16 pb-24 md:pt-24 md:pb-32 grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="eyebrow">Let&apos;s Talk</p>
          <h1 className="display mt-6">Start a conversation.</h1>
          <p className="lede mt-8 muted max-w-md">
            Tell me what you are working on. I read every message myself and typically respond within two business days.
          </p>

          <div className="mt-12 border-t border-ink/15">
            <div className="border-b border-ink/15 py-5">
              <p className="eyebrow">Prefer to talk first?</p>
              <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 font-semibold link-underlined">
                Book a 30-minute call <Arrow up />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            <div className="border-b border-ink/15 py-5">
              <p className="eyebrow">Email</p>
              <a href={`mailto:${site.email}`} className="mt-2 inline-block font-semibold link-underlined">
                {site.email}
              </a>
            </div>
            <div className="border-b border-ink/15 py-5">
              <p className="eyebrow">Engagements</p>
              <p className="mt-2">Project delivery, fractional leadership and fixed-scope assessments. Hourly work starts at $200 per hour.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm email={site.email} />
        </div>
      </div>
    </section>
  );
}
