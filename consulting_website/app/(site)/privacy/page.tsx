import type { Metadata } from "next";
import AnalyticsOptOut from "../../components/AnalyticsOptOut";
import { site } from "../../content/site";
import { pageMetadata } from "../../lib/metadata";
import JsonLd from "../../components/JsonLd";
import { graph, routeNodes } from "../../lib/jsonld";

export const metadata: Metadata = pageMetadata("privacy");

const updated = "December 8, 2026";

export default function PrivacyPage() {
  return (
    <section className="surface-ivory">
      <JsonLd data={graph(routeNodes("privacy"))} />
      <div className="wrap pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="max-w-3xl">
          <p className="eyebrow">Privacy</p>
          <h1 className="display mt-6">Privacy Policy</h1>
          <p className="lede mt-8 muted">
            This page explains what information {site.legalName} receives when you visit this website or get in touch,
            and how I use it. I keep it to what the site actually does.
          </p>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.12em] opacity-70">Last updated {updated}</p>

          <div className="mt-14 border-t border-ink/15">
            <Block title="Who I am">
              <p>
                This website is operated by {site.legalName} (&ldquo;Drezdan Analytics&rdquo;). Questions about this policy
                or your information can be sent to <a href={`mailto:${site.email}`} className="link-underlined">{site.email}</a>.
              </p>
            </Block>

            <Block title="Information you send me">
              <p>
                The contact form does not send anything to this website. It opens your own email app with your message
                filled in, and nothing is sent until you send that email yourself. When you email me, I receive what you
                choose to include, such as your name, company and message, and I use it only to reply and to discuss
                working together.
              </p>
              <p>
                If you book a call, scheduling is handled by Calendly, which collects the details you enter under its own
                privacy policy.
              </p>
            </Block>

            <Block title="Analytics">
              <p>
                I use Google Analytics 4 to understand how the site is used: which pages are visited, how visitors arrive
                (for example from a search engine or an AI assistant), and which links are clicked, such as contact and
                booking links. Google Analytics uses cookies and receives information such as pages viewed, referring
                site, approximate location derived from your IP address, and device and browser type.
              </p>
              <p>
                Analytics is configured for measurement only. Advertising features, Google signals and ad personalization
                are turned off, and I never send what you type into the contact form, or any other information that
                identifies you, to analytics. Google processes this data under its own{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="link-underlined">
                  privacy policy<span className="sr-only"> (opens in a new tab)</span>
                </a>
                , and you can read{" "}
                <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="link-underlined">
                  how Google uses information from sites that use its services<span className="sr-only"> (opens in a new tab)</span>
                </a>
                . Analytics data is kept for 14 months.
              </p>
            </Block>

            <Block title="Your choices">
              <p>
                If your browser sends a Global Privacy Control signal, analytics does not load. You can also turn analytics
                off for this browser here:
              </p>
              <AnalyticsOptOut />
              <p className="mt-6">
                You can also block or delete cookies in your browser settings, or use Google&rsquo;s{" "}
                <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="link-underlined">
                  opt-out browser add-on<span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>
            </Block>

            <Block title="Hosting">
              <p>
                The site is hosted by Vercel, which processes standard request information, such as IP address and
                browser type, to deliver and secure the site.
              </p>
            </Block>

            <Block title="Sharing">
              <p>
                I do not sell your personal information or share it for advertising. Information is shared only with the
                service providers named above, as needed to run the site, or when required by law.
              </p>
            </Block>

            <Block title="Your rights">
              <p>
                Depending on where you live, you may have the right to ask what information I hold about you, to correct
                it or to have it deleted. Email me and I will respond.
              </p>
            </Block>

            <Block title="Children">
              <p>This site is intended for business audiences and is not directed to children under 13.</p>
            </Block>

            <Block title="Changes">
              <p>If this policy changes, I will update this page and the date above.</p>
            </Block>
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-ink/15 py-10 grid gap-4 md:grid-cols-12 md:gap-8">
      <h2 className="h3 md:col-span-4">{title}</h2>
      <div className="md:col-span-8 grid gap-4 muted">{children}</div>
    </div>
  );
}
