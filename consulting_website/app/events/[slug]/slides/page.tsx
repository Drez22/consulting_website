import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SlideDeck from "../../components/SlideDeck";
import { getEvent, getVisibleEvents } from "../../data";
import { buildMetadata } from "../../../lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return {};
  // The slides repeat the event page's content, so the event page is canonical.
  return buildMetadata({ path: `/events/${event.slug}`, title: `${event.title}: Slides`, description: event.summary, image: "/opengraph-image" });
}

export default async function SlidesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  return (
    <main className="min-h-dvh bg-ink text-white font-sans">
      <h1 className="sr-only">{event.title}: slides</h1>
      <SlideDeck
        slides={event.slides}
        title={`${event.title} slides`}
        mode="full"
        backHref={`/events/${event.slug}`}
      />
    </main>
  );
}
