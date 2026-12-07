"use client";

import { useEffect, useId, useState } from "react";
import { track } from "../lib/analytics";
import Arrow from "./Arrow";

/*
  There is no backend, so the form composes an email in the visitor's own
  mail app. Topic can be preset with ?topic=speaking or ?topic=assessment.
*/

const TOPICS = [
  { value: "project", label: "A project or business problem" },
  { value: "assessment", label: "Data & AI Readiness Assessment" },
  { value: "fractional", label: "Fractional data and AI leadership" },
  { value: "speaking", label: "Speaking inquiry" },
  { value: "other", label: "Something else" },
];

const field =
  "mt-2 block w-full rounded-[4px] border border-ink/30 bg-transparent px-3.5 py-3 text-base text-ink placeholder:text-ink/60 transition-colors duration-150 hover:border-ink/60 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-brand";

export default function ContactForm({ email }: { email: string }) {
  const id = useId();
  const [topic, setTopic] = useState("project");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the preset topic from the URL after hydration
    if (t && TOPICS.some((o) => o.value === t)) setTopic(t);
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = String(data.get("message") || "").trim();
    const topicLabel = TOPICS.find((t) => t.value === topic)?.label ?? "Inquiry";
    const subject = `${topicLabel}${company ? ` / ${company}` : ""}`;
    const body = [message, "", `${name}${company ? `, ${company}` : ""}`].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // Topic only: never send what the visitor typed to analytics.
    track("contact_form_submit", { topic });
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-6" aria-describedby={`${id}-note`}>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="font-semibold">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="font-semibold">Company</span>
          <input name="company" autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="font-semibold">What is this about?</span>
        <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="font-semibold">What are you working on?</span>
        <textarea
          name="message"
          required
          rows={7}
          className={field}
          placeholder={topic === "speaking" ? "Event, audience, format and date" : "The problem, what you have tried and what a good outcome looks like"}
        />
      </label>
      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn btn-primary">
          Start a Conversation <Arrow />
        </button>
        <p id={`${id}-note`} className="text-sm muted max-w-xs">
          Opens your email app with the message ready to send.
        </p>
      </div>
      <p role="status" className="text-sm">
        {sent ? `If your email app did not open, write to ${email}.` : ""}
      </p>
    </form>
  );
}
