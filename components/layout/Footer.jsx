"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp, CircuitBoard } from "lucide-react";
import { navLinks, personalInfo, socialLinks } from "@/data/portfolio";

const socials = [
  { icon: Github, href: socialLinks.github, label: "GitHub" },
  { icon: Linkedin, href: socialLinks.linkedin, label: "LinkedIn" },
  { icon: Mail, href: socialLinks.email, label: "Email" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10">
      <div className="board-grid absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <a href="#home" className="text-ink flex items-center gap-2 font-display text-lg font-semibold">
              <CircuitBoard className="h-5 w-5 text-cyan" />
              {personalInfo.firstName}
            </a>
            <p className="text-ink-subtle mt-3 text-sm leading-relaxed">
              {personalInfo.headline}
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <span className="silkscreen">Navigate</span>
              <ul className="mt-4 space-y-2">
                {navLinks.slice(0, 5).map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-ink-muted text-sm transition-colors hover:text-cyan"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="silkscreen">Connect</span>
              <div className="mt-4 flex gap-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="corner-frame flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-ink-muted transition-colors hover:text-cyan"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-ink-subtle font-mono text-xs">
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            aria-label="Back to top"
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs uppercase tracking-wider text-cyan transition-colors hover:bg-cyan/10"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
