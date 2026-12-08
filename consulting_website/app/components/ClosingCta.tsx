import Link from "next/link";
import Arrow from "./Arrow";

export default function ClosingCta({
  title = "Have a complex business problem worth solving?",
  body = "Let's discuss where data, AI and technology can create meaningful value for your organization.",
  cta = { label: "Start a Conversation", href: "/contact" },
}: {
  title?: string;
  body?: string | string[];
  cta?: { label: string; href: string };
}) {
  return (
    <section className="surface-ink" aria-labelledby="closing-cta">
      <div className="wrap section grid gap-10 lg:grid-cols-12 items-end">
        <div className="lg:col-span-8 reveal">
          <span aria-hidden="true" className="block h-1 w-16 bg-brand mb-10" />
          <h2 id="closing-cta" className="h2">
            {title}
          </h2>
          {(Array.isArray(body) ? body : [body]).map((t, i) => (
            <p key={t} className={`lede ${i === 0 ? "mt-6" : "mt-4"} max-w-2xl muted`}>
              {t}
            </p>
          ))}
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <Link href={cta.href} className="btn btn-primary">
            {cta.label} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
