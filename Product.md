# Product Requirements Document
## TAKUMI (匠) — Fictional Japanese Watch Brand Landing Page

**Version:** 1.0  
**Date:** May 25, 2026  
**Author:** Mridul  
**Status:** Ready for Development

---

## 1. Product Overview

A single-page luxury landing site for **TAKUMI (匠)** — a fictional Japanese watch brand inspired by Grand Seiko's philosophy of *"The Nature of Time."* The site tells a story: from raw Japanese craftsmanship to the final timepiece on the wrist. Every scroll is a chapter.

**Brand Name:** TAKUMI (匠) — meaning "artisan" or "master craftsman"  
**Tagline:** *時を紡ぐ — Weaving Time*  
**Core Mood:** Wabi-sabi minimalism meets premium glass morphism. Quiet confidence. No flash — just precision.

---

## 2. Design Philosophy

### 2.1 Color System (Japanese Traditional Palette)

| Token | Name | Hex | Usage |
|-------|------|-----|-------|
| `--ai` | 藍 Indigo | `#1B3A4B` | Primary text, nav |
| `--kinari` | 生成 Raw Silk | `#F5F0E8` | Background base |
| `--sumi` | 墨 Ink | `#1A1A1A` | Deep sections, footer |
| `--sakura` | 桜 Cherry Blossom | `#D4A5A5` | Accent highlights, CTAs |
| `--matcha` | 抹茶 Green Tea | `#6B8E6B` | Secondary accent |
| `--kinu` | 絹 Silk White | `#FAFAF7` | Card backgrounds |
| `--gin` | 銀 Silver | `#C0C0C0` | Metallic accents, borders |
| `--kurenai` | 紅 Crimson | `#B33A3A` | Error states, urgent CTAs |

### 2.2 Typography

| Role | Font | Fallback | Weight |
|------|------|----------|--------|
| Display/Hero | **Cormorant Garamond** | Georgia, serif | 300, 500, 700 |
| Body | **Zen Kaku Gothic New** | sans-serif | 300, 400 |
| Japanese Characters | **Noto Serif JP** | serif | 400, 700 |
| Monospace/Details | **IBM Plex Mono** | monospace | 400 |

### 2.3 Visual Language

- **Glassmorphism:** `backdrop-filter: blur(20px)` + `background: rgba(255,255,255,0.06)` on cards. Subtle, not overdone.
- **Grain overlay:** CSS noise texture at 3-5% opacity across full page for analog film feel.
- **Gold/Silver metallic gradients** on watch detail callouts.
- **Parallax depth:** Minimum 3 layers on hero. Watch moves at 0.5x scroll speed, text at 1x, particles at 1.5x.
- **Cursor:** Custom crosshair cursor on desktop — thin, elegant, `+` shape in `--gin` color.

---

## 3. Tech Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | **Next.js 14** (App Router) | SSR, image optimization, routing |
| Styling | **Tailwind CSS** + **shadcn/ui** | Utility-first + accessible primitives |
| Animation (scroll) | **GSAP** + ScrollTrigger | Pinning, timeline scrubbing, performance |
| Animation (layout) | **Framer Motion** | Page transitions, component mount/unmount |
| UI Primitives | **shadcn/ui** | Dialog, Sheet, Accordion, Toast |
| Images | **Unsplash API** + Next/Image | Free commercial-use photography |
| Deployment | **Vercel** | Edge, preview deploys |
| Analytics | **Vercel Analytics** | Zero-config |

### 3.1 Key Libraries

```json
{
  "dependencies": {
    "next": "^14.2",
    "react": "^18.3",
    "tailwindcss": "^3.4",
    "gsap": "^3.12",
    "framer-motion": "^11",
    "@gsap/react": "^2.1",
    "lenis": "^1.1",
    "class-variance-authority": "^0.7",
    "clsx": "^2.1",
    "tailwind-merge": "^2.3",
    "lucide-react": "^0.400"
  }
}
```

### 3.2 Architecture Pattern: Centralized Config

**Global email constant** — single source of truth:

```typescript
// lib/constants.ts
export const BRAND = {
  name: "TAKUMI",
  nameJp: "匠",
  tagline: "時を紡ぐ — Weaving Time",
  email: "contact@takumi-watches.jp",
  phone: "+81-3-XXXX-XXXX",
  address: "4-12-8 Ginza, Chuo-ku, Tokyo 104-0061",
  social: {
    instagram: "https://instagram.com/takumi_watches",
    twitter: "https://x.com/takumi_watches",
  },
} as const;
```

Every component imports from `BRAND`. Change the email once → updates everywhere (nav, footer, contact form, privacy page, legal pages).

---

## 4. Page Structure & Sections

The site is one continuous scroll-driven narrative with 9 story chapters + 3 auxiliary pages.

### 4.1 Navigation (Sticky)

- **Desktop:** Horizontal bar. Logo left (TAKUMI 匠), nav links center, language toggle + CTA right.
- **Mobile:** Hamburger → full-screen overlay with staggered Framer Motion entrance.
- **Behavior:** Transparent on hero → `backdrop-filter: blur(16px)` glassmorphism on scroll (triggered at `scrollY > 100px`).
- **Nav Links:** Philosophy · Collection · Craftsmanship · Heritage · Contact
- **Active Section:** Thin `--sakura` underline, driven by GSAP ScrollTrigger section detection.

### 4.2 Hero Section — "The First Moment" (100vh)

**This is THE section. Make or break.**

**Layout:** Full viewport. Three-layer parallax composition.

| Layer | Content | Scroll Speed | Animation |
|-------|---------|--------------|-----------|
| Background | Unsplash: Japanese zen garden, morning mist, soft light | Fixed / 0.3x | Slow Ken Burns zoom (15s loop) |
| Midground | Hero watch image (high-res PNG, transparent bg) | 0.5x parallax | GSAP: rotates subtly on mouse move (3D tilt, max ±8°). On load: scales from 0.8→1.0 with `ease: "power4.out"` over 1.5s |
| Foreground | Typography + CTA | 1x (normal) | Staggered reveal: each line 0.2s delay, `clipPath` wipe from left |

**Hero Text Stack:**
```
[small caps, --gin, tracking-widest]
TAKUMI 匠 — SINCE 1968

[Cormorant Garamond, 80px desktop / 40px mobile, weight 300]
Where Silence
Meets Precision

[Zen Kaku Gothic, 18px, --gin, max-width 480px]
Each timepiece is a meditation in metal — 
forged in the mountains of Suwa, Japan.

[CTA Button — glassmorphism, --sakura border, hover: fill]
Explore the Collection →
```

**Watch 3D Tilt Effect (GSAP):**
```
onMouseMove → calculate normalized X/Y from center
→ gsap.to(watchRef, { rotateY: x * 8, rotateX: y * -8, duration: 0.6, ease: "power2.out" })
onMouseLeave → gsap.to(watchRef, { rotateY: 0, rotateX: 0 })
```

**Scroll Indicator:** Animated thin line + 下にスクロール (Scroll Down) at bottom center. Fades out after 3s or on first scroll.

### 4.3 Philosophy Section — "The Way of Time" (100vh, pinned)

**GSAP ScrollTrigger pinned section.** User scrolls through 3 philosophy panels while the section stays fixed.

**Panels (scrubbed on scroll):**

1. **一期一会 (Ichi-go Ichi-e)** — "One time, one meeting"  
   Text: *Every second is unrepeatable. We craft for the weight of that truth.*  
   Visual: Extreme macro shot of watch hands ticking (Unsplash). Fade in from 0 opacity.

2. **侘寂 (Wabi-Sabi)** — "Beauty in imperfection"  
   Text: *The brushed steel remembers every hand that shaped it.*  
   Visual: Close-up of brushed metal texture. Crossfade from panel 1.

3. **間 (Ma)** — "Negative space"  
   Text: *The silence between ticks is where time lives.*  
   Visual: Minimalist dial shot, white space dominant. Crossfade from panel 2.

**Animation:** Each panel crossfades (opacity + slight Y-translate). Progress bar on right edge shows current panel (3 dots, active = `--sakura`).

### 4.4 Collection Section — "Three Seasons"

**3 watch cards in horizontal scroll (mobile) / grid (desktop).**

| Watch | Name | Price | Unsplash Keyword |
|-------|------|-------|------------------|
| Spring | HARUKAZE 春風 | ¥1,280,000 | "luxury watch white dial" |
| Autumn | MOMIJI 紅葉 | ¥1,480,000 | "luxury watch gold dial" |
| Winter | FUYUZORA 冬空 | ¥1,680,000 | "luxury watch dark dial" |

**Card Design:**
- Glassmorphism card with `--kinu` background
- Watch image with hover: `scale(1.05)` + shadow deepens
- Name in Cormorant Garamond, price in IBM Plex Mono
- "Discover →" link with magnetic hover effect (Framer Motion `useMotionValue` + `useTransform`)
- On click → shadcn Dialog (modal) with full specs, 4-image gallery, and "Request Appointment" CTA

**Card Entrance:** Staggered from bottom, 0.15s delay between cards. GSAP `scrollTrigger: { start: "top 80%" }`.

### 4.5 Craftsmanship Section — "The Artisan's Journey" (Horizontal Scroll)

**Full-width horizontal scroll section driven by GSAP ScrollTrigger + pin.**

5 process steps, each taking ~30vw width:

1. **Design** — 設計 — Pencil sketch on washi paper. Sepia-toned image.
2. **Movement** — ムーブメント — Macro of watch movement gears. Metallic color grade.
3. **Polishing** — 研磨 — Zaratsu polishing technique. Unsplash: "metal polishing craftsman"
4. **Assembly** — 組立 — Hands assembling components. Warm light.
5. **Testing** — 検査 — Watch in pressure chamber / testing rig.

Each step: large number (01-05) in `--gin` at 20% opacity as background, step name in Japanese + English, 2-line description, and a full-bleed photograph.

**Animation:** Section pins. Horizontal translate driven by vertical scroll. Each step triggers a counter animation (step number counts up).

### 4.6 Heritage Section — "Since 1968"

**Timeline layout — vertical on mobile, alternating left-right on desktop.**

| Year | Event |
|------|-------|
| 1968 | Founded in Suwa, Nagano Prefecture |
| 1975 | First in-house caliber movement |
| 1988 | Introduction of Zaratsu polishing |
| 2001 | Grand Complication series launched |
| 2015 | Spring Drive technology perfected |
| 2026 | HARUKAZE collection — present day |

**Design:** Thin vertical line (`--gin`), year markers as small circles. Events alternate sides. Each event fades + slides in from its side on scroll. The line draws itself (SVG `stroke-dashoffset` animation via GSAP).

### 4.7 Testimonials — "Voices of Time"

**3 editorial-style quote cards.**

- Large opening quotation mark in `--sakura` at 30% opacity
- Quote text in Cormorant Garamond italic
- Name + title below in Zen Kaku Gothic
- Subtle parallax on the quotation mark decoration

**Auto-rotate** every 6s with Framer Motion `AnimatePresence` crossfade. Manual dots below.

### 4.8 Newsletter / CTA Section — "Join the Atelier"

- Full-width dark section (`--sumi` background)
- Large text: *Receive our seasonal journal — stories of craft, time, and purpose.*
- Email input + submit button (shadcn Input + Button)
- Email input uses `BRAND.email` as placeholder text
- Subtle particle animation in background (CSS-only floating dots, no heavy lib)

### 4.9 Footer

- 4-column layout: Brand · Navigation · Legal · Contact
- **Brand column:** Logo, tagline, social icons (Lucide: Instagram, Twitter/X)
- **Navigation:** All section anchors
- **Legal:** Privacy Policy · Terms of Service · Cookie Policy (links to `/privacy`, `/terms`, `/cookies`)
- **Contact:** `{BRAND.email}` · `{BRAND.phone}` · `{BRAND.address}` — all pulled from constants
- Bottom bar: `© 2026 {BRAND.name}. All rights reserved.` + "Crafted in Tokyo" right-aligned
- Hover effects: `--sakura` color transition on all links

---

## 5. Auxiliary Pages

All share the same nav + footer. Wrapped in Framer Motion `<AnimatePresence>` page transitions (fade + slight Y-shift, 0.4s).

### 5.1 `/privacy` — Privacy Policy

- Standard privacy policy content
- Sections: Data Collection, Usage, Cookies, Third Parties, Rights, Contact
- Contact references use `{BRAND.email}`
- Clean typography, generous line-height (1.8), max-width 720px centered

### 5.2 `/terms` — Terms of Service

- Standard terms content
- Sections: Acceptance, Use of Site, Intellectual Property, Limitation of Liability, Governing Law (Japanese law), Contact
- All email/address references from `BRAND` constant

### 5.3 `/cookies` — Cookie Policy

- Cookie categories: Essential, Analytics, Preferences
- Table format for cookie descriptions
- Link to privacy policy
- Contact: `{BRAND.email}`

### 5.4 `/contact` — Contact Page

- Split layout: Left = contact form (shadcn inputs), Right = map placeholder + address card
- Form fields: Name, Email, Subject (dropdown: General / Purchase / Press / Careers), Message
- Submit triggers a shadcn Toast: "ありがとうございます — Thank you. We'll respond within 48 hours."
- Below form: Direct email (`{BRAND.email}`), phone, address — all from `BRAND` constant
- Background: subtle grid pattern

---

## 6. Animation Specification

### 6.1 GSAP Animations

| Target | Trigger | Animation | Ease |
|--------|---------|-----------|------|
| Hero watch | Page load | `scale: 0.8→1, opacity: 0→1` | `power4.out` |
| Hero text lines | Page load (staggered) | `clipPath: inset(0 100% 0 0) → inset(0 0% 0 0)` | `power3.out` |
| Philosophy panels | ScrollTrigger pin | Crossfade `opacity` + `y: 30→0` per panel | `power2.inOut` |
| Collection cards | ScrollTrigger `top 80%` | `y: 60→0, opacity: 0→1`, stagger 0.15s | `power3.out` |
| Craftsmanship | ScrollTrigger pin | `x` translate horizontal scroll | `none` (scrub) |
| Heritage timeline | ScrollTrigger per event | Alternating `x: -40→0` / `x: 40→0` + opacity | `power2.out` |
| Heritage line | ScrollTrigger | SVG `drawSVG: "0% 0%" → "0% 100%"` | `none` (scrub) |
| Footer | ScrollTrigger `top 90%` | Staggered column fade-in | `power2.out` |

### 6.2 Framer Motion Animations

| Target | Trigger | Animation |
|--------|---------|-----------|
| Mobile nav overlay | Menu toggle | `variants: { open: { opacity: 1, x: 0 }, closed: { opacity: 0, x: "100%" } }` |
| Page transitions | Route change | `initial: { opacity: 0, y: 20 }` → `animate: { opacity: 1, y: 0 }` → `exit: { opacity: 0, y: -20 }` |
| Modal (watch detail) | Dialog open | `scale: 0.95→1, opacity: 0→1` |
| Testimonial rotation | Auto / click | `AnimatePresence` mode="wait", crossfade |
| Collection card hover | Hover | Magnetic cursor follow via `useMotionValue` |

### 6.3 Lenis Smooth Scroll

```typescript
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: "vertical",
  smoothWheel: true,
});
```

Integrate with GSAP ticker for ScrollTrigger sync.

---

## 7. Responsive Breakpoints

| Breakpoint | Width | Key Changes |
|------------|-------|-------------|
| Mobile | `<640px` | Single column, horizontal card scroll, hamburger nav, hero text 40px |
| Tablet | `640-1024px` | 2-column grid, nav collapses at 768px |
| Desktop | `1024-1440px` | Full layout, 3-column collection grid |
| Wide | `>1440px` | Max-width 1440px container, centered |

---

## 8. Performance Requirements

| Metric | Target |
|--------|--------|
| LCP | < 2.5s |
| FID | < 100ms |
| CLS | < 0.1 |
| Lighthouse (mobile) | > 90 |
| Bundle size (JS) | < 200KB gzipped (excluding GSAP) |

**Strategies:**
- Next/Image with `priority` on hero image, `loading="lazy"` on everything below fold
- GSAP tree-shaken: import only `gsap`, `ScrollTrigger`, `ScrollToPlugin`
- Fonts: `display: swap`, preload hero fonts only (Cormorant Garamond 300, Zen Kaku Gothic 400)
- Unsplash images served via Next/Image with `quality={85}` and responsive `sizes`

---

## 9. Image Strategy (Unsplash)

All images sourced from Unsplash with proper attribution in footer.

| Section | Search Keywords | Aspect | Count |
|---------|----------------|--------|-------|
| Hero BG | "zen garden morning mist japan" | 16:9 | 1 |
| Hero Watch | "luxury watch product transparent" | 1:1 | 1 |
| Philosophy 1 | "watch hands macro detail" | 16:9 | 1 |
| Philosophy 2 | "brushed metal texture" | 16:9 | 1 |
| Philosophy 3 | "minimalist watch dial white" | 16:9 | 1 |
| Collection | "luxury watch [white/gold/dark] dial" | 4:5 | 3 |
| Craftsmanship | "watchmaker craftsman hands tools workshop" | 16:9 | 5 |
| Heritage | "japanese traditional craftsmanship" | 3:2 | 3 |
| Testimonials | (no images — quote-only design) | — | 0 |
| Contact | "tokyo ginza street" | 16:9 | 1 |

**Total:** ~16 images

---

## 10. Accessibility

- All images have descriptive `alt` text
- Color contrast ratio ≥ 4.5:1 for body text, ≥ 3:1 for large text
- `prefers-reduced-motion`: disable parallax, GSAP scrub, Ken Burns. Keep opacity transitions only.
- Keyboard navigable: all interactive elements focusable, visible focus ring (`--sakura` outline)
- `aria-label` on all icon buttons and decorative elements
- Skip-to-content link hidden until focused
- Form labels explicitly linked to inputs

---

## 11. Folder Structure

```
takumi-watches/
├── app/
│   ├── layout.tsx              # Root layout + fonts + Lenis
│   ├── page.tsx                # Home (all sections composed)
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── cookies/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── MobileMenu.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Philosophy.tsx
│   │   ├── Collection.tsx
│   │   ├── Craftsmanship.tsx
│   │   ├── Heritage.tsx
│   │   ├── Testimonials.tsx
│   │   └── Newsletter.tsx
│   ├── ui/                     # shadcn components
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── toast.tsx
│   │   └── ...
│   └── shared/
│       ├── SectionHeading.tsx   # Reusable: Japanese + English heading
│       ├── GrainOverlay.tsx     # CSS noise texture
│       └── PageTransition.tsx   # Framer Motion wrapper
├── lib/
│   ├── constants.ts            # BRAND config (single source of truth)
│   ├── gsap.ts                 # GSAP registration + defaults
│   ├── utils.ts                # cn() helper, etc.
│   └── watches.ts              # Collection data
├── hooks/
│   ├── useGSAP.ts
│   ├── useLenis.ts
│   └── useMediaQuery.ts
├── public/
│   ├── fonts/
│   ├── images/
│   └── grain-texture.svg
├── styles/
│   └── globals.css             # Tailwind + CSS vars + grain overlay
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

---

## 12. Milestones

| Phase | Scope | Duration |
|-------|-------|----------|
| **1 — Foundation** | Next.js setup, Tailwind + shadcn, constants, fonts, global styles, Lenis, grain overlay | Day 1 |
| **2 — Hero** | Hero section: parallax layers, GSAP watch tilt, text reveal, scroll indicator | Day 2 |
| **3 — Story Sections** | Philosophy (pinned scroll), Collection (cards + modal), Craftsmanship (horizontal scroll) | Day 3-4 |
| **4 — Heritage + Social Proof** | Timeline, testimonials, newsletter CTA | Day 5 |
| **5 — Nav + Footer + Aux Pages** | Sticky nav, footer, privacy/terms/cookies/contact pages | Day 6 |
| **6 — Polish** | Responsive QA, reduced-motion, performance audit, Lighthouse optimization, deploy | Day 7 |

---

## 13. Success Criteria

- Lighthouse score ≥ 90 across all categories
- Zero layout shift on any viewport
- All GSAP animations hit 60fps on mid-range Android (Pixel 7)
- `BRAND.email` appears in exactly 1 file (`constants.ts`); all references are imports
- `prefers-reduced-motion` fully respected
- Every page transition uses Framer Motion `AnimatePresence`
- Contact form validates and shows toast feedback
- Site tells a coherent story from hero → footer without feeling like disconnected blocks