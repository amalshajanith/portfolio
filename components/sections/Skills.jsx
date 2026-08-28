"use client";

import { motion } from "framer-motion";
import { Code2, Database, Wrench, Telescope } from "lucide-react";
import { skillCategories } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

const categoryIcons = {
  programming: Code2,
  database: Database,
  tools: Wrench,
  interests: Telescope,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          title="Skills & Toolkit"
          description="The languages, tools, and domains I use to turn ideas into working systems."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, i) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="corner-frame glass-panel group flex flex-col p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-signal/20 to-cyan/20">
                  <Icon className="h-5 w-5 text-cyan" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-ink text-lg font-semibold">
                  {category.title}
                </h3>
                <p className="text-ink-subtle mt-1 text-sm">{category.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-ink-muted transition-colors group-hover:border-cyan/30"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
