"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, Send, CheckCircle2 } from "lucide-react";
import { contactInfo, personalInfo } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

const infoCards = [
  {
    icon: Mail,
    label: "Email",
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "amalsha-janith",
    href: contactInfo.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "amalshajanith",
    href: contactInfo.github,
  },
  {
    icon: MapPin,
    label: "Location",
    value: contactInfo.location,
    href: undefined,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="board-grid relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          title="Let's Connect"
          description="Have an opportunity, project, or just want to talk engineering? My inbox is open."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {infoCards.map((card, i) => {
              const Icon = card.icon;
              const content = (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={card.href ? { x: 4 } : undefined}
                  className="corner-frame glass-panel flex items-center gap-4 p-5"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-signal/20 to-cyan/20">
                    <Icon className="h-5 w-5 text-cyan" strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-ink-subtle font-mono text-[11px] uppercase tracking-wider">
                      {card.label}
                    </p>
                    <p className="text-ink truncate text-sm font-medium">{card.value}</p>
                  </div>
                </motion.div>
              );

              return card.href ? (
                <a
                  key={card.label}
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {content}
                </a>
              ) : (
                <div key={card.label}>{content}</div>
              );
            })}
          </div>

          {}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass-panel lg:col-span-3 space-y-4 p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-ink-subtle mb-1.5 block font-mono text-xs uppercase tracking-wider">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="text-ink placeholder:text-ink-subtle w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm outline-none transition-colors focus:border-cyan/50"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-ink-subtle mb-1.5 block font-mono text-xs uppercase tracking-wider">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="text-ink placeholder:text-ink-subtle w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm outline-none transition-colors focus:border-cyan/50"
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="text-ink-subtle mb-1.5 block font-mono text-xs uppercase tracking-wider">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the opportunity or idea..."
                className="text-ink placeholder:text-ink-subtle w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm outline-none transition-colors focus:border-cyan/50"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-signal to-trace px-5 py-3 text-sm font-semibold text-white shadow-glow sm:w-auto"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Opening your mail app…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Send Message
                </>
              )}
            </motion.button>
            <p className="text-ink-subtle text-xs">
              This opens your default email app with the message pre-filled to{" "}
              {personalInfo.email}.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
