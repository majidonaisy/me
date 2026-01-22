# About Section Implementation Instructions

## Component Location
Create: `app/components/about.tsx`

## Design Specifications

### Layout
- Use shadcn Card component as container
- Terminal-styled design with monospace font
- Dark background with subtle border (cyber theme colors)
- Padding: comfortable spacing for readability
- Max width: 800px, centered on page

### Typography
- Font family: Monospace (JetBrains Mono, Fira Code, or system monospace fallback)
- Font size: 
  - Commands ($ lines): 0.95rem
  - Content: 0.9rem
  - Status line: 0.85rem
- Line height: 1.6 for readability
- Color scheme:
  - Command prompt ($): cyan accent (--primary)
  - Commands (whoami, cat, status): cyan accent (--primary)  
  - File names (.txt): subtle gray/muted color
  - Content text: foreground color
  - Status line: foreground color

### Styling Details
- Background: Slightly lighter than page background (use --card)
- Border: 1px solid with cyber theme accent (subtle glow optional)
- Border radius: 8px (rounded-lg)
- Each command block should have margin-bottom for spacing
- Status line at bottom should have slight top border/separator

### Structure
The component should render this exact content: