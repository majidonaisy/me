# Portfolio Build Instructions for Coding Agent

## Project Overview
Build a futuristic, minimal portfolio website for a junior full-stack developer with backend preference, specializing in TypeScript, React, Express.js, and cloud/DevOps. Target audience: recruiters and potential clients.

## Tech Stack
- **Framework**: Next.js 14/15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Components**: Shadcn/ui
- **Icons**: Lucide React (included with shadcn)
- **Theme**: next-themes for dark/light mode

## Initial Setup

```bash
# 1. Create Next.js project
npx create-next-app@latest portfolio --typescript --tailwind --app --eslint --src-dir=false

# 2. Navigate to project
cd portfolio

# 3. Initialize shadcn/ui (select defaults: New York style, Zinc color, CSS variables: yes)
npx shadcn@latest init

# 4. Install shadcn components
npx shadcn@latest add button card badge separator tabs dialog tooltip

# 5. Install additional dependencies
npm install next-themes lucide-react
```

## Design Specifications

### Color Palette (Cyber/Tech Theme)
```css
/* In app/globals.css - Add these custom variables */

:root {
  --cyber-blue: 220 100% 60%;
  --cyber-purple: 270 100% 70%;
  --cyber-cyan: 180 100% 50%;
  --cyber-grid: 210 40% 20%;
}

.dark {
  --background: 222 47% 11%;        /* Deep blue-black */
  --foreground: 210 40% 98%;        /* Off-white */
  --card: 222 47% 15%;
  --card-foreground: 210 40% 98%;
  --primary: 180 100% 50%;          /* Cyan accent */
  --primary-foreground: 222 47% 11%;
  --secondary: 270 100% 70%;        /* Purple accent */
  --muted: 215 20% 30%;
  --accent: 220 100% 60%;           /* Blue accent */
  --border: 215 20% 30%;
}

.light {
  --background: 0 0% 100%;
  --foreground: 222 47% 11%;
  --card: 0 0% 98%;
  --card-foreground: 222 47% 11%;
  --primary: 180 100% 40%;
  --primary-foreground: 0 0% 100%;
  --secondary: 270 100% 60%;
  --muted: 210 40% 96%;
  --accent: 220 100% 50%;
  --border: 214 32% 91%;
}
```

### Typography
- **Headings**: Bold, modern, use gradient text effects
- **Body**: Clean, readable
- **Terminal**: Monospace font (JetBrains Mono or Fira Code)

### Visual Effects Priority
1. **Terminal/CLI aesthetic** (Priority 5/5) - Main feature
2. **Interactive cursor** (Priority 4/5) - Custom cursor effects
3. **Gradient text/accents** (Priority 3/5) - Headlines and CTAs
4. **Subtle 3D/parallax** (Priority 2/5) - Light depth on scroll
5. **Grid background** (Priority 2/5) - Faint animated grid
6. **Glassmorphism** (Priority 1/5) - Minimal use

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx                 # Root layout with providers
│   ├── page.tsx                   # Main page (all sections)
│   ├── globals.css                # Global styles + custom variables
│   ├── favicon.ico
│   └── components/
│       ├── theme-provider.tsx     # next-themes provider
│       ├── theme-toggle.tsx       # Dark/light mode toggle
│       ├── terminal.tsx           # Interactive terminal (main feature)
│       ├── hero.tsx               # Hero section
│       ├── about.tsx              # About section
│       ├── skills.tsx             # Skills showcase
│       ├── projects.tsx           # Projects portfolio
│       ├── contact.tsx            # Contact section
│       └── custom-cursor.tsx      # Custom cursor component
├── components/
│   └── ui/                        # Shadcn components (auto-generated)
├── lib/
│   ├── utils.ts                   # Shadcn cn() utility
│   ├── data/
│   │   ├── projects.ts            # Project data
│   │   └── skills.ts              # Skills data
│   └── terminal-commands.ts       # Terminal command handlers
└── public/
    ├── resume.pdf                 # Downloadable resume
    └── projects/                  # Project screenshots (add later)
```

## Core Components Specifications

### 1. Layout (app/layout.tsx)
```typescript
// Requirements:
- Wrap app with ThemeProvider from next-themes
- Add metadata for SEO (title, description, keywords)
- Include viewport meta tags
- Load custom font (optional: JetBrains Mono for terminal)
- Dark mode by default
```

### 2. Theme Provider (app/components/theme-provider.tsx)
```typescript
// Requirements:
- Use next-themes
- Default theme: "dark"
- Enable system theme detection
- Suppress hydration warnings
```

### 3. Theme Toggle (app/components/theme-toggle.tsx)
```typescript
// Requirements:
- Use shadcn Button component
- Show Sun icon in dark mode, Moon icon in light mode
- Position: Fixed top-right corner
- Smooth transition between themes
- Use lucide-react icons (Sun, Moon)
```

### 4. Terminal Component (app/components/terminal.tsx) ⭐ PRIORITY
```typescript
// Requirements:
- Full-featured interactive terminal
- Use shadcn Card as container
- Cyber-styled with glowing cursor effect
- Command history (up/down arrow keys)
- Autocomplete on Tab key
- Scrollable output area
- Blinking cursor animation

// Supported Commands:
- help: Show all available commands
- about: Navigate to about section
- skills: Navigate to skills section
- projects: Navigate to projects section
- contact: Navigate to contact section
- clear: Clear terminal output
- ls: List all sections
- cat [section]: Display section content
- whoami: Display developer info
- github: Open GitHub profile
- linkedin: Open LinkedIn profile
- email: Show email address
- resume: Download resume
- theme: Toggle dark/light mode
- exit: Close terminal

// Features:
- Command parsing and validation
- Smooth scroll to sections
- ASCII art welcome message
- Command suggestions for typos
- Mobile responsive
```

### 5. Custom Cursor (app/components/custom-cursor.tsx)
```typescript
// Requirements:
- Custom cursor that follows mouse
- Larger outer ring on hover over interactive elements
- Cyan glow effect
- Smooth animation (use framer-motion or CSS transitions)
- Hide on mobile/touch devices
- Performance optimized (requestAnimationFrame)
```

### 6. Hero Section (app/components/hero.tsx)
```typescript
// Requirements:
- Full viewport height
- Gradient text on main headline
- Subheading: "Full-Stack Developer | Backend Enthusiast | Cloud & DevOps"
- CTA buttons: "View Projects" and "Download Resume"
- Use shadcn Button components
- Animated entrance (fade in + slide up)
- Particle effect background (optional canvas animation)

// Content:
- Name/Brand
- Title: Full-Stack Developer
- Focus areas: Backend, Cloud, DevOps, AI
- Brief tagline
```

### 7. About Section (app/components/about.tsx)
```typescript
// Requirements:
- shadcn Card component
- Brief professional story (2-3 paragraphs)
- Highlight: backend preference, cloud/DevOps enthusiasm, AI interest
- Professional yet personable tone
- Subtle hover effects on card

// Content Structure:
- Who you are
- What you do
- What drives you (backend, cloud, DevOps, AI)
- Current focus
```

### 8. Skills Section (app/components/skills.tsx)
```typescript
// Requirements:
- Grid layout of skill categories
- Use shadcn Badge components for each skill
- Categories:
  1. Frontend: TypeScript, React, Next.js
  2. Backend: Node.js, Express.js, GraphQL
  3. Database: PostgreSQL, Prisma
  4. DevOps/Cloud: GitHub Actions, Docker (mention interest in AWS/GCP)
  5. Tools: Git, GitHub, VS Code

// Styling:
- Interactive hover effects on badges
- Color-coded by category (use cyber palette)
- Responsive grid (1 col mobile, 2-3 cols desktop)
```

### 9. Projects Section (app/components/projects.tsx)
```typescript
// Requirements:
- Grid of 3-6 project cards
- Each card uses shadcn Card component
- Card content:
  * Project name
  * Description (2-3 sentences)
  * Tech stack (badges)
  * Links: Live Demo (if available), GitHub
- Hover effects (lift, glow)
- Responsive grid

// Project Data Structure (lib/data/projects.ts):
interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl: string;
  imageUrl?: string; // For later
}

// Use placeholder projects if real ones not ready:
- E-commerce API with Express & Prisma
- Real-time Chat App with WebSockets
- Task Management Dashboard (React + TypeScript)
- CI/CD Pipeline Demo (GitHub Actions)
```

### 10. Contact Section (app/components/contact.tsx)
```typescript
// Requirements:
- Simple, clean layout
- Contact methods:
  * GitHub button (opens in new tab)
  * LinkedIn button (opens in new tab)
  * Email button (mailto link)
  * Download Resume button
- Use shadcn Button components with icons
- Center aligned
- Subtle animation on hover

// Links (use placeholders):
- GitHub: https://github.com/[username]
- LinkedIn: https://linkedin.com/in/[username]
- Email: your.email@example.com
- Resume: /resume.pdf
```

## Data Files

### lib/data/skills.ts
```typescript
export const skills = {
  frontend: ["TypeScript", "React", "Next.js", "HTML/CSS", "Tailwind CSS"],
  backend: ["Node.js", "Express.js", "GraphQL", "REST APIs"],
  database: ["PostgreSQL", "Prisma ORM", "Database Design"],
  devops: ["Git", "GitHub Actions", "Docker", "CI/CD"],
  tools: ["VS Code", "GitHub", "npm/yarn", "Linux"]
};
```

### lib/data/projects.ts
```typescript
export const projects = [
  {
    id: "1",
    title: "E-Commerce API",
    description: "RESTful API with authentication, product management, and order processing. Built with Express, Prisma, and PostgreSQL.",
    technologies: ["TypeScript", "Express.js", "Prisma", "PostgreSQL", "JWT"],
    githubUrl: "https://github.com/username/project1",
    liveUrl: undefined
  },
  // Add 2-5 more projects
];
```

### lib/terminal-commands.ts
```typescript
// Create command handler functions
export const terminalCommands = {
  help: () => { /* Return help text */ },
  about: () => { /* Scroll to about section */ },
  // ... other commands
};
```

## Styling Guidelines

### Custom CSS Classes (add to globals.css)
```css
/* Gradient text */
.gradient-text {
  @apply bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent;
}

/* Cyber glow effect */
.cyber-glow {
  box-shadow: 0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary));
}

/* Grid background */
.grid-background {
  background-image: 
    linear-gradient(hsl(var(--cyber-grid)) 1px, transparent 1px),
    linear-gradient(90deg, hsl(var(--cyber-grid)) 1px, transparent 1px);
  background-size: 50px 50px;
}

/* Terminal cursor blink */
@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.terminal-cursor {
  animation: blink 1s infinite;
}
```

## Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Terminal: Full-featured on desktop, simplified on mobile
- Custom cursor: Disabled on touch devices
- Grid layouts: 1 column on mobile, 2-3 columns on desktop

## Performance Optimization
- Use Next.js Image component for future project images
- Lazy load components below the fold
- Minimize terminal re-renders
- Use CSS transforms for animations (GPU accelerated)
- Code splitting with dynamic imports if needed

## SEO Requirements
```typescript
// In app/layout.tsx metadata:
export const metadata = {
  title: 'Your Name | Full-Stack Developer',
  description: 'Full-stack developer specializing in TypeScript, React, Node.js, and cloud technologies. Backend enthusiast with passion for DevOps and AI.',
  keywords: ['full-stack developer', 'TypeScript', 'React', 'Node.js', 'backend developer', 'cloud', 'DevOps'],
  openGraph: {
    title: 'Your Name | Full-Stack Developer',
    description: 'Portfolio showcasing full-stack development projects',
    type: 'website',
  }
}
```

## Accessibility
- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support (especially terminal)
- Focus indicators
- Color contrast meets WCAG AA standards
- Alt text for images (when added)

## Development Workflow

### Phase 1: Setup & Core Structure
1. Initialize Next.js project with TypeScript and Tailwind
2. Set up shadcn/ui and install components
3. Create basic layout and theme provider
4. Implement theme toggle
5. Test dark/light mode switching

### Phase 2: Build Components (Priority Order)
1. Hero section (with placeholder content)
2. Terminal component (most complex, highest priority)
3. About section
4. Skills section
5. Projects section (with placeholder data)
6. Contact section
7. Custom cursor component

### Phase 3: Styling & Polish
1. Add custom CSS variables and classes
2. Implement grid background
3. Add gradient text effects
4. Fine-tune animations and transitions
5. Test responsive design on all breakpoints

### Phase 4: Content & Testing
1. Add real project data
2. Test all terminal commands
3. Verify all links work
4. Check accessibility
5. Test on multiple browsers
6. Mobile testing

## Deployment
```bash
# Recommended: Vercel (optimized for Next.js)
# 1. Push to GitHub
git init
git add .
git commit -m "Initial portfolio"
git remote add origin [your-repo-url]
git push -u origin main

# 2. Deploy to Vercel
# - Import project from GitHub at vercel.com
# - Vercel auto-detects Next.js settings
# - Deploy!
```

## Future Enhancements (Phase 2 - Backend)
- Add API routes for contact form
- Implement analytics tracking
- Add blog/articles section with CMS
- Create admin dashboard for project management
- Connect to real database for dynamic content

## Testing Checklist
- [ ] Dark/light theme toggle works smoothly
- [ ] Terminal accepts all listed commands
- [ ] Terminal command history (up/down arrows) works
- [ ] All navigation links scroll smoothly to sections
- [ ] External links open in new tabs
- [ ] Resume download works
- [ ] Custom cursor follows mouse on desktop
- [ ] Responsive on mobile, tablet, desktop
- [ ] Keyboard navigation works throughout
- [ ] All shadcn components render correctly
- [ ] Fast page load (< 3 seconds)
- [ ] No console errors or warnings

## Common Issues & Solutions

### Issue: Terminal input lag
**Solution**: Debounce input handling, use controlled component efficiently

### Issue: Custom cursor performance issues
**Solution**: Use requestAnimationFrame, throttle mouse move events

### Issue: Theme flashing on page load
**Solution**: Ensure ThemeProvider suppressHydrationWarning is set

### Issue: Terminal not scrolling to sections
**Solution**: Use smooth scroll behavior and check section IDs match

## Success Criteria
✅ Clean, modern, futuristic aesthetic with cyber theme
✅ Fully functional interactive terminal
✅ Smooth dark/light theme switching
✅ All sections present and styled
✅ Responsive on all devices
✅ Fast load times
✅ Accessible keyboard navigation
✅ No console errors
✅ Professional presentation of skills and projects
✅ Easy for recruiters to download resume and contact

---

**Build Notes**: Focus on the terminal component first as it's the standout feature. Keep the design minimal but impactful. Prioritize performance and clean code - this portfolio is itself a demonstration of your development skills.