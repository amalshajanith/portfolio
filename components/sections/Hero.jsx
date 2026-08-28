"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, FolderGit2, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import TypingEffect from "@/components/ui/TypingEffect";
import CircuitBackground from "@/components/ui/CircuitBackground";

const roles = [
  "Full-Stack Developer",
  "Embedded Systems Enthusiast",
  "AI & ML Explorer",
  "Computer Engineer in Training",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="board-grid relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      <div className="bg-radial-fade pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        {}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            <span className="silkscreen">Open to Internships</span>
          </div>

          <h1 className="font-display text-ink text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
            Hi, I&apos;m{" "}
            <span className="text-gradient">{personalInfo.firstName}</span>
          </h1>

          <p className="text-ink-muted mt-4 text-lg sm:text-xl">
            {personalInfo.role} at{" "}
            <span className="text-ink font-medium">{personalInfo.university}</span>
          </p>

          <div className="mt-3 font-mono text-base text-cyan sm:text-lg">
            <TypingEffect words={roles} />
          </div>

          <p className="text-ink-muted mt-6 max-w-xl border-l-2 border-cyan/40 pl-4 text-base italic leading-relaxed sm:text-lg">
            &ldquo;{personalInfo.tagline}&rdquo;
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={personalInfo.resumeUrl}
              download
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-signal to-trace px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.03]"
            >
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              Download CV
            </a>
            <a
              href="#projects"
              className="corner-frame flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-cyan/50 hover:text-cyan"
            >
              <FolderGit2 className="h-4 w-4" />
              View Projects
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-ink-muted transition-colors hover:text-cyan"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>
        </motion.div>

        {}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="relative aspect-square">
            <div className="animate-float absolute inset-4 rounded-full bg-gradient-to-br from-signal/20 via-trace/10 to-cyan/20 blur-2xl" />
            <div className="corner-frame glass-panel absolute inset-6 overflow-hidden rounded-full">
              {personalInfo.profileImage ? (
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name || "Profile photo"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="from-board-800 to-board-900 flex h-full w-full items-center justify-center bg-gradient-to-br">
                  <span className="font-display text-6xl font-bold text-cyan/30">
                    AJG
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="absolute inset-0 -z-10 opacity-70">
            <CircuitBackground />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-subtle hover:text-cyan"
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
