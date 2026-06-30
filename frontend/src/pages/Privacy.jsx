import { SITE } from "@/lib/data";

export default function Privacy() {
  return (
    <div data-testid="page-privacy" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Legal</span>
      <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.05] text-white md:text-6xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-white/45">Last updated: January 2026</p>

      <div className="prose prose-invert mt-10 max-w-3xl space-y-6 text-white/70">
        <p>{SITE.name} ("we", "us") respects your privacy. This policy explains what data we collect when you use our website, how we use it, and the choices you have.</p>

        <Section title="Information we collect">
          We collect information you provide via our forms (name, email, company, message), basic analytics (page views, anonymised events) and operational logs needed to run the service.
        </Section>
        <Section title="How we use information">
          To respond to inquiries, fulfil contracts, send newsletters you subscribe to, improve our website, prevent abuse and meet legal obligations.
        </Section>
        <Section title="Sharing">
          We do not sell your data. We share data only with sub-processors required to operate the site (hosting, email, analytics) under contract.
        </Section>
        <Section title="Your rights">
          You may request access, correction or deletion of your data at any time. Email <a className="text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a> and we'll respond promptly.
        </Section>
        <Section title="Contact">
          Questions about this policy? Reach us at <a className="text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
      <p className="mt-2">{children}</p>
    </div>
  );
}
