"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BadgeCheck, X, ZoomIn } from "lucide-react";
import { certifications } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

function CertThumbnail({ cert, onClick }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (cert.image && !imgFailed) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`View full certificate: ${cert.name}`}
        className="corner-frame group relative h-40 w-full flex-shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] sm:h-44"
      >
        <Image
          src={cert.image}
          alt={cert.name}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          onError={() => setImgFailed(true)}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 group-hover:bg-black/40 group-hover:opacity-100">
          <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-mono text-xs text-white backdrop-blur">
            <ZoomIn className="h-3.5 w-3.5" /> View
          </span>
        </div>
      </button>
    );
  }

  return (
    <div className="flex h-40 w-full flex-shrink-0 items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] sm:h-44">
      <Award className="h-8 w-8 text-cyan/40" strokeWidth={1.5} />
    </div>
  );
}

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          title="Certifications"
          description="Continued learning beyond the classroom."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-panel flex flex-col gap-4 overflow-hidden p-5"
            >
              <CertThumbnail cert={cert} onClick={() => setActiveCert(cert)} />

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-signal/20 to-cyan/20">
                  <Award className="h-5 w-5 text-cyan" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display text-ink text-base font-semibold leading-snug sm:text-lg">
                    {cert.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-signal-light">
                    <BadgeCheck className="h-3.5 w-3.5" /> {cert.issuer}
                  </p>
                  <p className="text-ink-subtle mt-2 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[85vh] w-full max-w-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative h-[70vh] w-full">
                <Image
                  src={activeCert.image}
                  alt={activeCert.name}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <div className="border-t border-white/10 p-4">
                <p className="text-ink font-medium">{activeCert.name}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
