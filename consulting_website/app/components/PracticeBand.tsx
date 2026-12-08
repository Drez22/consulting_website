import Link from "next/link";
import type { Practice } from "../content/practices";
import Arrow from "./Arrow";
import PracticeArt from "./PracticeArt";

// One immersive editorial band per practice. Surfaces alternate; the
// illustration switches sides so consecutive bands read differently.
export default function PracticeBand({
  practice,
  index,
  detailed = false,
}: {
  practice: Practice;
  index: number;
  detailed?: boolean;
}) {
  const dark = index % 2 === 0;
  const flip = index % 2 === 1;
  return (
    <section id={practice.id} className={`${dark ? "surface-ink" : "surface-ivory"} scroll-mt-16`} aria-labelledby={`${practice.id}-title`}>
      <div className="wrap py-20 md:py-28 grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
        <div className={`lg:col-span-6 reveal ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
          <p className="eyebrow">Practice {practice.n}</p>
          <h3 id={`${practice.id}-title`} className="h2 mt-4">
            {practice.name}
          </h3>
          <p className="lede mt-6 max-w-xl">{practice.promise}</p>

          <ul className="mt-10 max-w-xl border-t rule">
            {practice.capabilities.map((c) => (
              <li key={c} className="flex items-baseline gap-4 border-b rule py-3">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] bg-brand" />
                <span>{c}</span>
              </li>
            ))}
          </ul>

          <Link href={practice.proof.href} className="group mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-medium opacity-80 hover:opacity-100 transition-opacity duration-150">
            <span className="link">See this capability in practice</span>
            <span className="sr-only">: {practice.proof.title}</span>
            <Arrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[3px]" />
          </Link>

          {detailed && (
            <div className="mt-8">
              <p className="eyebrow">Related work</p>
              <ul className="mt-3 flex flex-col gap-2">
                {practice.work.map((w) => (
                  <li key={w.href}>
                    <Link href={w.href} className="link-underlined inline-flex items-center gap-2">
                      {w.title}
                    </Link>
                  </li>
                ))}
              </ul>
              {practice.industries?.map((ind) => (
                <Link key={ind.href} href={ind.href} className="link-underlined mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-medium">
                  {ind.label}
                </Link>
              ))}
            </div>
          )}
        </div>
        <div className={`lg:col-span-5 ${flip ? "lg:order-1" : "lg:col-start-8"}`}>
          <PracticeArt id={practice.id} className="max-w-md mx-auto lg:max-w-none" />
        </div>
      </div>
      {!detailed && index === 3 && (
        <div className="wrap pb-20 -mt-6">
          <Link href="/capabilities" className="btn btn-secondary">
            All capabilities and how I work <Arrow />
          </Link>
        </div>
      )}
    </section>
  );
}
