"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Sparkles,
  Layers,
  Cloud,
  Puzzle,
  FlaskConical,
  GraduationCap,
} from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const interestIcons = {
  "Software Development": Cpu,
  "Artificial Intelligence": Sparkles,
  "Full-Stack Development": Layers,
  "Cloud Computing": Cloud,
  "Problem Solving": Puzzle,
  Research: FlaskConical,
  "Continuous Learning": GraduationCap,
};

export default function About() {
  return (
    <section id="about" className="board-grid relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          title="About Me"
          description="A closer look at how I think, what drives me, and where I'm headed."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="space-y-5">
              {personalInfo.about.map((paragraph, i) => (
                <p key={i} className="text-ink-muted text-base leading-relaxed sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {personalInfo.interests.map((interest, i) => {
                const Icon = interestIcons[interest] ?? Sparkles;
                return (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-ink-muted"
                  >
                    <Icon className="h-3.5 w-3.5 text-cyan" strokeWidth={1.75} />
                    {interest}
                  </motion.span>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-2"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="corner-frame glass-panel flex flex-col justify-between p-4 sm:p-5"
              >
                <span className="font-display text-ink text-2xl font-bold sm:text-3xl md:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-ink-subtle mt-2 font-mono text-[10px] sm:text-xs uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
