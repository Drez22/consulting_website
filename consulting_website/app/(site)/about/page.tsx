import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import Image from "next/image";
import Link from "next/link";
import ClosingCta from "../../components/ClosingCta";
import { principles } from "../../content/principles";
import JsonLd from "../../components/JsonLd";
import { graph, ids, routeNodes } from "../../lib/jsonld";

export const metadata: Metadata = pageMetadata("about");

const career = [
  { when: "2026", what: "Founded Drezdan Analytics" },
  { when: "2023", what: "Product Data Analyst, Huntington Bank" },
  { when: "2023", what: "Data Analyst, Upright Lending" },
  { when: "2021", what: "Data Analyst Intern, Upright Lending" },
];

const education = [
  { label: "Education", what: "B.S. in Data Science, John Carroll University" },
  { label: "Ongoing Education", what: "YouTube, relentless curiosity, and the pursuit of self-learning." },
];

const philosophy = ["Lead with humility.", "Listen with empathy.", "Execute with intention."];

const industries = ["Private Lending", "Banking", "Financial Services", "Legal Services"];

const functions = [
  "Executive Leadership",
  "Operations & Servicing",
  "Sales & Marketing",
  "Data & Technology",
  "Credit & Risk",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph(routeNodes("about", { type: "AboutPage", extra: { mainEntity: { "@id": ids.person } } }))} />
      <section className="surface-ivory">
        <div className="wrap pt-16 pb-20 md:pt-24 md:pb-28 grid gap-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
            <p className="eyebrow">About</p>
            <h1 className="display mt-6">Tell me your business problems!</h1>
            <div className="lede mt-8 grid gap-5 max-w-2xl">
              <p>
                I&apos;m Drezdan Dale, and I genuinely love listening to people talk about their business problems and
                figuring out how to solve them with technology. It&apos;s like chess to me!
              </p>
              <p className="muted">
                In 2026, I founded Drezdan Analytics, a data, AI, and technology consultancy, to do exactly
                that. I wanted to work with businesses that need someone who understands both the problem and the build,
                from the first conversation through implementation.
              </p>
            </div>
            <h2 className="h3 mt-14">How did I get here?</h2>
            <div className="lede mt-6 grid gap-5 max-w-2xl">
              <p className="muted">
                I started as a data analyst intern at{" "}
                <Link href="/industries/private-lending" className="link-underlined">
                  a private lender
                </Link>
                , and within months, I was the only data person in
                the company. I built much of the reporting logic its underwriting, sales, and servicing teams relied on,
                then helped rebuild that foundation in a new data warehouse and BI platform, working directly with
                business leaders to validate the definitions behind their metrics.
              </p>
              <p className="muted">
                At Huntington Bank, I worked across deposit and digital products, sizing marketing campaigns, supporting a
                large account migration initiative, and owning the performance metrics behind a digital product launch
                that I presented to leadership each week.
              </p>
              <p className="muted">
                These experiences taught me that the most interesting challenges rarely begin with technology. They
                begin with people, processes, and business problems that technology can help solve.
              </p>
            </div>
            <h2 className="h3 mt-14">What I believe</h2>
            <div className="lede mt-6 grid gap-5 max-w-2xl">
              <p>I believe the best solutions start with listening.</p>
              <p className="muted">
                Before recommending a tool, building a model, or writing a line of code, I want to understand your
                business, your people, and what you&apos;re trying to accomplish.
              </p>
              <p className="muted">
                I believe in leading with humility, approaching problems with curiosity, and being transparent throughout
                the process. I don&apos;t pretend to have every answer, but I genuinely enjoy the process of finding them.
              </p>
              <p className="muted">
                When you work with Drezdan Analytics, you work directly with me. I&apos;m invested in understanding your
                business and building solutions that make a meaningful difference.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
            <Image
              src="/drez-headshot.jpg"
              alt="Drezdan Dale"
              width={720}
              height={900}
              priority
              quality={90}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 100vw"
              className="w-full max-w-md h-auto"
            />
            <p className="eyebrow mt-12">Career Journey</p>
            <dl className="mt-4 border-t border-ink/15">
              {career.map((c) => (
                <div key={c.what} className="flex gap-6 border-b border-ink/15 py-3">
                  <dt className="font-mono text-sm opacity-70 w-12 shrink-0">{c.when}</dt>
                  <dd>{c.what}</dd>
                </div>
              ))}
            </dl>
            <dl className="mt-10 grid gap-6">
              {education.map((e) => (
                <div key={e.label}>
                  <dt className="eyebrow">{e.label}</dt>
                  <dd className="mt-2">{e.what}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:pt-24 pb-4">
            <span aria-hidden="true" className="block h-1 w-12 bg-brand mb-6" />
            <p className="eyebrow">My Philosophy</p>
            <p className="mt-5 text-[clamp(1.75rem,1.3rem+1.1vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.03em]">
              {philosophy.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <section className="surface-ivory border-t border-ink/10" aria-labelledby="clients-title">
        <div className="wrap py-16 md:py-24 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="eyebrow">Who I work with</p>
            <h2 id="clients-title" className="h2 mt-5">
              Across industries. Across business functions.
            </h2>
            <p className="lede muted mt-6 max-w-md">
              Different industries. Different challenges. The same curiosity about how businesses can operate better.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 grid gap-12 sm:grid-cols-2 sm:gap-8 content-start">
            {[
              { label: "Industries", items: industries },
              { label: "Business Functions", items: functions },
            ].map((group) => (
              <div key={group.label}>
                <h3 className="eyebrow">{group.label}</h3>
                <ul className="mt-4 border-t border-ink/15">
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-ink/15 py-3 text-lg font-semibold tracking-[-0.01em]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-ink" aria-labelledby="principles-title">
        <div className="wrap section !pb-12 md:!pb-16">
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

      <ClosingCta
        title="Enough about me. Tell me about you."
        body="I'd love to hear about your business, the challenges you're facing, and what you're working toward. We can figure out the technology together."
      />
    </>
  );
}
