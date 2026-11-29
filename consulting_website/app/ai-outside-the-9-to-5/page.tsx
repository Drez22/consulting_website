import Link from "next/link";
import Navbar from "../components/Navbar";
import ResourceFooter from "./components/ResourceFooter";
import { resources } from "@/lib/resources/config";

export const metadata = {
  title: "AI Outside the 9–5 — Drezdan Analytics LLC",
  description:
    "A weekly series on practical, beginner-friendly ways to use AI in everyday life, with free resources you can use today.",
};

export default function AiOutsideHub() {
  const list = Object.values(resources);
  return (
    <div className="bg-white [color:#26251e] font-sans">
      <Navbar />
      <main className="pt-16">
        <section className="py-14 md:py-20 px-6 bg-gradient-to-b from-slate-50 to-white">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase [color:#807d72]">A Weekly Series</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-5">
              AI Outside the 9&ndash;5
            </h1>
            <p className="mx-auto max-w-2xl text-base sm:text-lg [color:#5a5852] leading-relaxed">
              AI is useful well beyond the workplace. This series shows everyday people practical ways to use it in their
              personal lives, with free, beginner-friendly resources you can put to work today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {["No coding required", "No technical background", "Free to start"].map((t) => (
                <span key={t} className="px-3 py-1 rounded-full text-[13px] font-medium [background-color:#9fbbe0] [color:#26251e]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-16 md:pb-24 px-6 bg-white">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-xs font-bold tracking-[0.2em] uppercase [color:#1f8a65]">Resources</span>
              <span className="w-8 h-px bg-slate-200" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {list.map((r) => (
                <Link
                  key={r.id}
                  href={r.landingUrl}
                  className="group rounded-2xl border border-slate-200/70 bg-white shadow-sm shadow-slate-100/80 px-6 py-6 md:px-8 md:py-7 flex flex-col gap-3 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 hover:border-slate-200 transition-all duration-200"
                >
                  <p className="text-[11px] font-bold tracking-[0.18em] uppercase [color:#807d72]">
                    Resource 01 &middot; {r.accessType === "free" ? "Free" : "Paid"}
                  </p>
                  <h2 className="font-semibold text-lg">{r.name}</h2>
                  <p className="text-[14px] [color:#5a5852] leading-relaxed">{r.summary}</p>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium [color:#1f8a65]">
                    Get the free toolkit
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </Link>
              ))}
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-6 md:px-8 md:py-7 flex flex-col gap-2 justify-center">
                <p className="font-semibold [color:#26251e]">More coming</p>
                <p className="text-[14px] [color:#5a5852] leading-relaxed">
                  New resources are shared here as the weekly series continues.
                </p>
                <a
                  href="https://www.linkedin.com/in/drezdan-dale/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium [color:#1f8a65] underline underline-offset-4"
                >
                  Follow along on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <ResourceFooter />
    </div>
  );
}
