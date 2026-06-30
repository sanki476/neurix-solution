import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, sub, align = "left", testid }) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div data-testid={testid} className={`max-w-3xl ${alignCls}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="chip font-mono uppercase tracking-[0.18em]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="font-display mt-4 text-3xl font-semibold leading-[1.05] text-white md:text-5xl"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-4 text-base text-white/60 md:text-lg"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}
