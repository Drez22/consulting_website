import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "../../components/Arrow";
import ClosingCta from "../../components/ClosingCta";
import SectionHead from "../../components/SectionHead";
import { collection, featured } from "../../content/work";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Case studies in decision intelligence, applied AI, data engineering and custom enterprise applications. Clients are anonymized.",
};

export default function WorkPage() {
  return (
    <>
      {/* Featured enterprise work */}
      <section className="surface-ivory" aria-labelledby="featured-title">
        <div className="wrap pt-16 pb-20 md:pt-24 md:pb-32">
          <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:gap-8 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow">Featured</p>
              <h1 id="featured-title" className="h2 mt-5">
                Enterprise work
              </h1>
            </div>
            <p className="lede muted lg:col-span-5 lg:col-start-8">
              Each project starts with a business problem. Here is what I built and what changed. Client names are withheld.
            </p>
          </div>
          <div className="border-t border-ink/15">
            {featured.map((f, i) => (
              <article key={f.id} id={f.id} className="scroll-mt-24 grid gap-6 lg:grid-cols-12 lg:gap-8 border-b border-ink/15 py-10 md:py-12 reveal">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs opacity-70">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="h3 mt-3">{f.title}</h3>
                  <p className="mt-3 text-sm muted">{f.summary}</p>
                </div>
                <div className="lg:col-span-7 lg:col-start-6 grid gap-6 md:grid-cols-2 md:gap-8">
                  <div>
                    <p className="eyebrow">Context</p>
                    <p className="mt-2">{f.challenge}</p>
                  </div>
                  <div>
                    <p className="eyebrow">Solution</p>
                    <p className="mt-2">{f.built}</p>
                  </div>
                  <p className="md:col-span-2 font-mono text-xs uppercase tracking-[0.1em] opacity-70">{f.tags.join(" / ")}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship */}
      <section className="surface-ink" aria-labelledby="flagship-title">
        <Link href="/work/financial-decision-intelligence" className="group block">
          <div className="wrap py-20 md:py-28 grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow">Flagship / Custom Enterprise Solutions</p>
              <h2 id="flagship-title" className="h2 mt-5 group-hover:underline decoration-brand decoration-2 underline-offset-[6px]">
                Financial Decision Intelligence Platform
              </h2>
              <p className="lede mt-6 muted max-w-2xl">
                From unstructured, judgment-led evaluation to a defined, repeatable, data-driven decision-making framework
                for a private lender&apos;s distressed assets.
              </p>
              <p className="mt-10 inline-flex items-center gap-2 font-semibold">
                Read the case study <Arrow />
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 border-l-2 border-brand pl-6">
              <p className="font-bold leading-none tracking-[-0.06em] text-[clamp(6rem,4rem+8vw,10rem)]">28</p>
              <p className="mt-3 font-semibold">financial scenarios per asset</p>
              <p className="mt-1 text-sm muted">Monthly cash flow, NPV and profitability for each</p>
            </div>
          </div>
        </Link>
      </section>

      {/* Curated collection */}
      <section className="surface-ivory" aria-labelledby="collection-title">
        <div className="wrap section">
          <SectionHead
            id="collection-title"
            eyebrow="Collection"
            title="More work, by practice"
            lede="A curated index of earlier projects. Each one follows the same thread: a business problem, a system, an outcome."
            className="mb-16"
          />
          <div className="grid gap-16">
            {collection.map((group) => (
              <div key={group.practice} className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                <h3 className="lg:col-span-3 eyebrow !opacity-100 pt-1">{group.practice}</h3>
                <ul className="lg:col-span-9 border-t border-ink/15">
                  {group.items.map((item) => (
                    <li key={item.id} id={item.id} className="scroll-mt-24 border-b border-ink/15 py-8 grid gap-4 md:grid-cols-9 md:gap-8">
                      <h4 className="md:col-span-3 text-lg font-semibold tracking-[-0.01em]">{item.title}</h4>
                      <div className="md:col-span-6 grid gap-3">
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
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta title="Have a problem like these?" />
    </>
  );
}
