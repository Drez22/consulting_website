import Link from "next/link";
import type { ReactNode } from "react";
import Arrow from "./Arrow";

/*
  Building blocks for dedicated case studies. The Financial Decision
  Intelligence Platform is the reference; future case studies compose the
  same pieces in the same order and add their own demonstration section:
  CaseHero, CaseNarrative, (demo), CaseStats, CaseCapabilities,
  CaseDisclosure, then ClosingCta.
*/

export function CaseHero({
  eyebrow,
  title,
  lede,
  metric,
  tags,
  jump,
}: {
  eyebrow: ReactNode;
  title: string;
  lede: string;
  metric?: { value: string; label: string };
  tags?: string[];
  jump?: { label: string; href: string };
}) {
  return (
    <section className="surface-ink">
      <div className="wrap pt-12 pb-20 md:pt-16 md:pb-28">
        <Link href="/work" className="link font-mono text-xs uppercase tracking-[0.12em] opacity-80 hover:opacity-100">
          <span aria-hidden="true">← </span>Selected Work
        </Link>
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display mt-6">{title}</h1>
            <p className="lede mt-8 max-w-2xl muted">{lede}</p>
            {jump && (
              <a href={jump.href} className="mt-8 inline-flex items-center gap-2 font-semibold opacity-90 hover:opacity-100">
                <span className="link">{jump.label}</span>
                <span aria-hidden="true">↓</span>
              </a>
            )}
          </div>
          {metric && (
            <div className="lg:col-span-4 border-l-2 border-brand pl-6">
              <p className="font-bold leading-none tracking-[-0.06em] text-[clamp(6rem,4rem+8vw,10rem)] text-brand">{metric.value}</p>
              <p className="mt-3 font-semibold">{metric.label}</p>
            </div>
          )}
        </div>
        {tags && <p className="mt-14 font-mono text-xs uppercase tracking-[0.1em] opacity-70">{tags.join(" / ")}</p>}
      </div>
    </section>
  );
}

export function CaseNarrative({ items }: { items: { label: string; body: string }[] }) {
  return (
    <section className="surface-ivory" aria-label={items.map((i) => i.label).join(", ")}>
      <div className="wrap section grid gap-16">
        {items.map((s) => (
          <div key={s.label} className="grid gap-4 lg:grid-cols-12 lg:gap-8 reveal">
            <h2 className="lg:col-span-3 eyebrow !opacity-100 pt-2">{s.label}</h2>
            <p className="lg:col-span-8 text-[clamp(1.25rem,1.1rem+0.7vw,1.75rem)] leading-[1.45] tracking-[-0.01em] text-pretty">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CaseSectionHead({ eyebrow, title, id, children }: { eyebrow: string; title: string; id: string; children?: ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-8 mb-12">
      <div className="lg:col-span-6">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="h2 mt-5">
          {title}
        </h2>
      </div>
      {children && <div className="lg:col-span-5 lg:col-start-8 self-end grid gap-4">{children}</div>}
    </div>
  );
}

export function CaseStats({ eyebrow, title, stats }: { eyebrow: string; title?: string; stats: { value: string; label: string }[] }) {
  return (
    <section className="surface-ivory" aria-labelledby="stats-title">
      <div className="wrap section">
        <p className="eyebrow">{eyebrow}</p>
        {title ? (
          <h2 id="stats-title" className="h3 mt-5 max-w-2xl">
            {title}
          </h2>
        ) : (
          <h2 id="stats-title" className="sr-only">
            {eyebrow}
          </h2>
        )}
        <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-ink/15">
          {stats.map((p, i) => (
            <div key={p.value + p.label} className={`py-8 pr-6 border-b lg:border-b-0 border-ink/15 reveal ${i % 2 === 1 ? "pl-6 border-l" : ""} ${i > 0 ? "lg:pl-6 lg:border-l" : ""}`}>
              <dt className="text-5xl md:text-6xl font-bold tracking-[-0.04em]">{p.value}</dt>
              <dd className="mt-3 muted text-[0.9375rem] leading-snug">{p.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CaseCapabilities({ eyebrow, title, items }: { eyebrow: string; title: string; items: { title: string; body: string }[] }) {
  return (
    <section className="surface-ivory border-t border-ink/10" aria-labelledby="arch-title">
      <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="arch-title" className="h3 mt-5">
            {title}
          </h2>
        </div>
        <ul className="lg:col-span-7 lg:col-start-6 border-t border-ink/15">
          {items.map((c) => (
            <li key={c.title} className="grid gap-2 md:grid-cols-7 md:gap-8 border-b border-ink/15 py-6 reveal">
              <h3 className="md:col-span-3 font-semibold">{c.title}</h3>
              <p className="md:col-span-4 muted">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CaseDisclosure({ children }: { children: ReactNode }) {
  return (
    <section className="surface-ivory border-t border-ink/10">
      <div className="wrap py-12 flex flex-wrap items-center justify-between gap-6">
        <p className="text-sm muted max-w-xl">{children}</p>
        <Link href="/work" className="btn btn-secondary">
          Explore More Selected Work <Arrow />
        </Link>
      </div>
    </section>
  );
}
