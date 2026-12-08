import { formatEventDate, getEvent, getVisibleEvents } from "../../../events/data";
import { ogImage, ogSize } from "../../../lib/og";

export const alt = "Talk by Drezdan Dale | Drezdan Analytics";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getVisibleEvents().map((e) => ({ slug: e.slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEvent(slug);
  return ogImage({
    eyebrow: event ? `Speaking / ${formatEventDate(event.date)}` : "Speaking",
    title: event?.title ?? "Speaking & Events",
  });
}
