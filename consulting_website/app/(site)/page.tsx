import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "../lib/metadata";
import Arrow from "../components/Arrow";
import AssessmentDiagram from "../components/AssessmentDiagram";
import ClosingCta from "../components/ClosingCta";
import HeroSystem from "../components/HeroSystem";
import LifecycleTimeline from "../components/LifecycleTimeline";
import PracticeBand from "../components/PracticeBand";
import ScenarioChart from "../components/ScenarioChart";
import SectionHead from "../components/SectionHead";
import { practices } from "../content/practices";
import { formatEventDate, getRecentItems } from "../events/data";
import { founderPhoto } from "../content/site";
import JsonLd from "../components/JsonLd";
import { graph, ids, routeNodes } from "../lib/jsonld";
import { industryHref, industryNames } from "../content/industries";

export const metadata: Metadata = pageMetadata("home");


export default function Home() {
  const recent = getRecentItems(3);

  return (
    <>
      <JsonLd data={graph(routeNodes("home", { extra: { about: { "@id": ids.organization } } }))} />
      {/* 01 Hero */}
      <section className="surface-ink" aria-labelledby="hero-title">
        <div className="wrap pt-14 pb-12 md:pt-20 lg:pt-14 grid gap-14 lg:grid-cols-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 min-w-0">
            <p className="eyebrow">Strategy. Engineering. Execution.</p>
            <h1 id="hero-title" className="display mt-6">
              Business strategy meets technical execution.
            </h1>
            <p className="lede mt-8 max-w-2xl muted">
              I work directly with business leaders to identify the right problems, design the right solutions, and build
              the data, AI and software systems that solve them.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link href="/work" className="btn btn-primary">
                Explore My Work <Arrow />
              </Link>
              <Link href="/assessment" className="btn btn-secondary">
                Start with an Assessment
              </Link>
            </div>
            <div className="mt-8 max-w-2xl">
              <span aria-hidden="true" className="block w-3/4 border-t border-ivory/12 mb-6" />
              <p className="eyebrow">Industry Expertise</p>
              <ul className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.9375rem] md:text-base opacity-90">
                {industryNames.map((industry, i) => {
                  const href = industryHref(industry);
                  return (
                    <li key={industry} className="flex items-center gap-3">
                      {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand" />}
                      {href ? (
                        <Link href={href} className="link">
                          {industry}
                        </Link>
                      ) : (
                        industry
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-6 min-w-0">
            <HeroSystem />
          </div>
        </div>
      </section>

      {/* 02 Lifecycle, grouped by Strategy / Engineering / Execution */}
      <section className="surface-ivory" aria-labelledby="lifecycle-title">
        <div className="wrap section">
          <div className="mb-16 md:mb-24">
            <SectionHead id="lifecycle-title" eyebrow="How I work" title="One partner. The entire solution lifecycle." />
            <div className="lede mt-6 max-w-2xl">
              <p className="muted">
                Most technology initiatives require coordination across business strategists, data engineers, data
                scientists, software developers and implementation teams.
              </p>
              <p className="muted mt-4">
                I operate across these disciplines, working directly with leadership and technical teams from the initial
                business conversation through enterprise deployment.
              </p>
              <p className="mt-6 font-semibold tracking-[-0.01em]">One relationship. Fewer handoffs. Direct accountability.</p>
            </div>
          </div>
          <LifecycleTimeline />
          <p className="mt-20 md:mt-24 lg:mt-20 max-w-2xl text-[clamp(1.1875rem,1.05rem+0.6vw,1.5rem)] leading-[1.45] tracking-[-0.01em] font-medium text-pretty">
            Not every engagement requires the entire lifecycle. I meet businesses where they are, whether that means
            defining a strategy, strengthening an existing foundation or building a complete enterprise solution.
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

      {/* 05 Proof of work: flagship case study */}
      <section className="surface-ink border-t border-ivory/10" aria-labelledby="flagship-title">
        <div className="wrap section grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 reveal">
            <p className="eyebrow">Proof of work</p>
            <p className="mt-8 font-bold leading-none tracking-[-0.06em] text-[clamp(7rem,5rem+10vw,13rem)] text-brand" aria-hidden="true">
              28
            </p>
            <p className="mt-4 text-xl font-semibold">Financial scenarios per asset</p>
            <ScenarioChart className="mt-10 max-w-xl" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 self-end reveal">
            <h2 id="flagship-title" className="h2">
              Financial Decision Intelligence Platform
            </h2>
            <p className="lede mt-6 muted">
              A private lender relied on institutional knowledge and manual financial modeling to evaluate distressed
              asset resolution strategies, without a standardized decision-making framework.
            </p>
            <p className="lede mt-5 muted">
              I designed and engineered a centralized enterprise platform that evaluates 28 scenarios per asset, projects
              monthly cash flow, NPV and profitability, governs financial assumptions and preserves historical decisions.
            </p>
            <p className="lede mt-8 font-semibold text-pretty">
              From unstructured judgment to a defined, repeatable, data-driven decision-making process.
            </p>
            <dl className="mt-10 grid sm:grid-cols-2 gap-x-8">
              {[
                ["Financial projections", "Cash Flow, NPV & P&L"],
                ["Scenario planning", "Base, Best & Worst Cases"],
                ["Financial governance", "Versioned Assumptions"],
                ["Historical tracking", "Automated Month-End Snapshots"],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-ivory/15 pt-4 pb-5">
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
                You know something needs to change. Perhaps your reporting is unreliable, your systems are disconnected
                or you want to adopt AI but are unsure where to begin.
              </p>
              <p className="lede muted mt-5">
                I assess how your business operates, where information breaks down and which technology investments
                should come first.
              </p>
              <Link href="/assessment" className="btn btn-primary mt-8">
                Discuss an Assessment <Arrow />
              </Link>
            </div>
          </div>
          <AssessmentDiagram animate />
        </div>
      </section>

      {/* 07 Founder and philosophy */}
      <section className="surface-ink" aria-labelledby="philosophy-title">
        <div className="wrap section grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/5] w-full max-w-[22rem] overflow-hidden bg-ivory/5">
              <Image
                src={founderPhoto.src}
                alt={founderPhoto.alt}
                fill
                quality={90}
                sizes="(min-width: 1024px) 22rem, (min-width: 640px) 22rem, 100vw"
                className="object-cover"
                style={{ objectPosition: founderPhoto.position }}
              />
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 reveal">
            <p className="eyebrow">Founder-led</p>
            <h2 id="philosophy-title" className="h2 mt-5">
              Technology is only as valuable as the business problems it solves.
            </h2>
            <div className="mt-8 max-w-2xl space-y-5">
              <p className="lede muted">
                I started Drezdan Analytics because I believe the best technology solutions come from understanding the
                business first.
              </p>
              <p className="lede muted">
                I enjoy sitting across the table from leadership, asking difficult questions, understanding how a
                business operates and then getting my hands dirty building the solution.
              </p>
              <p className="lede muted">
                I care about the organizations I work with, the relationships I develop and leaving businesses better
                equipped than when I first started working with them.
              </p>
            </div>
            <p className="mt-10">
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
            lede="Lessons from building data infrastructure, implementing AI and solving real business problems."
          />
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            {recent.length > 0 && (
              <ol>
                {recent.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="group block border-t border-ink/15 py-6">
                      <p className="eyebrow">
                        {formatEventDate(item.date)} / {item.format}
                      </p>
                      <h3 className="h3 mt-3">{item.title}</h3>
                      <p className="mt-2 muted">{item.summary}</p>
                      <p className="mt-4 inline-flex items-center gap-2 font-semibold">
                        <span className="link">{item.cta}</span>
                        <Arrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                      </p>
                    </Link>
                  </li>
                ))}
              </ol>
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
      <ClosingCta
        title="Let's talk about your business."
        body="Whether you have a defined initiative or are still figuring out where to begin, I'd love to hear what you're working through."
      />
    </>
  );
}
