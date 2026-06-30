import { FAQS } from "@/lib/data";

export default function FAQ() {
  return (
    <div data-testid="page-faq" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> FAQ</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        Frequently asked, <span className="text-brand-gradient">honestly answered</span>.
      </h1>

      <div className="mt-12 grid gap-3 md:grid-cols-2">
        {FAQS.map((f, i) => (
          <details key={f.q} className="group glass rounded-2xl p-5 open:bg-white/[0.04]" data-testid={`faq-q-${i}`}>
            <summary className="flex cursor-pointer list-none items-center justify-between text-left">
              <span className="font-display text-base font-medium text-white">{f.q}</span>
              <span className="ml-4 grid h-7 w-7 place-items-center rounded-full border border-white/10 text-white/70 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm text-white/65">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
