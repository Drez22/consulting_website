import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "./components/Arrow";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found",
  openGraph: { title: "Page not found | Drezdan Analytics" },
};

const links = [
  { label: "Selected Work", href: "/work" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Insights", href: "/insights" },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pt-16">
        <section className="surface-ivory">
          <div className="wrap pt-16 pb-24 md:pt-24 md:pb-32 max-w-3xl">
            <p className="eyebrow">404</p>
            <h1 className="display mt-6">This page could not be found.</h1>
            <p className="lede mt-8 muted max-w-xl">It may have moved, or the link may be out of date.</p>
            <ul className="mt-12 border-t border-ink/15 max-w-md">
              {links.map((l) => (
                <li key={l.href} className="border-b border-ink/15">
                  <Link href={l.href} className="flex items-center justify-between py-4 font-semibold group">
                    <span className="link">{l.label}</span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-primary mt-10">
              Let&apos;s Talk <Arrow />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
