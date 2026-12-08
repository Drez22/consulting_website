import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../../../lib/metadata";
import { privateLendingGraph } from "../../../lib/pageGraphs";
import JsonLd from "../../../components/JsonLd";
import Arrow from "../../../components/Arrow";
import ClosingCta from "../../../components/ClosingCta";
import SectionHead from "../../../components/SectionHead";
import { featured } from "../../../content/work";
import {
  background,
  caseStudies,
  closing,
  evidenceLabel,
  faq,
  hero,
  lifecycle,
  loanTypes,
  opportunities,
  type Evidence,
} from "../../../content/privateLending";

export const metadata: Metadata = pageMetadata("privateLending");

function Paras({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t, i) => (
        <p key={t} className={i > 0 ? "mt-4" : undefined}>
          {t}
        </p>
      ))}
    </>
  );
}

function EvidenceList({ items, dark = false }: { items: Evidence[]; dark?: boolean }) {
  return (
    <ul className={`grid gap-3 border-t pt-4 ${dark ? "border-ivory/15" : "border-ink/10"}`}>
      {items.map((e) => (
        <li key={e.text} className="text-[0.875rem] leading-snug">
          <p className="eyebrow !text-[0.6875rem]">{evidenceLabel[e.kind]}</p>
          {e.href ? (
            <Link href={e.href} className="link-underlined mt-1 inline-block font-medium">
              {e.linkLabel ?? e.text}
            </Link>
          ) : (
            <p className="mt-1">{e.text}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

// Case study cards: the flagship has its own page; the other three are
// featured entries on /work, so their copy comes from work.ts.
const fdi = {
  title: "Financial Decision Intelligence Platform",
  subtitle: "From unstructured judgment to a defined, repeatable, data-driven decision-making process.",
  value:
    "A standardized financial evaluation framework that allows teams to compare resolution strategies using consistent assumptions, evaluate financial trade-offs, and preserve the rationale behind decisions.",
  figures: ["28 scenarios per asset", "1,050+ automated tests", "34 database tables"],
  href: "/work/financial-decision-intelligence",
};

function cardFor(id: string) {
  if (id === "fdi") return fdi;
  const f = featured.find((x) => x.id === id);
  if (!f) throw new Error(`Unknown featured project: ${id}`);
  return { title: f.title, subtitle: f.subtitle, value: f.value, figures: [] as string[], href: `/work#${f.id}` };
}

export default function PrivateLendingPage() {
  return (
    <>
      <JsonLd data={privateLendingGraph()} />

      {/* Hero */}
      <section className="surface-ink" aria-labelledby="pl-hero-title">
        <div className="wrap pt-14 pb-16 md:pt-20 md:pb-24 grid gap-14 lg:grid-cols-12 lg:gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="pl-hero-title" className="display mt-6">
              {hero.title}
            </h1>
            <div className="lede mt-8 max-w-2xl muted">
              <Paras items={hero.lede} />
            </div>
            {loanTypes.segments.length > 0 && (
              <p className="mt-5 max-w-2xl text-[0.9375rem] opacity-80">{loanTypes.sentence}</p>
            )}
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link href={closing.cta.href} className="btn btn-primary">
                {hero.ctaPrimary} <Arrow />
              </Link>
              <a href="#pl-work-title" className="btn btn-secondary">
                {hero.ctaSecondary}
              </a>
            </div>
          </div>
          <nav aria-label="Lending lifecycle" className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">The lending lifecycle</p>
            <ol className="mt-4 border-t border-ivory/15">
              {lifecycle.stages.map((s) => (
                <li key={s.id} className="border-b border-ivory/15">
                  <a href={`#${s.id}`} className="group flex items-baseline gap-4 py-3">
                    <span className="font-mono text-xs text-brand">{s.n}</span>
                    <span className="link opacity-90 group-hover:opacity-100">{s.name}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* Background */}
      <section className="surface-ivory" aria-labelledby="pl-background-title">
        <div className="wrap section">
          <SectionHead id="pl-background-title" eyebrow={background.eyebrow} title={background.title} />
          <div className="mt-14 grid gap-12">
            {background.items.map((b) => (
              <div key={b.label} className="grid gap-4 lg:grid-cols-12 lg:gap-8 reveal">
                <h3 className="lg:col-span-3 eyebrow !opacity-100 pt-2">{b.label}</h3>
                <div className="lg:col-span-8 text-[clamp(1.125rem,1.05rem+0.5vw,1.5rem)] leading-[1.45] tracking-[-0.01em] text-pretty">
                  <Paras items={b.body} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section className="surface-ivory border-t border-ink/10" aria-labelledby="pl-lifecycle-title">
        <div className="wrap section">
          <SectionHead id="pl-lifecycle-title" eyebrow={lifecycle.eyebrow} title={lifecycle.title} lede={<Paras items={lifecycle.lede} />} />
          <ol className="mt-14 grid border-t border-ink/15 md:grid-cols-2 lg:grid-cols-5">
            {lifecycle.stages.map((s, i) => (
              <li
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className={`scroll-mt-24 flex flex-col gap-5 md:grid md:grid-rows-subgrid md:row-span-3 md:gap-y-5 border-b border-ink/15 py-8 md:px-6 lg:border-b-0 ${
                  i % 2 === 0 ? "md:pl-0" : "md:border-l"
                } lg:px-5 ${i === 0 ? "lg:pl-0" : "lg:border-l"}`}
              >
                <div>
                  <p className="font-mono text-sm font-semibold text-brand">{s.n}</p>
                  <h3 id={`${s.id}-title`} className="mt-2 text-xl font-semibold tracking-[-0.015em] leading-tight">
                    {s.name}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-snug muted">{s.summary}</p>
                </div>
                <ul className="grid gap-2 text-[0.9375rem]">
                  {s.scope.map((c) => (
                    <li key={c} className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] bg-brand" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto md:mt-0">
                  <EvidenceList items={s.evidence} />
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 surface-ink p-8 md:p-10 grid gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="eyebrow">{lifecycle.foundation.eyebrow}</p>
              <h3 id="pl-foundation-title" className="h3 mt-4">
                {lifecycle.foundation.name}
              </h3>
              <div className="mt-4 muted text-[0.9375rem] leading-snug">
                <Paras items={lifecycle.foundation.summary} />
              </div>
            </div>
            <ul className="lg:col-span-4 lg:col-start-6 grid sm:grid-cols-2 lg:grid-cols-1 gap-x-8 border-t border-ivory/15 self-start">
              {lifecycle.foundation.items.map((c) => (
                <li key={c} className="flex items-baseline gap-3 border-b border-ivory/15 py-2.5 text-[0.9375rem]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] bg-brand" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="lg:col-span-3 lg:col-start-10 self-end">
              <EvidenceList items={lifecycle.foundation.evidence} dark />
            </div>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="surface-ink" aria-labelledby="pl-work-title">
        <div className="wrap section">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-8 mb-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">{caseStudies.eyebrow}</p>
              <h2 id="pl-work-title" className="h2 mt-5 scroll-mt-24">
                {caseStudies.title}
              </h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 self-end">
              <p className="text-pretty">{caseStudies.lede}</p>
              <p className="mt-3 text-sm muted">{caseStudies.note}</p>
            </div>
          </div>
          <ul className="grid gap-6 md:grid-cols-2">
            {caseStudies.items.map((item) => {
              const c = cardFor(item.id);
              return (
                <li key={item.id}>
                  <Link
                    href={c.href}
                    className="group flex h-full flex-col border border-ivory/15 p-6 md:p-8 transition-colors duration-200 hover:border-brand"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.12em] opacity-70">
                      Stage {item.stage} / {item.kind} / {item.status}
                    </p>
                    <h3 className="h3 mt-4 decoration-brand decoration-2 underline-offset-[5px] group-hover:underline">{c.title}</h3>
                    <p className="mt-3 muted text-pretty">{item.subtitle ?? c.subtitle}</p>
                    {c.figures.length > 0 && (
                      <p className="mt-5 font-mono text-xs uppercase tracking-[0.1em] text-brand">{c.figures.join(" / ")}</p>
                    )}
                    <div className="mt-6 border-l-2 border-brand pl-5">
                      <p className="eyebrow">{item.valueLabel}</p>
                      <p className="mt-2 font-semibold text-pretty">{c.value}</p>
                    </div>
                    <span className="mt-auto pt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium opacity-80 group-hover:opacity-100">
                      {item.id === "fdi" ? "Read the case study" : "Read the summary"} <Arrow className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Opportunities */}
      <section className="surface-ivory" aria-labelledby="pl-opportunities-title">
        <div className="wrap section">
          <SectionHead id="pl-opportunities-title" eyebrow={opportunities.eyebrow} title={opportunities.title} lede={<Paras items={opportunities.lede} />} />
          <ul className="mt-14 grid md:grid-cols-2 md:gap-x-10 border-t border-ink/15">
            {opportunities.items.map((o) => (
              <li key={o.title} className="border-b border-ink/15 py-7 reveal">
                <h3 className="text-lg font-semibold tracking-[-0.01em]">{o.title}</h3>
                <p className="mt-2 text-pretty">{o.body}</p>
                {o.related && (
                  <p className="mt-3 text-sm muted">
                    <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em]">Related experience: </span>
                    {o.related}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="surface-ivory border-t border-ink/10" aria-labelledby="pl-faq-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow">{faq.eyebrow}</p>
            <h2 id="pl-faq-title" className="h3 mt-5">
              {faq.title}
            </h2>
          </div>
          <dl className="lg:col-span-7 lg:col-start-6 border-t border-ink/15">
            {faq.items.map((f) => (
              <div key={f.q} className="border-b border-ink/15 py-7">
                <dt>
                  <h3 className="font-semibold text-lg tracking-[-0.01em] text-pretty">{f.q}</h3>
                </dt>
                <dd className="mt-3">
                  <p className="muted text-pretty">{f.a}</p>
                  {f.more && (
                    <Link href={f.more.href} className="link-underlined mt-3 inline-block text-[0.9375rem] font-medium">
                      {f.more.label}
                    </Link>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ClosingCta title={closing.title} body={closing.body} cta={closing.cta} />
    </>
  );
}
