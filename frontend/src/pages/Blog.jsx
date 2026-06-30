import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";

export default function Blog() {
  return (
    <div data-testid="page-blog" className="container-x section-y">
      <span className="chip font-mono uppercase tracking-[0.18em]"><span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" /> Blog</span>
      <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
        Notes from the <span className="text-brand-gradient">workshop floor</span>.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/65">
        Engineering, design and AI — things we learned shipping production software.
      </p>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {BLOG_POSTS.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.07 }}
            className="group glass rounded-2xl p-6 hover:border-white/25"
          >
            <div className="flex items-center gap-3 text-xs text-white/45">
              <span className="chip">{p.tag}</span>
              <time className="font-mono">{new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time>
            </div>
            <h3 className="font-display mt-4 text-2xl font-semibold text-white">{p.title}</h3>
            <p className="mt-2 text-white/65">{p.excerpt}</p>
            <a href="#" className="mt-5 inline-flex items-center gap-1 text-sm text-white/70 underline-grow">
              Read article <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
