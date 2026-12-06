import type { Metadata } from "next";
import Image from "next/image";
import ClosingCta from "../../components/ClosingCta";
import { principles } from "../../content/principles";

export const metadata: Metadata = {
  title: "About",
  description:
    "Drezdan Analytics is a founder-led data, AI and technology consultancy. Meet Drezdan Dale and the principles behind the work.",
};

const career = [
  { when: "2021", what: "Data Analyst Intern, Upright Lending" },
  { when: "2023", what: "Data Analyst, Upright Lending" },
  { when: "2023", what: "Product Data Analyst, Huntington Bank" },
  { when: "2026", what: "Founded Drezdan Analytics" },
];

const clients = ["Private lenders", "Banks", "Go-to-market teams", "Legal services and litigation support"];

export default function AboutPage() {
  return (
    <>
      <section className="surface-ivory">
        <div className="wrap pt-16 pb-20 md:pt-24 md:pb-28 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 lg:order-2 lg:col-start-6">
            <p className="eyebrow">About</p>
            <h1 className="display mt-6">You work directly with me.</h1>
            <div className="lede mt-8 grid gap-5 max-w-2xl">
              <p>
                I am Drezdan Dale, and Drezdan Analytics is my founder-led data, AI and technology consultancy. I take
                business problems from the first conversation through enterprise deployment, and I stay accountable for
                the result.
              </p>
              <p className="muted">
                I started as a data analyst intern at a private lender, and within months I was the only data person in the
                company. I built most of the reporting logic its underwriting, sales and servicing teams relied on, then
                rebuilt that foundation in a new warehouse and BI tool with business leaders signing off on every
                definition.
              </p>
              <p className="muted">
                At Huntington Bank I worked on deposit and digital products: sizing campaigns, supporting a large account
                migration framework and owning the metrics behind a digital product launch, presented to leadership every
                week. In 2026 I started Drezdan Analytics to do that work end to end, for businesses that need someone who
                understands both the problem and the build.
              </p>
              <p className="muted">
                When a project needs specialized support, I tell you who is involved and why before they start.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 lg:order-1">
            <Image
              src="/drez-headshot.jpg"
              alt="Drezdan Dale"
              width={320}
              height={400}
              priority
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 100vw"
              className="w-full max-w-md h-auto"
            />
            <dl className="mt-8 border-t border-ink/15">
              {career.map((c) => (
                <div key={c.what} className="flex gap-6 border-b border-ink/15 py-3">
                  <dt className="font-mono text-sm opacity-70 w-12 shrink-0">{c.when}</dt>
                  <dd>{c.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="surface-ivory border-t border-ink/10" aria-labelledby="clients-title">
        <div className="wrap py-16 md:py-20 grid gap-8 lg:grid-cols-12 lg:gap-8 items-baseline">
          <h2 id="clients-title" className="lg:col-span-4 eyebrow !opacity-100">
            Who I work with
          </h2>
          <ul className="lg:col-span-8 flex flex-wrap gap-x-10 gap-y-3 text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] font-semibold tracking-[-0.02em]">
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-ink" aria-labelledby="principles-title">
        <div className="wrap section">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-8 mb-14 md:mb-20">
            <div className="lg:col-span-6">
              <p className="eyebrow">Operating principles</p>
              <h2 id="principles-title" className="h2 mt-5">
                Principles I operate by.
              </h2>
            </div>
            <p className="lg:col-span-5 lg:col-start-8 self-end lede muted">
              The values that guide how I show up for every client and every engagement.
            </p>
          </div>
          <ol className="border-t border-ivory/15">
            {principles.map((p, i) => (
              <li key={p.title} className="grid gap-3 md:grid-cols-12 md:gap-8 border-b border-ivory/15 py-8 md:py-10 reveal">
                <span className="md:col-span-1 font-mono text-sm opacity-70 pt-2" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="md:col-span-6 text-[clamp(1.5rem,1.2rem+1.4vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.03em]">
                  {p.title}
                </h3>
                <p className="md:col-span-5 lede muted md:pt-1.5">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
