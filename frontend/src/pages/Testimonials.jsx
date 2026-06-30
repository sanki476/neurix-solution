import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <div data-testid="page-testimonials" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Testimonials</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        Loved by <span className="text-brand-gradient">founders & teams</span>.
      </h1>

      <div className="mt-12 columns-1 gap-5 md:columns-2 lg:columns-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
            className="mb-5 break-inside-avoid glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-1 text-yellow-300">
              {[...Array(5)].map((_, k) => <Star key={`${t.name}-star-${k}`} className="h-3.5 w-3.5 fill-current" />)}
            </div>
            <blockquote className="mt-4 text-white/85">"{t.quote}"</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <img src={t.avatar} alt={t.name} className="h-9 w-9 rounded-full" />
              <div>
                <div className="text-sm font-medium text-white">{t.name}</div>
                <div className="text-xs text-white/50">{t.role}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  );
}
