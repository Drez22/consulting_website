import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "../../../lib/metadata";
import Arrow from "../../../components/Arrow";
import SlideDeck from "../../../events/components/SlideDeck";
import { formatEventDate, getEvent, getVisibleEvents } from "../../../events/data";
import JsonLd from "../../../components/JsonLd";
import { eventGraph } from "../../../lib/pageGraphs";

export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return {};
  return buildMetadata({ path: `/events/${event.slug}`, title: event.title, description: event.summary });
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  return (
    <>
      <JsonLd data={eventGraph(event)} />
      <section className="surface-ivory">
        <div className="wrap pt-12 pb-12 md:pt-16 md:pb-16">
          <Link href="/insights#speaking" className="link font-mono text-xs uppercase tracking-[0.12em] opacity-80 hover:opacity-100">
            Insights / Speaking & Events
          </Link>
          <p className="eyebrow mt-10">
            {formatEventDate(event.date)} / {event.venue}
          </p>
          <h1 className="h2 mt-5 max-w-4xl">{event.title}</h1>
          <p className="lede mt-6 max-w-2xl muted">{event.summary}</p>
        </div>
      </section>

      <section className="surface-ink py-12 md:py-16" aria-label="Slides">
        <div className="wrap">
          <div className="max-w-5xl">
            <SlideDeck slides={event.slides} title={`${event.title} slides`} mode="embedded" fullHref={`/events/${event.slug}/slides`} />
          </div>
        </div>
      </section>

      <section className="surface-ivory">
        <div className="wrap py-14 flex flex-wrap items-center justify-between gap-6">
          <p className="lede max-w-xl">Interested in having me speak at your event?</p>
          <Link href="/contact?topic=speaking" className="btn btn-primary">
            Speaking Inquiries <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
