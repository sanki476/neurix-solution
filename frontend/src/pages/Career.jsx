import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Send, Briefcase, ArrowRight } from "lucide-react";
import MagneticButton from "@/components/site/MagneticButton";
import { submitCareer } from "@/lib/api";
import { JOB_OPENINGS } from "@/lib/data";

const initial = { name: "", email: "", role: "", portfolio: "", experience: "", cover_letter: "" };

export default function Career() {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.role || !form.experience || form.cover_letter.length < 10) {
      return toast.error("Please fill in every field (cover letter ≥ 10 chars).");
    }
    try {
      setBusy(true);
      await submitCareer(form);
      toast.success("Application submitted — we'll be in touch.");
      setSent(true);
      setForm(initial);
    } catch (err) {
      toast.error("Couldn't submit right now. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="page-career" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><Briefcase className="h-3.5 w-3.5 text-[#06b6d4]" /> Careers</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        Build the studio you'd <span className="text-brand-gradient">love to work at</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/65">
        Remote-first, senior-only, async-friendly. Open roles below — or pitch us a role we haven't posted yet.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div className="space-y-3">
          {JOB_OPENINGS.map((j, i) => (
            <motion.div
              key={j.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="glass rounded-2xl p-6"
            >
              <div className="font-mono text-xs text-white/50">{j.type}</div>
              <h3 className="font-display mt-2 text-xl font-semibold text-white">{j.title}</h3>
              <p className="mt-2 text-sm text-white/65">{j.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.form
          data-testid="career-form"
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="glass-strong rounded-3xl p-6 md:p-8"
        >
          {sent ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#7c3aed]/20 text-[#06b6d4]">
                <Send className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold text-white">Application received</h3>
              <p className="mt-2 text-white/65">We review every application personally. Expect to hear from us within a week.</p>
              <button onClick={() => setSent(false)} className="mt-6 inline-flex items-center gap-1 text-sm text-white/70 underline-grow">
                Apply for another role <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="font-display text-xl font-semibold text-white">Apply</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Your name" name="name" value={form.name} onChange={onChange} required />
                <Input label="Email" name="email" type="email" value={form.email} onChange={onChange} required />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input label="Role" name="role" value={form.role} onChange={onChange} placeholder="e.g. Senior React Engineer" required />
                <Input label="Years of experience" name="experience" value={form.experience} onChange={onChange} placeholder="e.g. 6 years" required />
              </div>
              <Input label="Portfolio / LinkedIn URL" name="portfolio" value={form.portfolio} onChange={onChange} placeholder="https://…" />
              <Input tag="textarea" label="Cover letter" name="cover_letter" value={form.cover_letter} onChange={onChange} placeholder="Why Neurix? What would you ship in your first 30 days?" required />
              <MagneticButton type="submit" disabled={busy} data-testid="career-submit" className="btn-primary mt-2 w-full text-base disabled:opacity-60">
                {busy ? "Submitting…" : "Submit application"}
              </MagneticButton>
            </div>
          )}
        </motion.form>
      </div>
    </div>
  );
}

function Input({ label, tag = "input", className = "", ...rest }) {
  const Comp = tag;
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-white/45">{label}</span>
      <Comp
        rows={tag === "textarea" ? 5 : undefined}
        className={`w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-all focus:border-white/30 focus:bg-white/[0.05] ${className}`}
        {...rest}
      />
    </label>
  );
}
