import Image from "next/image";
import Link from "next/link";
import Arrow from "../components/Arrow";
import AssessmentDiagram from "../components/AssessmentDiagram";
import ClosingCta from "../components/ClosingCta";
import HeroSystem from "../components/HeroSystem";
import LifecycleTimeline from "../components/LifecycleTimeline";
import PracticeBand from "../components/PracticeBand";
import SectionHead from "../components/SectionHead";
import { practices } from "../content/practices";
import { formatEventDate, getVisibleEvents } from "../events/data";

const pillars = [
  { name: "Strategy", line: "Identify the right problems." },
  { name: "Engineering", line: "Build the right solutions." },
  { name: "Execution", line: "Deliver lasting capabilities." },
];

export default function Home() {
  const latestEvent = [...getVisibleEvents()].sort((a, b) => b.date.localeCompare(a.date))[0];

  return (
    <>
      {/* 01 Hero */}
      <section className="surface-ink" aria-labelledby="hero-title">
        <div className="wrap pt-14 pb-20 md:pt-24 md:pb-28 grid gap-14 lg:grid-cols-12 lg:gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">Strategy. Engineering. Execution.</p>
            <h1 id="hero-title" className="display mt-6">
              From complex business problems to <span className="sm:whitespace-nowrap">enterprise-ready</span> solutions.
            </h1>
            <p className="lede mt-8 max-w-2xl muted">
              I work directly with business leaders to identify opportunities, architect solutions and build the data, AI
              and software systems that bring them to life. From discovery through enterprise deployment, I connect
              business strategy with technical execution.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link href="/work" className="btn btn-primary">
                Explore My Work <Arrow />
              </Link>
              <Link href="/assessment" className="btn btn-secondary">
                Start with an Assessment
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroSystem />
          </div>
        </div>
      </section>

      {/* 02 Three pillars */}
      <section className="surface-ivory" aria-label="Strategy, Engineering, Execution">
        <div className="wrap py-16 md:py-20">
          <ol className="grid md:grid-cols-3 border-t border-ink/15">
            {pillars.map((p, i) => (
              <li key={p.name} className={`py-8 md:py-10 md:pr-8 border-b md:border-b-0 border-ink/15 ${i > 0 ? "md:pl-8 md:border-l" : ""} reveal`}>
                <p className="font-mono text-xs opacity-70">0{i + 1}</p>
                <p className="mt-4 text-3xl md:text-4xl font-bold tracking-[-0.03em]">{p.name}</p>
                <p className="mt-2 text-lg muted">{p.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 Lifecycle */}
      <section className="surface-ivory" aria-labelledby="lifecycle-title">
        <div className="wrap pb-24 md:pb-36">
          <SectionHead
            id="lifecycle-title"
            eyebrow="How I work"
            title="One partner. The entire solution lifecycle."
            lede="Most technology initiatives require coordination across business leaders, data teams, engineers and external vendors. I work directly with leaders and their teams across these disciplines, from discovery through deployment and ongoing improvement. That means continuity, fewer handoffs and direct accountability."
            className="mb-16 md:mb-24"
          />
          <LifecycleTimeline />
          <p className="mt-16 max-w-xl text-sm muted">
            Stages often overlap, and an engagement can start at whichever stage the business needs most.
          </p>
        </div>
      </section>

      {/* 04 Capabilities */}
      <div aria-labelledby="capabilities-title">
        <h2 id="capabilities-title" className="sr-only">
          Four practice areas
        </h2>
        {practices.map((p, i) => (
          <PracticeBand key={p.id} practice={p} index={i} />
        ))}
      </div>

      {/* 05 Flagship case study */}
      <section className="surface-ink border-t border-ivory/10" aria-labelledby="flagship-title">
        <div className="wrap section grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 reveal">
            <p className="eyebrow">Flagship case study</p>
            <p className="mt-8 font-bold leading-none tracking-[-0.06em] text-[clamp(7rem,5rem+10vw,13rem)] text-brand" aria-hidden="true">
              28
            </p>
            <p className="mt-4 text-xl font-semibold">financial scenarios evaluated per asset</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 self-end reveal">
            <h2 id="flagship-title" className="h2">
              Financial Decision Intelligence Platform
            </h2>
            <p className="lede mt-6 muted">
              A private lender evaluated distressed assets with institutional knowledge and manual models. I designed and
              engineered a decision-support platform that projects monthly cash flow, NPV and profitability across 28
              scenarios per asset, turning judgment-led evaluation into a defined, repeatable decision framework.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 border-t border-ivory/15">
              {[
                ["Automated tests", "1,069"],
                ["Versioned inputs", "Assumptions and rate cards"],
              ].map(([k, v]) => (
                <div key={k} className="pt-4">
                  <dt className="eyebrow">{k}</dt>
                  <dd className="mt-2 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/work/financial-decision-intelligence" className="btn btn-primary mt-10">
              Read the case study <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 06 Assessment */}
      <section className="surface-ivory" aria-labelledby="assessment-title">
        <div className="wrap section">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8 mb-16 md:mb-20">
            <SectionHead
              className="lg:col-span-7"
              id="assessment-title"
              eyebrow="Data & AI Readiness Assessment"
              title="You do not need to know what to build."
            />
            <div className="lg:col-span-5 lg:pt-12">
              <p className="lede muted">
                I assess how information moves through your business, where it breaks down and what should be built
                first. You leave with a prioritized roadmap.
              </p>
              <Link href="/assessment" className="btn btn-primary mt-8">
                Discuss an Assessment <Arrow />
              </Link>
            </div>
          </div>
          <AssessmentDiagram />
        </div>
      </section>

      {/* 07 Founder and philosophy */}
      <section className="surface-ink" aria-labelledby="philosophy-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          <div className="lg:col-span-4">
            <Image
              src="/drez-headshot.jpg"
              alt="Drezdan Dale, founder of Drezdan Analytics"
              width={320}
              height={400}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
              className="w-full max-w-sm h-auto grayscale-[15%]"
            />
          </div>
          <div className="lg:col-span-7 lg:col-start-6 reveal">
            <p className="eyebrow">Founder-led</p>
            <h2 id="philosophy-title" className="h2 mt-5">
              Technology is only as valuable as the business problems it solves.
            </h2>
            <p className="lede mt-6 muted">
              I believe successful technology initiatives begin with understanding the business, not selecting tools. I
              combine strategic thinking, data engineering, artificial intelligence and software development to turn
              opportunities into functional enterprise solutions. My goal is to build lasting capabilities that improve
              how businesses operate, make decisions and grow.
            </p>
            <p className="mt-8">
              <span className="font-semibold">Drezdan Dale</span>
              <span className="muted">, Founder</span>
            </p>
            <Link href="/about" className="btn btn-secondary mt-8">
              About me and how I operate <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 08 Insights and speaking */}
      <section className="surface-ivory" aria-labelledby="insights-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8">
          <SectionHead
            className="lg:col-span-5"
            id="insights-title"
            eyebrow="Insights & Speaking"
            title="Practical perspectives from hands-on work."
          />
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            {latestEvent && (
              <Link href={`/events/${latestEvent.slug}`} className="group block border-t border-ink/15 py-6">
                <p className="eyebrow">
                  {formatEventDate(latestEvent.date)} / {latestEvent.venue}
                </p>
                <p className="h3 mt-3 group-hover:underline decoration-brand decoration-2 underline-offset-4">
                  John Carroll University Guest Lecture
                </p>
                <p className="mt-2 muted">{latestEvent.summary}</p>
                <p className="mt-4 inline-flex items-center gap-2 font-semibold">
                  View slides <Arrow />
                </p>
              </Link>
            )}
            <div className="border-t border-ink/15 pt-6 flex flex-wrap gap-x-8 gap-y-3">
              <Link href="/insights" className="link-underlined font-semibold">
                All insights and events
              </Link>
              <Link href="/contact?topic=speaking" className="link-underlined font-semibold">
                Speaking inquiries
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 09 Contact */}
      <ClosingCta />
    </>
  );
}
