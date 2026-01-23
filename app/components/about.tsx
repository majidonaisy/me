"use client";

import { Card, CardContent } from "@/components/ui/card";

export function About() {
  return (
    <div className="mx-auto max-w-3xl px-4">
      <Card className="border-green-500/20 bg-card/50 backdrop-blur-sm">
        <CardContent className="p-6 md:p-8">
          {/* Terminal-styled content */}
          <div className="font-mono space-y-4 sm:space-y-6">
            {/* whoami command */}
            <div className="space-y-1.5 sm:space-y-2">
              <p className="text-sm sm:text-[0.95rem]">
                <span className="text-green-400">$</span>{" "}
                <span className="text-green-400">whoami</span>
              </p>
              <p className="text-xs sm:text-[0.9rem] leading-relaxed text-foreground/90 pl-3 sm:pl-4">
                Majid Onaisy — Junior Full-Stack Developer with a passion for
                building elegant, performant web applications. Backend-focused
                but comfortable across the entire stack.
              </p>
            </div>

            {/* cat about.txt command */}
            <div className="space-y-1.5 sm:space-y-2">
              <p className="text-sm sm:text-[0.95rem]">
                <span className="text-green-400">$</span>{" "}
                <span className="text-green-400">cat</span>{" "}
                <span className="text-muted-foreground">about.txt</span>
              </p>
              <div className="text-xs sm:text-[0.9rem] leading-relaxed text-foreground/90 pl-3 sm:pl-4 space-y-2 sm:space-y-3">
                <p>
                  I&apos;m a developer who loves turning complex problems into
                  simple, beautiful solutions. My journey started with curiosity
                  about how things work under the hood, and that curiosity still
                  drives me today.
                </p>
                <p>
                  When I&apos;m not coding, you&apos;ll find me exploring new
                  technologies, contributing to open-source projects, or diving
                  deep into system architecture patterns.
                </p>
                <p>
                  I believe in writing clean, maintainable code and building
                  products that make a real difference. Always learning, always
                  building.
                </p>
              </div>
            </div>

            {/* cat interests.txt command */}
            <div className="space-y-1.5 sm:space-y-2">
              <p className="text-sm sm:text-[0.95rem]">
                <span className="text-green-400">$</span>{" "}
                <span className="text-green-400">cat</span>{" "}
                <span className="text-muted-foreground">interests.txt</span>
              </p>
              <div className="text-xs sm:text-[0.9rem] leading-relaxed text-foreground/90 pl-3 sm:pl-4">
                <ul className="list-none space-y-1">
                  <li>
                    <span className="text-green-400">→</span> Backend
                    Architecture & System Design
                  </li>
                  <li>
                    <span className="text-green-400">→</span> API Development &
                    Microservices
                  </li>
                  <li>
                    <span className="text-green-400">→</span> Database
                    Optimization & Performance
                  </li>
                  <li>
                    <span className="text-green-400">→</span> DevOps & Cloud
                    Infrastructure
                  </li>
                  <li>
                    <span className="text-green-400">→</span> Open Source
                    Contribution
                  </li>
                </ul>
              </div>
            </div>

            {/* status command */}
            <div className="border-t border-green-500/20 pt-3 sm:pt-4 mt-4 sm:mt-6">
              <p className="text-[0.75rem] sm:text-[0.85rem] text-muted-foreground">
                <span className="text-green-400">$</span>{" "}
                <span className="text-green-400">status</span>
                <span className="ml-2 sm:ml-4">
                  <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-1.5 sm:mr-2 animate-pulse" />
                  Available for opportunities
                </span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
