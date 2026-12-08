import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import Link from "next/link";
import Arrow from "../../components/Arrow";
import SectionHead from "../../components/SectionHead";
import { site } from "../../content/site";
import { formatEventDate, getVisibleEvents, isUpcoming, type EventItem } from "../../events/data";
import JsonLd from "../../components/JsonLd";
import { insightsGraph } from "../../lib/pageGraphs";

export const metadata: Metadata = pageMetadata("insights");

// Re-render hourly so an event moves from Upcoming to Past on its own.
export const revalidate = 3600;

function EventRow({ event }: { event: EventItem }) {
  return (
    <li className="border-b border-ink/15">
      <Link href={`/events/${event.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8">
        <p className="md:col-span-3 font-mono text-xs uppercase tracking-[0.1em] opacity-70 pt-1.5">
          {formatEventDate(event.date)}
          <br />
          {event.venue}
        </p>
        <div className="md:col-span-7">
          <h3 className="h3 group-hover:underline decoration-brand decoration-2 underline-offset-4">{event.title}</h3>
          <p className="mt-2 muted">{event.summary}</p>
        </div>
        <p className="md:col-span-2 md:justify-self-end inline-flex items-center gap-2 font-semibold self-start pt-1">
          View slides <Arrow />
        </p>
      </Link>
    </li>
  );
}

export default function InsightsPage() {
  const all = getVisibleEvents();
  const upcoming = all.filter((e) => isUpcoming(e.date)).sort((a, b) => a.date.localeCompare(b.date));
  const past = all.filter((e) => !isUpcoming(e.date)).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <JsonLd data={insightsGraph(all)} />
      <section className="surface-ivory">
        <div className="wrap pt-16 pb-16 md:pt-24 md:pb-20">
          <SectionHead
            as="h1"
            eyebrow="Insights"
            title="Practical perspectives on data, AI and technology."
            lede="Drawn from hands-on work with businesses. Explore speaking engagements and presentation materials."
          />
          <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
            <a href="#speaking" className="link-underlined">Speaking & Events</a>
            <a href="#presentations" className="link-underlined">Presentations</a>
            <a href="#articles" className="link-underlined">Articles</a>
          </nav>
        </div>
      </section>

      <section id="speaking" className="surface-ivory border-t border-ink/10 scroll-mt-16" aria-labelledby="speaking-title">
        <div className="wrap section !pt-16">
          <h2 id="speaking-title" className="h2">Speaking & Events</h2>
          {upcoming.length > 0 && (
            <div className="mt-12">
              <p className="eyebrow">Upcoming</p>
              <ul className="mt-4 border-t border-ink/15">
                {upcoming.map((e) => (
                  <EventRow key={e.slug} event={e} />
                ))}
              </ul>
            </div>
          )}
          {past.length > 0 && (
            <div className="mt-12">
              <p className="eyebrow">Past</p>
              <ul className="mt-4 border-t border-ink/15">
                {past.map((e) => (
                  <EventRow key={e.slug} event={e} />
                ))}
              </ul>
            </div>
          )}
          {all.length === 0 && <p className="mt-8 muted">No events posted yet.</p>}
        </div>
      </section>

      <section id="presentations" className="surface-ink scroll-mt-16" aria-labelledby="pres-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <SectionHead
            className="lg:col-span-5"
            id="pres-title"
            eyebrow="Presentations & Resources"
            title="Slides, free to view and share."
          />
          <ul className="lg:col-span-6 lg:col-start-7 border-t border-ivory/15">
            {all.map((e) => (
              <li key={e.slug} className="border-b border-ivory/15">
                <Link href={`/events/${e.slug}/slides`} className="flex items-center justify-between gap-6 py-5 group">
                  <span>
                    <span className="block font-semibold group-hover:underline decoration-brand decoration-2 underline-offset-4">{e.title}</span>
                    <span className="block text-sm muted mt-1">
                      {e.slides.length} slides / {formatEventDate(e.date)}
                    </span>
                  </span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="articles" className="surface-ivory scroll-mt-16" aria-labelledby="articles-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <SectionHead className="lg:col-span-5" id="articles-title" eyebrow="Articles & Perspectives" title="Writing in progress." />
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            <p className="lede muted">
              I am expanding selected LinkedIn posts into practical articles on applied AI, data architecture and business
              problem-solving. Until they are published here, LinkedIn is the best place to follow along.
            </p>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-8">
              Follow on LinkedIn <Arrow up />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="surface-ink" aria-labelledby="speak-cta">
        <div className="wrap section grid gap-10 lg:grid-cols-12 items-end">
          <div className="lg:col-span-8">
            <span aria-hidden="true" className="block h-1 w-16 bg-brand mb-10" />
            <h2 id="speak-cta" className="h2">Interested in having me speak at your event?</h2>
            <p className="lede mt-6 muted">Get in touch to discuss workshops, guest lectures and business leadership discussions.</p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link href="/contact?topic=speaking" className="btn btn-primary">
              Speaking Inquiries <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
