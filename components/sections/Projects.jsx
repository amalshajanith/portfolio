"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight, Fish, ParkingSquare, Loader2 } from "lucide-react";
import { projects } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

const projectVisuals = {
  "automated-fish-tank": Fish,
  "car-parking-system": ParkingSquare,
};

function ProjectVisual({ project, Visual }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <Image
        src={project.image}
        alt={project.name}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <motion.div
      initial={{ scale: 1 }}
      whileHover={{ scale: 1.08, rotate: 3 }}
      transition={{ duration: 0.4 }}
      className="flex h-24 w-24 items-center justify-center rounded-2xl border border-cyan/30 bg-cyan/5 shadow-glow-cyan"
    >
      <Visual className="h-10 w-10 text-cyan" strokeWidth={1.5} />
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="board-grid relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          title="Featured Projects"
          description="A mix of hardware automation and web development — engineering across the stack."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, i) => {
            const Visual = projectVisuals[project.id] ?? Fish;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="corner-frame glass-panel group overflow-hidden"
              >
                {}
                <div className="board-grid from-board-800 via-board-900 to-board-950 relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br">
                  <ProjectVisual project={project} Visual={Visual} />
                  <span
                    className={`absolute right-4 top-4 flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                      project.status === "in-progress"
                        ? "bg-solder/10 text-solder-light"
                        : "bg-cyan/10 text-cyan"
                    }`}
                  >
                    {project.status === "in-progress" && (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    )}
                    {project.status === "in-progress" ? "In Progress" : "Completed"}
                  </span>
                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted backdrop-blur">
                    {project.category === "hardware" ? "Hardware" : "Web Dev"}
                  </span>
                </div>

                {}
                <div className="p-6">
                  <h3 className="font-display text-ink flex items-center gap-2 text-xl font-semibold">
                    {project.name}
                    <ArrowUpRight className="h-4 w-4 text-cyan opacity-0 transition-opacity group-hover:opacity-100" />
                  </h3>
                  <p className="text-ink-muted mt-3 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-cyan/50 hover:text-cyan"
                      >
                        <Github className="h-3.5 w-3.5" /> GitHub
                      </a>
                    )}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-signal to-trace px-3.5 py-2 text-xs font-semibold text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                      </a>
                    ) : (
                      <span className="text-ink-subtle flex items-center gap-1.5 rounded-lg border border-dashed border-white/15 px-3.5 py-2 text-xs">
                        <ExternalLink className="h-3.5 w-3.5" /> Demo coming soon
                      </span>
                    )}
                    <a
                      href={project.detailsUrl ?? project.githubUrl ?? "#"}
                      className="text-ink-muted flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors hover:text-cyan"
                    >
                      Project Details
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
