"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/lib/data/projects";
import { ProjectCard } from "./project-card";

function ScrollTrain({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Train position moves from top to bottom based on scroll
  const trainY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const trainOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0],
  );
  const glowIntensity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.3, 1, 0.3],
  );

  return (
    <div className="absolute left-0 top-0 bottom-0 w-12 hidden md:flex flex-col items-center">
      {/* Track line */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-green-500/30 to-transparent" />

      {/* Track nodes at each project */}
      {projects.map((_, index) => (
        <div
          key={index}
          className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border border-green-500/40 bg-background"
          style={{
            top: `${(index / (projects.length - 1)) * 100}%`,
          }}
        />
      ))}

      {/* Moving train */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        style={{ top: trainY, opacity: trainOpacity }}
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-green-500/20 blur-lg"
          style={{ opacity: glowIntensity }}
        />

        {/* Inner glow ring */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-green-500/40 blur-md"
          style={{ opacity: glowIntensity }}
        />

        {/* Train body */}
        <div className="relative">
          {/* Main train indicator */}
          <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-green-400 shadow-[0_0_20px_rgba(34,197,94,0.8),0_0_40px_rgba(34,197,94,0.4)]" />
        </div>
      </motion.div>
    </div>
  );
}

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      {/* Main content */}
      <div className="mx-auto max-w-4xl px-4">
        {/* Terminal-style header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-green-400">$</span> ls ./projects{" "}
            <span className="text-muted-foreground/50">--sort=recent</span>
          </p>
        </motion.div>

        {/* Projects with scroll track */}
        <div ref={containerRef} className="relative pl-16 md:pl-20">
          {/* Scroll train track */}
          <ScrollTrain containerRef={containerRef} />

          {/* Projects list - single column for train effect */}
          <div className="space-y-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/username"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-green-400 transition-colors"
          >
            <span className="text-green-400/60">→</span>
            view more on github
          </a>
        </motion.div>
      </div>
    </div>
  );
}
