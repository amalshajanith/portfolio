"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="board-grid relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          title="Education"
          description="The academic foundation behind everything I build."
        />

        <div className="relative">
          <div className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan via-trace/50 to-transparent sm:left-[26px]" />

          {education.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative flex gap-6 pb-4 sm:gap-8"
            >
              <div className="relative z-10 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border-2 border-cyan bg-board-900 sm:h-14 sm:w-14">
                <GraduationCap className="h-5 w-5 text-cyan sm:h-6 sm:w-6" strokeWidth={1.75} />
              </div>

              <div className="corner-frame glass-panel mb-2 flex-1 p-6">
                <span className="silkscreen">{item.period}</span>
                <h3 className="font-display text-ink mt-2 text-xl font-semibold sm:text-2xl">
                  {item.degree}
                </h3>
                <p className="mt-1 font-medium text-signal-light">{item.institution}</p>
                <p className="text-ink-subtle mt-1 flex items-center gap-1.5 text-sm">
                  <MapPin className="h-3.5 w-3.5" /> {item.location}
                </p>
                <p className="text-ink-muted mt-4 text-sm leading-relaxed sm:text-base">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
