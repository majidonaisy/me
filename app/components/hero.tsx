"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Download, FolderOpen } from "lucide-react";

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setMounted(true);
    });
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4"
    >
      {/* Grid Background */}
      <div className="absolute inset-0 grid-background opacity-20" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      {/* Content */}
      <div
        className={`relative z-10 flex flex-col items-center text-center transition-all duration-1000 ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        {/* Greeting */}
        <p className="mb-4 font-mono text-sm text-muted-foreground md:text-base">
          <span className="text-green-400">{">"};</span> Hello, World! I&apos;m
        </p>

        {/* Name */}
        <h1 className="mb-4 font-sans text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="gradient-text">Majid Onaisy</span>
        </h1>

        {/* Title */}
        <h2 className="mb-6 font-sans text-xl font-semibold text-foreground/90 sm:text-2xl md:text-3xl">
          Full-Stack Developer
        </h2>

        {/* Tagline */}
        <p className="mb-8 max-w-md font-sans text-sm text-muted-foreground sm:text-base md:max-w-lg md:text-lg">
          <span className="text-green-400">Backend Enthusiast</span>
          <span className="mx-2 text-muted-foreground/50">|</span>
          <span className="text-emerald-400">Cloud & DevOps</span>
          <span className="mx-2 text-muted-foreground/50">|</span>
          <span className="text-lime-400">AI Explorer</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button
            size="lg"
            className="group gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600"
            onClick={() => {
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <FolderOpen className="h-4 w-4 transition-transform group-hover:scale-110" />
            View Projects
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="group gap-2 border-muted-foreground/30 hover:border-green-400 hover:text-green-400"
            asChild
          >
            <a href="/resume.pdf" download>
              <Download className="h-4 w-4 transition-transform group-hover:scale-110" />
              Download Resume
            </a>
          </Button>
        </div>

        {/* Terminal hint */}
        <p className="mt-8 sm:mt-12 font-mono text-[10px] sm:text-xs text-muted-foreground/60">
          <span className="text-green-400/60">tip:</span> Try the interactive
          terminal below
        </p>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-500 ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <button
          onClick={() => {
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex flex-col items-center gap-2 text-muted-foreground/50 transition-colors hover:text-green-400"
          aria-label="Scroll to content"
        >
          <span className="text-xs font-mono">scroll</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </button>
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-4 top-1/4 h-32 w-px bg-gradient-to-b from-transparent via-green-400/30 to-transparent md:left-8" />
      <div className="absolute right-4 top-1/3 h-32 w-px bg-gradient-to-b from-transparent via-emerald-400/30 to-transparent md:right-8" />
    </section>
  );
}
