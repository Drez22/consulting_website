import { Suspense } from "react";
import Navbar from "../../components/Navbar";
import ResourceFooter from "../components/ResourceFooter";
import Disclaimer from "../components/Disclaimer";
import SignupForm from "../components/SignupForm";
import { getResource } from "@/lib/resources/config";

export const metadata = {
  title: "Personal AI Health Assistant — AI Outside the 9–5 | Drezdan Analytics LLC",
  description:
    "Build your own personal health and fitness assistant with ChatGPT and Google Sheets. Free toolkit, no coding or technical background required.",
};

const RESOURCE_ID = "ai-health-assistant";

const learn = [
  "Set clear personal health and fitness goals",
  "Build a personalized health context file",
  "Plan structured weekly workout and nutrition routines",
  "Track daily weight, calories, protein, steps and workouts",
  "Build your own personalized recipe library",
  "Manage meal prep inventory and nutrition information",
  "Review your weekly progress and adjust future plans",
];

const steps = [
  { title: "Get your link", body: "Enter your email. Your personal access link arrives in your inbox." },
  { title: "Copy the tracker", body: "Make your own private copy of the Google Sheets tracker in your Google Drive." },
  { title: "Build your assistant", body: "Follow the step-by-step setup and copy-and-paste prompts to teach ChatGPT how to work with your tracker." },
];

export default function HealthAssistantLanding() {
  const resource = getResource(RESOURCE_ID)!;
  const form = (
    <Suspense fallback={<div className="rounded-2xl border border-slate-200/70 bg-white h-40" />}>
      <SignupForm resourceId={resource.id} />
    </Suspense>
  );

  return (
    <div className="bg-white [color:#26251e] font-sans">
      <Navbar />
      <main className="pt-16">
        {/* ── HERO ──────────────────────────────────────────────────── */}
        <section className="py-14 md:py-20 px-6 bg-gradient-to-b from-slate-50 to-white">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase [color:#1f8a65]">
              AI Outside the 9&ndash;5 &middot; Free Toolkit
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-5">
              Build your own personal AI health assistant
            </h1>
            <p className="mx-auto max-w-xl text-base sm:text-lg [color:#5a5852] leading-relaxed mb-8">
              Use ChatGPT and Google Sheets to plan your workouts and meals, track your progress, and adjust week by week.
              No coding or technical background needed.
            </p>
            <h2 className="mb-4 text-lg font-bold">Get Your Free AI Health Assistant Toolkit</h2>
            <div className="mx-auto max-w-xl">{form}</div>
          </div>
        </section>

        {/* ── WHAT YOU'LL LEARN ─────────────────────────────────────── */}
        <section className="py-16 md:py-20 px-6 bg-slate-50">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold tracking-[0.2em] uppercase [color:#807d72]">What You&apos;ll Learn</span>
              <span className="w-8 h-px bg-slate-200" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-8 max-w-2xl">
              Use ChatGPT as the friendly interface to a tracker you own
            </h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {learn.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-white shadow-sm shadow-slate-100/80 px-5 py-4">
                  <span className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0 [background-color:#1f8a65]" />
                  <span className="text-[14px] [color:#5a5852] leading-[1.5]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── HOW IT WORKS ──────────────────────────────────────────── */}
        <section className="py-16 md:py-20 px-6 bg-white">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold tracking-[0.2em] uppercase [color:#807d72]">How It Works</span>
              <span className="w-8 h-px bg-slate-200" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-10 max-w-2xl">
              Google Sheets keeps the numbers. ChatGPT does the talking.
            </h2>
            <div className="grid sm:grid-cols-3 gap-8">
              {steps.map((s, i) => (
                <div key={s.title}>
                  <div className="w-14 h-14 rounded-2xl border-2 border-slate-200 flex items-center justify-center font-bold text-sm mb-5 bg-white">
                    0{i + 1}
                  </div>
                  <h3 className="text-base font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm [color:#5a5852] leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRIVACY ───────────────────────────────────────────────── */}
        <section className="py-16 px-6 bg-slate-50">
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200/70 bg-white shadow-sm shadow-slate-100/80 px-7 py-8 md:px-10">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase [color:#1f8a65] mb-2">Your data stays yours</p>
            <h2 className="text-xl sm:text-2xl font-bold mb-3">Your own private copy, in your own accounts</h2>
            <p className="text-[15px] [color:#5a5852] leading-relaxed mb-4">
              You make your own private copy of the tracker in your Google Drive and connect your own Google account to
              ChatGPT. Drezdan Analytics never sees your health information. All I ask for is your email so I can send you the toolkit.
            </p>
            <Disclaimer />
          </div>
        </section>

        {/* ── FINAL CTA ─────────────────────────────────────────────── */}
        <section className="py-16 md:py-24 px-6 bg-slate-950">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
              Start building your assistant today
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">Free toolkit. Just your email.</p>
            {form}
          </div>
        </section>
      </main>
      <ResourceFooter />
    </div>
  );
}
