import { SITE } from "@/lib/data";

export default function Terms() {
  return (
    <div data-testid="page-terms" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Legal</span>
      <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.05] text-white md:text-6xl">Terms of Service</h1>
      <p className="mt-3 text-sm text-white/45">Last updated: January 2026</p>

      <div className="mt-10 max-w-3xl space-y-6 text-white/70">
        <Section title="Use of the site">By accessing {SITE.name}, you agree to these terms. We may update them at any time; continued use means you accept the changes.</Section>
        <Section title="Engagements">Specific deliverables, timelines and fees for client work are governed by a separate Statement of Work. These Terms apply to the website only.</Section>
        <Section title="Intellectual property">All content on this site (text, graphics, logos, code) is the property of {SITE.name} unless stated otherwise.</Section>
        <Section title="Disclaimer">The site is provided "as is" without warranties. We're not liable for indirect damages arising from your use of the site.</Section>
        <Section title="Contact">Questions? Email <a className="text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</Section>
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
