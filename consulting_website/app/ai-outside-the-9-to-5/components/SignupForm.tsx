"use client";

import { useId, useState } from "react";
import { useSearchParams } from "next/navigation";

type Status = "idle" | "loading" | "sent" | "existing" | "requested" | "invalid" | "rate_limited" | "error";

const NOTICES: Record<string, string> = {
  invalid: "That access link isn't valid anymore. Enter your email below to get a new one.",
  error: "We couldn't verify your link just now. Please try again, or request a new link below.",
  required: "Please use the personal access link from your email to open the toolkit.",
};

export default function SignupForm({ resourceId, ctaLabel = "Send Me the Free Toolkit" }: { resourceId: string; ctaLabel?: string }) {
  const id = useId();
  const notice = NOTICES[useSearchParams().get("access") ?? ""];
  const [mode, setMode] = useState<"signup" | "resend">("signup");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [website, setWebsite] = useState(""); // honeypot

  async function submit(e: React.FormEvent, forMode = mode, forEmail = email) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(forMode === "signup" ? "/api/resource-signup" : "/api/resource-resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: forEmail, resourceId, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { status?: Status };
      setStatus(res.ok && data.status ? data.status : res.status === 429 ? "rate_limited" : res.status === 400 ? "invalid" : "error");
    } catch {
      setStatus("error");
    }
  }

  const done = status === "sent" || status === "existing" || status === "requested";
  const inputCls =
    "w-full min-h-[48px] rounded-xl border border-slate-200 bg-white px-4 text-[15px] [color:#26251e] placeholder:text-slate-400 focus:outline-none focus:border-slate-900";
  const primaryBtn =
    "min-h-[48px] px-6 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap touch-manipulation";

  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white shadow-sm shadow-slate-100/80 px-6 py-6 md:px-8 md:py-7 text-left">
      {notice && status === "idle" && (
        <p role="status" className="mb-4 rounded-lg bg-[#dfa88f]/40 px-3 py-2 text-[13px] [color:#26251e]">
          {notice}
        </p>
      )}

      {done ? (
        <div role="status" aria-live="polite">
          {status === "sent" && (
            <>
              <p className="font-semibold [color:#26251e] mb-2">You&apos;re all set!</p>
              <p className="text-[14px] [color:#5a5852] leading-relaxed">
                Check your inbox for your free AI Health Assistant Toolkit. Your email contains your personal access link.
              </p>
            </>
          )}
          {status === "existing" && (
            <p className="text-[14px] [color:#5a5852] leading-relaxed">
              Thanks! If this is your first request, your access link is on its way. If you&apos;ve requested the toolkit before,
              look for your original email, or send yourself a new link.
            </p>
          )}
          {status === "requested" && (
            <p className="text-[14px] [color:#5a5852] leading-relaxed">
              If that email has an active signup, a new access link is on its way. A new link replaces your old one.
            </p>
          )}
          <p className="mt-3 text-[13px] [color:#807d72]">Don&apos;t see it? Check your spam or junk folder.</p>
          {status === "existing" && (
            <button
              type="button"
              onClick={(e) => {
                setMode("resend");
                submit(e, "resend", email);
              }}
              className="mt-4 min-h-[44px] px-4 rounded-lg border border-slate-200 text-sm font-medium [color:#26251e] hover:border-slate-400 transition-colors"
            >
              Send me a new link
            </button>
          )}
        </div>
      ) : (
        <form onSubmit={submit} aria-busy={status === "loading"}>
          <label htmlFor={`${id}-email`} className="block text-[13px] font-bold [color:#26251e] mb-2">
            {mode === "signup" ? "Your email address" : "Email you used to sign up"}
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id={`${id}-email`}
              type="email"
              name="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "loading"}
              className={inputCls}
            />
            {/* Honeypot: hidden from people, tempting to bots. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            <button type="submit" disabled={status === "loading"} className={primaryBtn}>
              {status === "loading" ? "Sending…" : mode === "signup" ? ctaLabel : "Email Me a New Link"}
            </button>
          </div>

          {(status === "invalid" || status === "rate_limited" || status === "error") && (
            <p role="alert" className="mt-3 text-[13px] text-red-700">
              {status === "invalid" && "Please enter a valid email address."}
              {status === "rate_limited" && "Too many requests. Please wait a few minutes and try again."}
              {status === "error" && "Something went wrong sending your email. Please try again in a few minutes."}
            </p>
          )}

          <p className="mt-3 text-[12px] [color:#807d72] leading-[1.5]">
            {mode === "signup"
              ? "Submitting your email requests delivery of this toolkit. That's all it's used for. No account, no password, no payment."
              : "A new link replaces your old one. It's only ever sent to the email address you signed up with."}
          </p>

          <button
            type="button"
            onClick={() => {
              setMode(mode === "signup" ? "resend" : "signup");
              setStatus("idle");
            }}
            className="mt-3 min-h-[44px] text-[13px] font-medium [color:#1f8a65] underline underline-offset-4"
          >
            {mode === "signup" ? "Lost your access link?" : "Back to signup"}
          </button>
        </form>
      )}
    </div>
  );
}
