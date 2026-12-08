import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import Link from "next/link";
import Arrow from "../../components/Arrow";
import ClosingCta from "../../components/ClosingCta";
import LifecycleTimeline from "../../components/LifecycleTimeline";
import PracticeBand from "../../components/PracticeBand";
import SectionHead from "../../components/SectionHead";
import { practices } from "../../content/practices";
import JsonLd from "../../components/JsonLd";
import { capabilitiesGraph } from "../../lib/pageGraphs";

export const metadata: Metadata = pageMetadata("capabilities");

const models = [
  {
    name: "Project delivery",
    body: "For a defined initiative with a clear outcome. I scope the work, then lead it from discovery through deployment and handover.",
  },
  {
    name: "Fractional data and AI leadership",
    body: "For organizations that need continuity across initiatives. I work alongside your leadership and teams on an ongoing basis, with an agreed scope and cadence.",
  },
];

export default function CapabilitiesPage() {
  return (
    <>
      <JsonLd data={capabilitiesGraph()} />
      <section className="surface-ivory">
        <div className="wrap pt-16 pb-20 md:pt-24 md:pb-28 grid gap-10 lg:grid-cols-12 lg:gap-8 items-end">
          <SectionHead
            as="h1"
            className="lg:col-span-8"
            eyebrow="Capabilities"
            title="Four practices. One accountable partner."
            lede="I help leaders decide what to build, then I build it: the strategy, the data foundation, the models and the applications that put them to work."
          />
          <nav aria-label="Practices" className="lg:col-span-4">
            <ol className="border-t border-ink/15">
              {practices.map((p) => (
                <li key={p.id} className="border-b border-ink/15">
                  <a href={`#${p.id}`} className="flex items-baseline gap-4 py-3 group">
                    <span className="font-mono text-xs opacity-70">{p.n}</span>
                    <span className="link">{p.name}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {practices.map((p, i) => (
        <PracticeBand key={p.id} practice={p} index={i} detailed />
      ))}

      <section id="how-i-work" className="surface-ivory scroll-mt-16 border-t border-ink/10" aria-labelledby="how-title">
        <div className="wrap section">
          <SectionHead
            id="how-title"
            eyebrow="How I work"
            title="One partner. The entire solution lifecycle."
            lede="Seven stages from first conversation to adoption. Phases can overlap, and an engagement can begin wherever the business needs it most."
            className="mb-16 md:mb-24"
          />
          <LifecycleTimeline />
        </div>
      </section>

      <section className="surface-ink" aria-labelledby="models-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <SectionHead className="lg:col-span-5" id="models-title" eyebrow="Engagement models" title="Two ways to work together." />
          <div className="lg:col-span-6 lg:col-start-7">
            {models.map((m, i) => (
              <div key={m.name} className="border-t border-ivory/15 py-8 reveal">
                <p className="font-mono text-xs opacity-70">0{i + 1}</p>
                <h3 className="h3 mt-3">{m.name}</h3>
                <p className="mt-3 muted">{m.body}</p>
              </div>
            ))}
            <div className="border-t border-ivory/15 pt-8">
              <p className="muted">Not sure which fits? Many engagements start with an assessment.</p>
              <Link href="/assessment" className="btn btn-secondary mt-6">
                Start with an Assessment <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
