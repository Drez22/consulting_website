import { routes } from "../../../content/registry";
import { ogImage, ogSize } from "../../../lib/og";

const page = routes.privateLending;

export const alt = `${page.title} | Drezdan Analytics`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage({ eyebrow: page.eyebrow, title: page.title });
}
