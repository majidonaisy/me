import { useTheme } from "next-themes";

export interface TerminalCommand {
  name: string;
  description: string;
  action: (args: string[], helpers: CommandHelpers) => string | void;
}

export interface CommandHelpers {
  scrollTo: (sectionId: string) => void;
  openUrl: (url: string) => void;
  toggleTheme: () => void;
  clearTerminal: () => void;
  closeTerminal: () => void;
}

const ASCII_ART = `<span class="text-green-400">
███╗   ███╗ █████╗      ██╗██╗██████╗ 
████╗ ████║██╔══██╗     ██║██║██╔══██╗
██╔████╔██║███████║     ██║██║██║  ██║
██║╚██╔╝██║██╔══██║██   ██║██║██║  ██║
██║ ╚═╝ ██║██║  ██║╚█████╔╝██║██████╔╝
╚═╝     ╚═╝╚═╝  ╚═╝ ╚════╝ ╚═╝╚═════╝ 
</span>`;

const WELCOME_MESSAGE = `${ASCII_ART}
<span class="text-muted-foreground">Last login: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}</span>
<span class="text-green-400">guest@portfolio</span>:<span class="text-emerald-400">~</span>$ `;

export const getWelcomeMessage = () => WELCOME_MESSAGE;

export const commands: TerminalCommand[] = [
  {
    name: "help",
    description: "Show all available commands",
    action: () => {
      const commandList = commands
        .map(
          (cmd) =>
            `  <span class="text-green-400">${cmd.name.padEnd(12)}</span> ${cmd.description}`,
        )
        .join("\n");
      return `
<span class="text-emerald-400 font-bold">Available Commands:</span>
${commandList}

<span class="text-muted-foreground">Tip: Use Tab for autocomplete, ↑/↓ for history</span>`;
    },
  },
  {
    name: "about",
    description: "Navigate to About section",
    action: (_, helpers) => {
      helpers.scrollTo("about");
      return '<span class="text-green-400">→ Navigating to About section...</span>';
    },
  },
  {
    name: "skills",
    description: "Navigate to Skills section",
    action: (_, helpers) => {
      helpers.scrollTo("skills");
      return '<span class="text-green-400">→ Navigating to Skills section...</span>';
    },
  },
  {
    name: "projects",
    description: "Navigate to Projects section",
    action: (_, helpers) => {
      helpers.scrollTo("projects");
      return '<span class="text-green-400">→ Navigating to Projects section...</span>';
    },
  },
  {
    name: "contact",
    description: "Navigate to Contact section",
    action: (_, helpers) => {
      helpers.scrollTo("contact");
      return '<span class="text-green-400">→ Navigating to Contact section...</span>';
    },
  },
  {
    name: "clear",
    description: "Clear terminal output",
    action: (_, helpers) => {
      helpers.clearTerminal();
    },
  },
  {
    name: "ls",
    description: "List all sections",
    action: () => {
      return `
<span class="text-emerald-400">drwxr-xr-x</span>  <span class="text-green-400">about/</span>
<span class="text-emerald-400">drwxr-xr-x</span>  <span class="text-green-400">skills/</span>
<span class="text-emerald-400">drwxr-xr-x</span>  <span class="text-green-400">projects/</span>
<span class="text-emerald-400">drwxr-xr-x</span>  <span class="text-green-400">contact/</span>
<span class="text-gray-400">-rw-r--r--</span>  resume.pdf`;
    },
  },
  {
    name: "cat",
    description: "Display section content (usage: cat <section>)",
    action: (args) => {
      const section = args[0]?.toLowerCase();
      const sections: Record<string, string> = {
        about: `
<span class="text-emerald-400">// about.md</span>
<span class="text-green-400">## About Me</span>

I'm a passionate Full-Stack Developer with a strong preference for backend development.
I love building scalable APIs, working with databases, and exploring cloud technologies.

<span class="text-muted-foreground">Focus areas: TypeScript, Node.js, Cloud/DevOps, AI</span>`,
        skills: `
<span class="text-emerald-400">// skills.json</span>
{
  "<span class="text-green-400">frontend</span>": ["TypeScript", "React", "Next.js"],
  "<span class="text-green-400">backend</span>": ["Node.js", "Express.js", "GraphQL"],
  "<span class="text-green-400">database</span>": ["PostgreSQL", "Prisma"],
  "<span class="text-green-400">devops</span>": ["Docker", "GitHub Actions", "CI/CD"]
}`,
        projects: `
<span class="text-emerald-400">// projects.txt</span>
1. E-Commerce API - Express + Prisma + PostgreSQL
2. Real-time Chat App - WebSockets + React
3. Task Dashboard - Next.js + TypeScript
4. CI/CD Pipeline - GitHub Actions + Docker

<span class="text-muted-foreground">Run 'projects' to view full details</span>`,
        contact: `
<span class="text-emerald-400">// contact.yml</span>
github: <span class="text-green-400">https://github.com/majidonaisy</span>
linkedin: <span class="text-green-400">https://linkedin.com/in/majid-onaisy-871676204</span>
email: <span class="text-green-400">onaisym4@gmail.com</span>`,
      };

      if (!section) {
        return '<span class="text-red-400">Usage: cat <section></span>\n<span class="text-muted-foreground">Available: about, skills, projects, contact</span>';
      }

      return (
        sections[section] ||
        `<span class="text-red-400">cat: ${section}: No such file or directory</span>`
      );
    },
  },
  {
    name: "whoami",
    description: "Display developer info",
    action: () => {
      return `
<span class="text-green-400">Full-Stack Developer</span>
<span class="text-muted-foreground">├─</span> Backend Enthusiast
<span class="text-muted-foreground">├─</span> Cloud & DevOps Explorer
<span class="text-muted-foreground">├─</span> AI/ML Curious
<span class="text-muted-foreground">└─</span> TypeScript Advocate

<span class="text-emerald-400">Current Status:</span> Open to opportunities`;
    },
  },
  {
    name: "github",
    description: "Open GitHub profile",
    action: (_, helpers) => {
      helpers.openUrl("https://github.com/majidonaisy");
      return '<span class="text-green-400">→ Opening GitHub profile...</span>';
    },
  },
  {
    name: "linkedin",
    description: "Open LinkedIn profile",
    action: (_, helpers) => {
      helpers.openUrl("https://www.linkedin.com/in/majid-onaisy-871676204/");
      return '<span class="text-green-400">→ Opening LinkedIn profile...</span>';
    },
  },
  {
    name: "email",
    description: "Show email address",
    action: () => {
      return `
<span class="text-green-400">Email:</span> onaisym4@gmail.com
<span class="text-muted-foreground">Click to copy or use 'mailto' to open email client</span>`;
    },
  },
  {
    name: "mailto",
    description: "Open email client",
    action: (_, helpers) => {
      helpers.openUrl("mailto:onaisym4@gmail.com");
      return '<span class="text-green-400">→ Opening email client...</span>';
    },
  },
  {
    name: "resume",
    description: "Download resume",
    action: (_, helpers) => {
      helpers.openUrl("/resume.pdf");
      return '<span class="text-green-400">→ Downloading resume...</span>';
    },
  },
  {
    name: "theme",
    description: "Toggle dark/light mode",
    action: (_, helpers) => {
      helpers.toggleTheme();
      return '<span class="text-green-400">→ Theme toggled!</span>';
    },
  },
  {
    name: "exit",
    description: "Close terminal",
    action: (_, helpers) => {
      helpers.closeTerminal();
      return '<span class="text-yellow-400">Goodbye! 👋</span>';
    },
  },
  {
    name: "sudo",
    description: "Try it ;)",
    action: () => {
      return '<span class="text-red-400">Nice try! But you don\'t have root access here. 😄</span>';
    },
  },
  {
    name: "neofetch",
    description: "Display system info",
    action: () => {
      return `
<span class="text-green-400">        .--.        </span>  <span class="text-green-400">guest</span>@<span class="text-green-400">portfolio</span>
<span class="text-green-400">       |o_o |       </span>  ─────────────────
<span class="text-green-400">       |:_/ |       </span>  <span class="text-emerald-400">OS:</span> Web Browser
<span class="text-green-400">      //   \\ \\      </span>  <span class="text-emerald-400">Host:</span> Next.js 15
<span class="text-green-400">     (|     | )     </span>  <span class="text-emerald-400">Kernel:</span> React 19
<span class="text-green-400">    /'\\_   _/\`\\     </span>  <span class="text-emerald-400">Shell:</span> TypeScript
<span class="text-green-400">    \\___)=(___/     </span>  <span class="text-emerald-400">Theme:</span> Matrix Green`;
    },
  },
];

export const findCommand = (name: string): TerminalCommand | undefined => {
  return commands.find((cmd) => cmd.name === name);
};

export const getSuggestions = (input: string): string[] => {
  if (!input) return [];
  return commands
    .filter((cmd) => cmd.name.startsWith(input.toLowerCase()))
    .map((cmd) => cmd.name);
};

export const findClosestCommand = (input: string): string | null => {
  const threshold = 2;
  let closest: string | null = null;
  let minDistance = Infinity;

  for (const cmd of commands) {
    const distance = levenshteinDistance(input.toLowerCase(), cmd.name);
    if (distance < minDistance && distance <= threshold) {
      minDistance = distance;
      closest = cmd.name;
    }
  }

  return closest;
};

function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1,
        );
      }
    }
  }

  return matrix[b.length][a.length];
}
