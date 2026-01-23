"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Project } from "@/lib/data/projects";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <Card className="group relative overflow-hidden border-green-500/10 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-green-500/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]">
        {/* Subtle hover glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-green-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <CardContent className="relative p-4 sm:p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-2 sm:gap-4 mb-2 sm:mb-3">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="text-green-400 font-mono text-xs sm:text-sm shrink-0">
                ▹
              </span>
              <h3 className="font-semibold text-foreground font-sans text-sm sm:text-base truncate">
                {project.title}
              </h3>
            </div>

            {/* Links */}
            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-green-400 transition-colors"
                  aria-label={`View ${project.title} live`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-green-400 transition-colors"
                aria-label={`View ${project.title} on GitHub`}
                onClick={(e) => e.stopPropagation()}
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3 sm:mb-4 font-mono line-clamp-3 sm:line-clamp-none">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[10px] sm:text-xs font-mono px-1.5 sm:px-2 py-0.5 rounded bg-green-500/10 text-green-400/80 border border-green-500/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Bottom accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </CardContent>
      </Card>
    </motion.div>
  );
}
