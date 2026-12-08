import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import Link from "next/link";
import Arrow from "../../components/Arrow";
import ClosingCta from "../../components/ClosingCta";
import OpenOnHash from "../../components/OpenOnHash";
import { collection, featured } from "../../content/work";
import JsonLd from "../../components/JsonLd";
import { workGraph } from "../../lib/pageGraphs";
import { industryHref } from "../../content/industries";

export const metadata: Metadata = pageMetadata("work");

const pad = (n: number) => String(n).padStart(2, "0");

export default function WorkPage() {
  return (
    <>
      <JsonLd data={workGraph()} />
      <OpenOnHash />

      {/* 1 Introduction: compact, so the work starts above the fold */}
      <section className="surface-ivory">
        <div className="wrap pt-14 pb-14 md:pt-20 md:pb-16 grid gap-8 lg:grid-cols-12 lg:gap-8 lg:items-end">
          <div className="lg:col-span-6">
            <p className="eyebrow">Selected Work</p>
            <h1 className="h2 mt-5">Business problems. Real solutions.</h1>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="lede muted">
              Every engagement starts with a business problem, not a technology. Explore how I&apos;ve helped
              organizations modernize their data, apply AI, and engineer solutions to complex operational and strategic
              challenges.
            </p>
            <p className="mt-4 text-sm muted">Client names and proprietary details have been withheld where appropriate.</p>
          </div>
        </div>
      </section>

      {/* 2 Flagship teaser: the whole band is the link */}
      <section className="surface-ink" aria-labelledby="flagship-title">
        <Link
          href="/work/financial-decision-intelligence"
          className="group block transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--color-ink)_94%,var(--color-brand))] focus-visible:outline-offset-[-6px]"
        >
          <div className="wrap py-16 md:py-24 grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow">Flagship case study / Private lending</p>
              <h2 id="flagship-title" className="h2 mt-5 decoration-brand decoration-2 underline-offset-[6px] group-hover:underline">
                Financial Decision Intelligence Platform
              </h2>
              <p className="lede mt-6 muted max-w-2xl">
                I designed and engineered a custom financial platform that enables a private lender to compare distressed
                asset resolution strategies, evaluate projected financial outcomes, and make more informed decisions.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                <span className="btn btn-primary">
                  Explore the Case Study <Arrow />
                </span>
                <span className="text-sm muted max-w-xs">Includes an interactive scenario explorer and enterprise architecture overview.</span>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 border-l-2 border-brand pl-6">
              <p className="font-bold leading-none tracking-[-0.06em] text-[clamp(6rem,4rem+8vw,10rem)] text-brand">28</p>
              <p className="mt-3 font-semibold">Comparable financial scenarios per asset</p>
              <p className="mt-2 text-sm muted">
                Monthly cash flow, net present value, and profitability modeled across alternative resolution strategies.
              </p>
            </div>
          </div>
        </Link>
      </section>

      {/* 3 Featured engagements */}
      <section className="surface-ivory" aria-labelledby="featured-title">
        <div className="wrap section">
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:gap-8 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow">Featured engagements</p>
              <h2 id="featured-title" className="h2 mt-5">
                Enterprise work.
              </h2>
            </div>
            <p className="lede muted lg:col-span-5 lg:col-start-8">
              Selected examples of business strategy translated into data, AI, and technology solutions.
            </p>
          </div>
          <div className="border-t border-ink/15">
            {featured.map((f, i) => (
              <article key={f.id} id={f.id} className="scroll-mt-24 grid gap-8 lg:grid-cols-12 lg:gap-8 border-b border-ink/15 py-12 md:py-14 reveal">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] opacity-70">
                    {pad(i + 1)}
                    {f.industry && (
                      <span>
                        {" / "}
                        {industryHref(f.industry) ? (
                          <Link href={industryHref(f.industry)!} className="link">
                            {f.industry}
                          </Link>
                        ) : (
                          f.industry
                        )}
                      </span>
                    )}
                  </p>
                  <h3 className="h3 mt-3">{f.title}</h3>
                  <p className="mt-4 text-[1.0625rem] leading-snug font-medium text-pretty">{f.subtitle}</p>
                </div>
                <div className="lg:col-span-7 lg:col-start-6">
                  <div className="grid gap-6 md:grid-cols-2 md:gap-8">
                    <div>
                      <p className="eyebrow">Context</p>
                      <p className="mt-2 muted">{f.context}</p>
                    </div>
                    <div>
                      <p className="eyebrow">Solution</p>
                      <p className="mt-2">{f.solution}</p>
                    </div>
                  </div>
                  <div className="mt-8 border-l-2 border-brand pl-5">
                    <p className="eyebrow">Business value</p>
                    <p className="mt-2 font-semibold text-pretty">{f.value}</p>
                  </div>
                  <p className="mt-8 font-mono text-xs uppercase tracking-[0.1em] opacity-75">{f.tags.join(" / ")}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Additional work, grouped by practice */}
      <section className="surface-ivory border-t border-ink/10" aria-labelledby="collection-title">
        <div className="wrap section">
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:gap-8 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow">Additional experience</p>
              <h2 id="collection-title" className="h2 mt-5">
                Explore work by practice.
              </h2>
            </div>
            <p className="lede muted lg:col-span-5 lg:col-start-8">
              Additional examples of how I&apos;ve helped organizations solve complex problems across data, AI, and
              technology.
            </p>
          </div>
          <div className="border-t border-ink/15">
            {collection.map((group) => (
              <details key={group.practice} open={group.practice === "Data Engineering & Architecture"} className="group/practice border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-6 md:py-7 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand [&::-webkit-details-marker]:hidden [&:hover_.h3]:opacity-80">
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-brand" />
                  <span className="h3 flex-1">{group.practice}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] opacity-70">
                    {group.items.length} {group.items.length === 1 ? "project" : "projects"}
                  </span>
                  <span aria-hidden="true" className="relative ml-2 h-4 w-4 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                    <span className="absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-200 group-open/practice:scale-y-0" />
                  </span>
                </summary>
                <ul className="pb-6 lg:pl-[1.625rem]">
                  {group.items.map((item) => (
                    <li key={item.id} id={item.id} className="scroll-mt-24 border-t border-ink/10 py-8 grid gap-4 md:grid-cols-12 md:gap-8">
                      <h3 className="md:col-span-4 text-lg font-semibold tracking-[-0.01em]">{item.title}</h3>
                      <div className="md:col-span-8 grid gap-3">
                        <p className="muted">{item.context}</p>
                        <p>{item.solution}</p>
                        {item.outcome && (
                          <p className="flex gap-3 font-semibold">
                            <span aria-hidden="true" className="mt-[0.7em] h-px w-5 shrink-0 bg-brand" />
                            {item.outcome}
                          </p>
                        )}
                        {item.link && (
                          <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold link-underlined self-start">
                            {item.link.label} <Arrow up />
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title="What problem are you trying to solve?"
        body="You don't need to have the technology figured out. Let's start with the business problem and determine what the right solution looks like."
      />
    </>
  );
}
