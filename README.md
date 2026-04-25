# RESONANCE — Premium Animated Music Label Website

A visually stunning, production-ready music label landing page built with Next.js, Framer Motion, GSAP, and Lenis smooth scrolling.

![Dark Theme](https://img.shields.io/badge/Theme-Dark-1a1a2e)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-purple)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-green)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm 9+

### Setup & Run

```bash
# 1. Install dependencies (already done if you cloned)
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# → http://localhost:3000
```

### Production Build

```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.jsx          # Root layout (fonts, metadata, noise overlay)
│   └── page.jsx            # Home page (loader state, section composition)
│
├── components/
│   ├── Loader.jsx          # Full-screen loading animation
│   ├── Navbar.jsx          # Transparent → glass navbar on scroll
│   ├── Hero.jsx            # Full-viewport hero with word stagger
│   ├── Artists.jsx         # Artist card grid with hover effects
│   ├── Featured.jsx        # GSAP timeline-animated featured section
│   └── Footer.jsx          # Minimal footer with newsletter + socials
│
├── animations/
│   ├── fadeIn.js            # Framer Motion fade variants (up/down/left/right)
│   ├── stagger.js           # Container + child stagger patterns
│   └── scrollAnimations.js  # GSAP ScrollTrigger helper functions
│
├── hooks/
│   ├── useScrollAnimation.js  # GSAP scroll animation via ref
│   └── useLenis.js            # Lenis smooth scroll initialization
│
├── styles/
│   └── globals.css          # Design system (variables, glass, glow, utilities)
│
public/
└── images/
    ├── artist-1.png ... artist-6.png  # AI-generated artist portraits
    └── featured.png                   # Featured album artwork
```

---

## 🎬 How Animations Work

### Framer Motion (UI Animations)

Used for: hover effects, entrance animations, stagger sequences, AnimatePresence transitions.

**Where to find variants:** `src/animations/fadeIn.js` and `src/animations/stagger.js`

```jsx
// Example: Fade in on scroll
import { fadeInUp } from "@/animations/fadeIn";

<motion.div
  variants={fadeInUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  Content here
</motion.div>
```

```jsx
// Example: Stagger children
import { staggerContainer, staggerChild } from "@/animations/stagger";

<motion.div variants={staggerContainer(0.1, 0.2)} initial="hidden" whileInView="visible">
  {items.map(item => (
    <motion.div key={item.id} variants={staggerChild}>{item.name}</motion.div>
  ))}
</motion.div>
```

### GSAP + ScrollTrigger (Scroll Animations)

Used for: timeline-driven reveals, parallax, pinned sections.

**Where to find helpers:** `src/animations/scrollAnimations.js`

```jsx
// Example: GSAP timeline in Featured section
useEffect(() => {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
    });
    tl.fromTo(imageRef.current, { x: -80, opacity: 0 }, { x: 0, opacity: 1 });
    tl.fromTo(textRef.current, { x: 60, opacity: 0 }, { x: 0, opacity: 1 }, "-=0.6");
  }, sectionRef);
  return () => ctx.revert(); // IMPORTANT: cleanup
}, []);
```

### Lenis (Smooth Scrolling)

Initialized once in `page.jsx` via `useLenis()` hook. Synced with GSAP ticker.

---

## ✏️ Where to Modify Content

| What to change | Where |
|---|---|
| Brand name | `Loader.jsx` (line 17), `Navbar.jsx`, `Footer.jsx` |
| Hero heading | `Hero.jsx` → `headingWords` array |
| Hero subtitle | `Hero.jsx` → subtitle `<p>` tag |
| Artist data | `Artists.jsx` → `artists` array |
| Featured album | `Featured.jsx` → text content |
| Nav links | `Navbar.jsx` → `navLinks` array |
| Footer links | `Footer.jsx` → `footerLinks` array |
| Colors/Gradients | `globals.css` → CSS custom properties |
| SEO metadata | `layout.jsx` → `metadata` export |

---

## ➕ How to Add New Sections

1. Create `src/components/NewSection.jsx`:

```jsx
"use client";
import { motion } from "framer-motion";
import { fadeInUp } from "@/animations/fadeIn";

export default function NewSection() {
  return (
    <section id="new-section" className="section-spacing">
      <div className="section-container">
        <motion.h2
          className="section-heading"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          New Section
        </motion.h2>
      </div>
    </section>
  );
}
```

2. Import and add to `page.jsx`:
```jsx
import NewSection from "@/components/NewSection";
// Add between existing sections
<NewSection />
```

---

## 🐛 Common Debugging Tips

| Issue | Solution |
|---|---|
| GSAP animations don't trigger | Ensure `gsap.registerPlugin(ScrollTrigger)` is called. Check that Lenis is synced. |
| Memory leaks from GSAP | Always return `ctx.revert()` in `useEffect` cleanup. |
| Framer Motion flicker | Use `viewport={{ once: true }}` to prevent re-triggering. |
| Smooth scroll not working | Check `useLenis()` is called in the page component. |
| Images not loading | Ensure images are in `public/images/` directory. |
| Hydration errors | Components using browser APIs must have `"use client"` directive. |
| Build fails | Run `npm run build` to see specific error messages. |

---

## ⚙️ Tech Stack

| Package | Version | Purpose |
|---|---|---|
| Next.js | 16.2.4 | React framework (App Router) |
| Tailwind CSS | 4.x | Utility-first CSS |
| Framer Motion | Latest | UI animations |
| GSAP | Latest | Scroll & timeline animations |
| Lenis | Latest | Smooth scrolling |
| Lucide React | Latest | Icon system |

---

## 🎨 Design Tokens

All design tokens live in `src/styles/globals.css`:

- **Colors:** `--color-bg-primary`, `--color-accent-purple`, `--color-accent-violet`
- **Gradients:** `--gradient-primary`, `--gradient-dark`, `--gradient-glass`
- **Typography:** Outfit (headings), Space Grotesk (body)
- **Effects:** `.glass`, `.glass-strong`, `.text-gradient`, `.glow-purple`
- **Spacing:** `--section-padding`, `--container-max`
- **Easing:** `--ease-out-expo`, `--transition-fast/medium/slow`

---

## 📄 License

MIT — Use freely for your projects.
