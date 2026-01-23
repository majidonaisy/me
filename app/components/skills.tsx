"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easeInOut } from "framer-motion";
import { skillLayers, SkillLayer, TechIcon } from "@/lib/data/skills";
import Image from "next/image";

function SkillBadge({ skill }: { skill: string }) {
  return (
    <span className="inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 text-xs sm:text-sm font-mono bg-green-500/10 text-green-400 border border-green-500/30 rounded-md hover:bg-green-500/20 hover:border-green-500/50 transition-all duration-200">
      {skill}
    </span>
  );
}

function IconMarquee({ icons }: { icons: TechIcon[] }) {
  // Triplicate icons for seamless infinite loop
  const triplicatedIcons = [...icons, ...icons, ...icons];

  return (
    <div className="relative overflow-hidden py-3 sm:py-4 mt-3 sm:mt-4">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />

      {/* Moving icons track - CSS animation for smooth infinite scroll */}
      <div
        className="flex gap-4 sm:gap-8 items-center animate-marquee"
        style={{
          width: "fit-content",
          animationDuration: `${icons.length * 4}s`,
        }}
      >
        {triplicatedIcons.map((tech, idx) => (
          <div
            key={`${tech.name}-${idx}`}
            className="flex flex-col items-center gap-1.5 sm:gap-2 min-w-[50px] sm:min-w-[70px]"
          >
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-green-500/10 rounded-lg border border-green-500/20 p-1.5 sm:p-2 hover:border-green-500/40 hover:bg-green-500/20 transition-all duration-200">
              <Image
                src={tech.icon}
                alt={tech.name}
                width={24}
                height={24}
                className="object-contain w-5 h-5 sm:w-6 sm:h-6"
                unoptimized
              />
            </div>
            <span className="text-[8px] sm:text-[10px] font-mono text-muted-foreground whitespace-nowrap">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillLayerCard({
  layer,
  index,
  isExpanded,
  onToggle,
}: {
  layer: SkillLayer;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const slideVariants = {
    hidden: {
      opacity: 0,
      x: layer.slideFrom === "left" ? -100 : 100,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.15,
        ease: easeInOut,
      },
    },
  };

  return (
    <motion.div
      variants={slideVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      onClick={onToggle}
      className={`
        relative cursor-pointer
        bg-card/50 backdrop-blur-sm
        border border-green-500/20 rounded-lg
        p-4 md:p-6
        transition-all duration-300
        hover:border-green-500/50
        hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]
        ${isExpanded ? "border-green-500/60 shadow-[0_0_40px_rgba(34,197,94,0.2)]" : ""}
      `}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-green-500/0 via-green-500/5 to-green-500/0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
            <Image
              src={layer.icon}
              alt={layer.name}
              width={28}
              height={28}
              className="object-contain w-5 h-5 sm:w-7 sm:h-7"
              unoptimized
            />
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-foreground font-sans">
            {layer.name}
            <span className="text-green-400 ml-1 sm:ml-2 text-xs sm:text-sm font-mono">
              Layer
            </span>
          </h3>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-green-400"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </div>

      {/* Skills badges */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2">
        {layer.skills.map((skill) => (
          <SkillBadge key={skill} skill={skill} />
        ))}
      </div>

      {/* Expandable description */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-green-500/20">
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-mono">
                <span className="text-green-400">{">"}</span>{" "}
                {layer.description}
              </p>

              {/* Moving tech icons */}
              <IconMarquee icons={layer.techIcons} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Direction indicator line */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 w-8 h-[2px] bg-gradient-to-r from-green-500/50 to-transparent ${
          layer.slideFrom === "left" ? "-left-8" : "-right-8 rotate-180"
        } hidden md:block`}
      />
    </motion.div>
  );
}

export function Skills() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="mx-auto max-w-3xl px-4">
      {/* Stack visualization header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <p className="font-mono text-sm text-muted-foreground">
          <span className="text-green-400">$</span> cat tech_stack.layers
        </p>
      </motion.div>

      {/* Stacked layers */}
      <div className="relative space-y-4">
        {/* Vertical connection line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-green-500/30 via-green-500/10 to-transparent -translate-x-1/2 hidden md:block" />

        {skillLayers.map((layer, index) => (
          <SkillLayerCard
            key={layer.name}
            layer={layer}
            index={index}
            isExpanded={expandedIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>

      {/* Footer hint */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
        className="text-center mt-6 text-xs text-muted-foreground font-mono"
      >
        <span className="text-green-400/60">tip:</span> click a layer to expand
      </motion.p>
    </div>
  );
}
