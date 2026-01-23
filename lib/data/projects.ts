export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl: string;
  imageUrl?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce API",
    description:
      "RESTful API with authentication, product management, and order processing. Built with Express, Prisma, and PostgreSQL for production-ready backend.",
    technologies: ["TypeScript", "Express.js", "Prisma", "PostgreSQL", "JWT"],
    githubUrl: "https://github.com/majidonaisy/ecommerce-api",
  },
  {
    id: "2",
    title: "Real-time Chat Application",
    description:
      "Full-stack chat app with WebSocket integration, real-time messaging, and user authentication. Features responsive UI with React and Next.js.",
    technologies: ["TypeScript", "React", "Node.js", "WebSocket", "MongoDB"],
    liveUrl: "https://chat-app.example.com",
    githubUrl: "https://github.com/majidonaisy/chat-app",
  },
  {
    id: "3",
    title: "Task Management Dashboard",
    description:
      "Full-featured task manager with drag-and-drop UI, real-time updates, and team collaboration. Built with Next.js and Prisma for optimal performance.",
    technologies: ["TypeScript", "React", "Next.js", "Prisma", "PostgreSQL"],
    liveUrl: "https://task-dashboard.example.com",
    githubUrl: "https://github.com/majidonaisy/task-dashboard",
  },
  {
    id: "4",
    title: "CI/CD Pipeline Automation",
    description:
      "Automated deployment pipeline using GitHub Actions and Docker. Streamlines testing, building, and deployment for Node.js applications.",
    technologies: ["Docker", "GitHub Actions", "CI/CD", "Node.js", "Linux"],
    githubUrl: "https://github.com/majidonaisy/cicd-pipeline",
  },
  {
    id: "5",
    title: "GraphQL API Server",
    description:
      "Modern GraphQL server with Apollo Server, supporting complex queries and real-time subscriptions. Includes authentication and role-based access control.",
    technologies: ["TypeScript", "GraphQL", "Apollo", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/majidonaisy/graphql-server",
  },
  {
    id: "6",
    title: "Cloud Deployment Platform",
    description:
      "Containerized application deployment platform with Kubernetes integration. Supports multi-environment deployments and auto-scaling.",
    technologies: ["TypeScript", "Docker", "Kubernetes", "AWS", "Node.js"],
    liveUrl: "https://platform.example.com",
    githubUrl: "https://github.com/majidonaisy/deployment-platform",
  },
];
