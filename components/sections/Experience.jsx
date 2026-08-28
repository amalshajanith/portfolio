"use client";

import { motion } from "framer-motion";
import { Landmark, Wrench, Users, Loader2, CheckCircle2 } from "lucide-react";
import { experience } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

const typeMeta = {
  internship: { icon: Landmark, label: "Internship" },
  project: { icon: Wrench, label: "Team Project" },
  leadership: { icon: Users, label: "Leadership" },
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          title="Experience"
          description="Internships, hands-on team projects, and leadership roles that shaped how I work."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {experience.map((item, i) => {
            const meta = typeMeta[item.type];
            const Icon = meta.icon;
            const inProgress = item.period.toLowerCase().includes("progress");
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="corner-frame glass-panel flex flex-col p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-trace/20 to-signal/20">
                    <Icon className="h-5 w-5 text-trace-light" strokeWidth={1.75} />
                  </div>
                  <span
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                      inProgress
                        ? "bg-solder/10 text-solder-light"
                        : "bg-cyan/10 text-cyan"
                    }`}
                  >
                    {inProgress ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {item.period}
                  </span>
                </div>

                <span className="silkscreen mt-5">{meta.label}</span>
                <h3 className="font-display text-ink mt-1.5 text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-cyan">
                  {item.organization}
                </p>
                <p className="text-ink-muted mt-3 text-sm leading-relaxed">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {item.highlights.map((h) => (
                    <li key={h} className="text-ink-subtle flex items-start gap-2 text-xs">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-cyan" />
                      {h}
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
