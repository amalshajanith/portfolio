"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  index,
  title,
  description,
  align = "left",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-14 flex flex-col ${align === "center" ? "items-center text-center" : "items-start text-left"}`}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-cyan/60" />
        <span className="silkscreen">SEC.{index}</span>
      </div>
      <h2 className="font-display text-ink text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-ink-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
