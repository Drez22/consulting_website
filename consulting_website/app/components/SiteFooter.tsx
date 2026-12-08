import Link from "next/link";
import { contactCta, nav, site } from "../content/site";
import CurrentYear from "./CurrentYear";
import { industryHref, publishedIndustries } from "../content/industries";
import Logo from "./Logo";

export default function SiteFooter() {
  return (
    <footer className="surface-ink border-t border-ivory/10">
      <div className="wrap py-14 md:py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-[0.9375rem] muted">A founder-led data, AI and technology consultancy.</p>
          <p className="mt-1 max-w-sm text-[0.9375rem] muted">{site.tagline}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-y-2.5 text-[0.9375rem]">
            {[...nav, contactCta].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link opacity-80 hover:opacity-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {publishedIndustries.length > 0 && (
            <div className="mt-6">
              <p className="eyebrow">Industries</p>
              <ul className="mt-2.5 grid grid-cols-2 gap-y-2.5 text-[0.9375rem]">
                {publishedIndustries.map((name) => (
                  <li key={name}>
                    <Link href={industryHref(name)!} className="link opacity-80 hover:opacity-100">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>
        <div className="md:col-span-3 text-[0.9375rem] flex flex-col gap-2.5">
          <a href={`mailto:${site.email}`} className="link opacity-80 hover:opacity-100 self-start">
            {/* Allow a line break after "@" so the address fits narrow footer columns. */}
            {site.email.split("@")[0]}@<wbr />
            {site.email.split("@")[1]}
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link opacity-80 hover:opacity-100 self-start">
            LinkedIn
          </a>
        </div>
      </div>
      <div className="wrap pb-10 text-xs muted font-mono">
        &copy; <CurrentYear fallback={new Date().getFullYear()} /> {site.legalName}
        <Link href="/privacy" className="link opacity-80 hover:opacity-100 ml-6">
          Privacy
        </Link>
      </div>
    </footer>
  );
}
