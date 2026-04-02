# CLAUDE.md — Finance Dashboard

---

## Project Instructions

1. **Read `REPO_STRUCTURE.md` at the start of every iteration** to understand the full file/folder map before making any changes.
2. **Update `REPO_STRUCTURE.md`** whenever you add, rename, move, or delete any file or folder.
3. **Every new file must start with a JSDoc header** (`@file`, `@description`) explaining the file's purpose and what functions/components it exports.
4. **Use barrel exports** — every folder must have an `index.ts` that re-exports its public API.
5. **Never hardcode colors or font values** — always use `COLORS` from `constants/colors.ts`, `FONTS`/`FONT_SIZES` from `constants/typography.ts`, CSS variables from `styles/variables.css`, or MUI theme tokens.
6. **State management** — use Zustand stores in `store/`. Do not create React Context unless absolutely necessary.
7. **Types** — define all TypeScript interfaces/types in `types/`. Import with `type` keyword.
8. **Components** — place in the appropriate `components/` subfolder. If a component is used by only one page, it still belongs in `components/` (not co-located with the page).
9. **Hooks** — extract reusable logic into `hooks/`. Each hook gets its own file.
10. **Mock data** — all static/mock data lives in `data/`. Never hardcode arrays inside components.
11. **Follow the design system rules below** — cinematic light theme, MUI + Framer Motion, no exceptions.

---

## Cinematic 3D UI Design System (Light Edition)

---

## 🎬 Project Aesthetic: Cinematic Light UI

This project follows a **cinematic, luminous, editorial** design language. Every component, page, and section must feel like it belongs in a premium editorial magazine or a high-end luxury brand experience. Think: Apple keynote clarity meets Vogue editorial boldness — not a generic light SaaS dashboard.

**Stack**: React + **Material UI (MUI) v6** for layout, components, and theming. Framer Motion for 3D animations and scroll reveals. Custom CSS variables layered on top of MUI's theme tokens.

---

## 🎨 Visual Identity

### Color Palette (always use CSS variables + MUI theme tokens)

```css
:root {
  --paper:       #FAF8F4;      /* warm off-white base — never pure #fff */
  --paper2:      #F0EDE7;      /* secondary surface, cards */
  --ink:         #1A1410;      /* near-black text */
  --ink2:        #6B6259;      /* secondary / muted text */
  --red:         #C8001E;      /* primary accent — blood red */
  --red-glow:    rgba(200, 0, 30, 0.18);
  --gold:        #C9A84C;      /* premium highlight */
  --glass:       rgba(250, 248, 244, 0.72); /* glassmorphism bg */
  --surface:     rgba(26, 20, 16, 0.04);    /* subtle card overlay */
  --border:      rgba(26, 20, 16, 0.10);    /* card/divider borders */
}
```

### MUI Theme Setup (always configure this in `theme.ts`)

```ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#FAF8F4',
      paper:   '#F0EDE7',
    },
    primary:   { main: '#C8001E' },
    secondary: { main: '#C9A84C' },
    text: {
      primary:   '#1A1410',
      secondary: '#6B6259',
    },
  },
  typography: {
    fontFamily: '"DM Sans", "Outfit", sans-serif',
    h1: { fontFamily: '"Anton", sans-serif', textTransform: 'uppercase', letterSpacing: '-2px' },
    h2: { fontFamily: '"Anton", sans-serif', textTransform: 'uppercase' },
    h3: { fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, textTransform: 'uppercase' },
    button: { fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, letterSpacing: '4px' },
  },
  shape: { borderRadius: 2 }, /* intentionally sharp — cinematic */
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'var(--glass)',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--border)',
          borderRadius: 2,
          boxShadow: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
          borderRadius: 0,
          letterSpacing: '4px',
          padding: '14px 40px',
          '&:hover': {
            boxShadow: '0 12px 40px var(--red-glow)',
          },
        },
        outlined: {
          borderColor: 'var(--border)',
          color: 'var(--ink)',
          borderRadius: 0,
          clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
          '&:hover': {
            borderColor: 'var(--red)',
            color: 'var(--red)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
  },
});
```

### Typography Rules
- **Display / Hero**: `Anton` — UPPERCASE, tight tracking (`letter-spacing: -2px`)
- **Section headings**: `Barlow Condensed` — weight 800, letter-spacing 4–7px, UPPERCASE
- **Body**: `DM Sans` or `Outfit` — clean, modern, readable
- **Labels / Tags**: `Barlow Condensed` — letter-spacing: 4–7px, font-weight: 700–800
- **Never use**: Inter, Roboto, Arial, system-ui as primary fonts
- Load from Google Fonts: `Anton`, `Barlow+Condensed:wght@400;700;800`, `DM+Sans`

---

## 🌀 3D & Animation Rules (Framer Motion)

**Always use Framer Motion** for all animations. Do not use raw CSS transitions for anything more than simple hover color changes.

### Install
```bash
npm install framer-motion
```

### Card 3D Tilt (use on all interactive cards)
```tsx
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

function TiltCard({ children }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      whileHover={{ scale: 1.03, boxShadow: '0 24px 64px var(--red-glow)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {children}
    </motion.div>
  );
}
```

### Scroll Reveal (apply to every section and card grid)
```tsx
import { motion } from 'framer-motion';

// Wrap sections with this component
const revealVariants = {
  hidden: { opacity: 0, y: 40, rotateX: 8 },
  visible: (i = 0) => ({
    opacity: 1, y: 0, rotateX: 0,
    transition: { delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
};

function RevealSection({ children, index = 0 }) {
  return (
    <motion.div
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      custom={index}
      style={{ transformPerspective: 1000 }}
    >
      {children}
    </motion.div>
  );
}
```

### Page Load Sequence (Hero)
```tsx
// Stagger hero elements on mount using Framer Motion variants
const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const heroItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

// Sequence: 1. grain fades in (CSS, 0–200ms)
// 2. background gradient breathes in (0–400ms)
// 3. headline splits/falls (300–800ms via heroItem)
// 4. subtext + CTAs stagger up (600–1000ms)
// 5. cards cascade with rotateX reveal
```

---

## 🧱 Component Standards

### Cards (MUI Card + Framer Motion TiltCard)
```tsx
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

// Always wrap MUI Card in TiltCard (see above)
// Add red top-border reveal on hover via sx prop:
<Card
  sx={{
    position: 'relative',
    overflow: 'hidden',
    background: 'var(--glass)',
    backdropFilter: 'blur(12px)',
    border: '1px solid var(--border)',
    borderRadius: '2px',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0, left: 0, right: 0,
      height: '2px',
      background: 'var(--red)',
      transform: 'scaleX(0)',
      transition: 'transform 0.3s ease',
    },
    '&:hover::before': { transform: 'scaleX(1)' },
  }}
>
  <CardContent>{/* ... */}</CardContent>
</Card>
```

### Buttons (MUI Button — theme handles clip-path)
```tsx
// Primary
<Button variant="contained" color="primary">Book Now</Button>

// Outline
<Button variant="outlined">Learn More</Button>

// Never use MUI's default borderRadius — theme.shape.borderRadius: 2 handles this
```

### Section Headings
```tsx
import Typography from '@mui/material/Typography';

// Large display
<Typography variant="h1" sx={{ fontSize: 'clamp(48px, 8vw, 120px)', lineHeight: 0.85, color: 'var(--ink)' }}>
  Our Story
</Typography>

// Outline text variant
<Typography variant="h1" sx={{
  WebkitTextStroke: '2px var(--ink)',
  color: 'transparent',
  fontSize: 'clamp(48px, 8vw, 120px)',
}}>
  Featured
</Typography>
```

---

## 🌫️ Atmosphere Effects (apply to every page)

### 1. Grain Overlay (always present — light version)
```css
.grain {
  position: fixed; inset: 0; z-index: 9999;
  pointer-events: none; opacity: 0.025; /* lighter on white bg */
  background-image: url("data:image/svg+xml,..."); /* SVG noise */
  animation: grain-shift 0.15s steps(1) infinite;
}
@keyframes grain-shift {
  0%,100% { transform: translate(0,0); }
  25%      { transform: translate(-2%,-3%); }
  50%      { transform: translate(3%,2%); }
  75%      { transform: translate(-1%,4%); }
}
```

### 2. Soft Radial Vignette (light variant)
```css
.vignette {
  position: fixed; inset: 0; z-index: 1; pointer-events: none;
  background: radial-gradient(ellipse 80% 80% at 50% 50%, transparent 50%, rgba(26,20,16,0.08) 100%);
}
```

### 3. Cursor Glow (light version — subtle ink tint)
```js
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});
// CSS: radial-gradient 300px circle, var(--red-glow), mix-blend-mode: multiply
```

### 4. Film Strip Decorative Element
```css
.film-strip {
  height: 8px;
  background: repeating-linear-gradient(
    90deg, var(--red) 0px, var(--red) 12px,
    transparent 12px, transparent 20px
  );
  opacity: 0.5;
}
```

---

## 📐 Layout Rules (MUI Grid v2)

```tsx
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

// Always use MUI Container for max-width centering
<Container maxWidth="xl" sx={{ maxWidth: '1400px' }}>
  <Grid container spacing={3}>
    {/* ... */}
  </Grid>
</Container>
```

- **Hero sections**: `min-height: 100vh`, MUI Grid `xs=12 md=6` split — large typography left, visual right
- **Cards grid**: MUI Grid with `spacing={3}`, `xs=12 sm=6 lg=4`
- **Section padding**: MUI `sx={{ py: { xs: 8, md: 14 }, px: { xs: 3, md: 8 } }}`
- **Max content width**: `1400px` via MUI Container
- **Asymmetry**: Intentionally break the grid — overlapping elements, diagonal cuts, offset headlines using `position: relative` and negative margins
- **Never**: Equal-weight symmetric layouts, centered hero text (unless editorial intent)

---

## 🎭 Marquee / Ticker (use between sections)
```css
/* Infinite scroll ticker for tags or labels */
.marquee-track {
  display: flex; gap: 40px;
  animation: marquee 25s linear infinite;
}
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
/* Red variant: background var(--red), white text */
/* Light variant: background var(--paper2), var(--ink) text */
```

---

## ✅ Checklist — Every UI Must Have

Before considering any component/page done, verify:

- [ ] **Grain overlay** present and animating (opacity 0.025 for light bg)
- [ ] **Framer Motion scroll reveal** on all sections (staggered, with rotateX)
- [ ] **Framer Motion 3D card tilt** on all interactive cards (mouse tracking via useMotionValue)
- [ ] **Red accent** used intentionally (not everywhere — just key moments)
- [ ] **Hover states** feel premium (lift + red glow shadow via Framer Motion whileHover)
- [ ] **Typography** uses Anton/Barlow Condensed for display (in MUI theme), DM Sans for body
- [ ] **MUI theme** properly configured with light palette, custom fonts, and shape.borderRadius: 2
- [ ] **No border-radius > 4px** — MUI shape token enforces this; don't override with larger values
- [ ] **Responsive**: MUI Grid breakpoints used (`xs`, `sm`, `md`, `lg`); font sizes via `clamp()`
- [ ] **Light base** — backgrounds use `var(--paper)` or `var(--paper2)`; never plain `#fff` or dark `#000`
- [ ] **Loading/skeleton states** use MUI Skeleton with matching light palette

---

## ❌ Never Do These

- No dark backgrounds (`var(--ink)`) as a page base — this is a light theme
- No pure white `#ffffff` backgrounds — always use `var(--paper)` (warm off-white)
- No Inter or Roboto as primary font (MUI default — override in theme)
- No symmetric, centered hero text without strong editorial reason
- No default MUI shadows (`elevation` prop) — use dramatic custom shadows or none
- No flat cards with no depth — always include backdrop blur + border
- No abrupt, linear animations — Framer Motion with `ease: [0.16, 1, 0.3, 1]` always
- No equal padding everywhere — vary rhythm intentionally using MUI spacing scale
- No raw CSS `transition` for 3D effects — use Framer Motion `useSpring` / `useTransform`
- No hardcoded hex colors anywhere — always use CSS variables or MUI theme tokens

---

## 🚀 When Claude Generates a New Component

1. **Read this file first**
2. Import from MUI (`@mui/material`) for layout, base components, and theme tokens
3. Import from Framer Motion (`framer-motion`) for all 3D transforms, scroll reveals, and hover animations
4. Pick CSS variable colors — never hardcode hex values
5. Apply grain + vignette if it's a full page
6. Wrap all sections in `<RevealSection>` for scroll-triggered Framer Motion animation
7. Use `clamp()` for all font sizes (responsive by default)
8. Wrap all card grids in `<TiltCard>` for 3D mouse-tracking tilt
9. Default to **light theme** (`var(--paper)` base) — use `var(--red)` sparingly for maximum impact

---

*This file is read by Claude Code automatically. It defines the non-negotiable design standards for this project.*