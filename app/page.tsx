"use client";

import { Hero } from "./components/hero";
import { Terminal } from "./components/terminal";
import { About } from "./components/about";
import { Skills } from "./components/skills";
import { Projects } from "./components/projects";
import { Contact } from "./components/contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />

      {/* Terminal Section */}
      <section id="terminal" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-mono text-sm text-muted-foreground">
            <span className="text-green-400">{">"}</span> Interactive Terminal
          </h2>
          <Terminal />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-mono text-sm text-muted-foreground">
            <span className="text-green-400">{">"}</span> ./about.sh
          </h2>
          <About />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-mono text-sm text-muted-foreground">
            <span className="text-green-400">{">"}</span> stack --list-layers
          </h2>
          <Skills />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 md:py-24 overflow-hidden">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-center font-mono text-sm text-muted-foreground">
            <span className="text-green-400">{">"}</span> ./projects.sh
          </h2>
          <Projects />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-mono text-sm text-muted-foreground">
            <span className="text-green-400">{">"}</span> ssh --connect
          </h2>
          <Contact />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-green-500/10 py-8">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="font-mono text-xs text-muted-foreground">
            <span className="text-green-400/60">$</span> echo &quot;Built with
            Next.js, TypeScript
          </p>
          <p className="font-mono text-xs text-muted-foreground/60 mt-2">
            © {new Date().getFullYear()} Majid Onaisy
          </p>
        </div>
      </footer>
    </main>
  );
}
