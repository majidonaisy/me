export const skills = {
  frontend: ["TypeScript", "React", "Next.js", "HTML/CSS", "Tailwind CSS"],
  backend: ["Node.js", "Express.js", "GraphQL", "REST APIs"],
  database: ["PostgreSQL", "Prisma ORM", "Database Design"],
  devops: ["Git", "GitHub Actions", "Docker", "CI/CD", "AWS"],
  tools: ["VS Code", "GitHub", "npm/yarn", "Linux"],
};

export interface TechIcon {
  name: string;
  icon: string; // URL to SVG icon
}

export interface SkillLayer {
  name: string;
  icon: string;
  skills: string[];
  techIcons: TechIcon[];
  description: string;
  slideFrom: "left" | "right";
}

// Using Simple Icons CDN for tech logos
const simpleIcon = (slug: string) =>
  `https://cdn.simpleicons.org/${slug}/22c55e`;

export const skillLayers: SkillLayer[] = [
  {
    name: "Frontend",
    icon: simpleIcon("react"),
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    techIcons: [
      { name: "React", icon: simpleIcon("react") },
      { name: "Next.js", icon: simpleIcon("nextdotjs") },
      { name: "TypeScript", icon: simpleIcon("typescript") },
      { name: "Tailwind CSS", icon: simpleIcon("tailwindcss") },
      { name: "ShadCn", icon: simpleIcon("shadcnui") },
    ],
    description:
      "Building responsive, accessible, and performant user interfaces with modern frameworks and type-safe code.",
    slideFrom: "right",
  },
  {
    name: "Backend",
    icon: simpleIcon("nodedotjs"),
    skills: ["Node.js", "Express", "GraphQL", "REST APIs"],
    techIcons: [
      { name: "Node.js", icon: simpleIcon("nodedotjs") },
      { name: "Express", icon: simpleIcon("express") },
      { name: "GraphQL", icon: simpleIcon("graphql") },
      { name: "Fastify", icon: simpleIcon("fastify") },
    ],
    description:
      "Designing scalable server architectures, RESTful APIs, and real-time services with a focus on performance and security.",
    slideFrom: "left",
  },
  {
    name: "Database",
    icon: simpleIcon("postgresql"),
    skills: ["PostgreSQL", "Prisma", "Redis", "MongoDB"],
    techIcons: [
      { name: "PostgreSQL", icon: simpleIcon("postgresql") },
      { name: "Prisma", icon: simpleIcon("prisma") },
      { name: "Redis", icon: simpleIcon("redis") },
      { name: "MongoDB", icon: simpleIcon("mongodb") },
      { name: "SQLite", icon: simpleIcon("sqlite") },
    ],
    description:
      "Optimizing data models, writing efficient queries, and managing database migrations for production systems.",
    slideFrom: "right",
  },
  {
    name: "DevOps",
    icon: simpleIcon("docker"),
    skills: ["Docker", "GitHub Actions", "CI/CD", "Linux", "AWS"],
    techIcons: [
      { name: "Docker", icon: simpleIcon("docker") },
      { name: "GitHub Actions", icon: simpleIcon("githubactions") },
      { name: "Linux", icon: simpleIcon("linux") },
      { name: "Vercel", icon: simpleIcon("vercel") },
      { name: "Git", icon: simpleIcon("git") },
      { name: "Cloud Providers", icon: simpleIcon("icloud") },
    ],
    description:
      "Automating deployments, containerizing applications, and maintaining reliable infrastructure pipelines.",
    slideFrom: "left",
  },
];

export const skillCategories = [
  {
    name: "Frontend",
    skills: skills.frontend,
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "Backend",
    skills: skills.backend,
    color: "from-blue-500 to-purple-600",
  },
  {
    name: "Database",
    skills: skills.database,
    color: "from-purple-600 to-pink-500",
  },
  {
    name: "DevOps/Cloud",
    skills: skills.devops,
    color: "from-pink-500 to-red-500",
  },
  {
    name: "Tools",
    skills: skills.tools,
    color: "from-red-500 to-orange-500",
  },
];
