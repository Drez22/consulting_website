import { ogImage, ogSize } from "./lib/og";

export const alt = "Drezdan Analytics. Strategy. Engineering. Execution.";
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return ogImage({ title: "Business strategy meets technical execution." });
}
