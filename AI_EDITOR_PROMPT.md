# AI Editor Prompt — Build TAKUMI (匠) Watch Brand Website

> **Instructions:** Copy this entire prompt into your AI editor (Cursor / Windsurf / Claude Code). Reference `Product.md` in your project root as the source of truth for all design decisions.

---

## Prompt

Read `Product.md` in the project root — it's the full PRD for this project. Build the complete TAKUMI (匠) Japanese luxury watch brand landing page following every spec in that document.

### Phase 1 — Project Setup

1. Initialize Next.js 14 with App Router, TypeScript, Tailwind CSS:
   ```
   npx create-next-app@14 takumi-watches --typescript --tailwind --app --src-dir=false --import-alias="@/*"
   ```

2. Install all dependencies:
   ```
   npm install gsap @gsap/react framer-motion lenis class-variance-authority clsx tailwind-merge lucide-react
   npx shadcn@latest init
   npx shadcn@latest add button dialog input toast accordion sheet
   ```

3. Create `lib/constants.ts` — the single source of truth for brand data:
   ```typescript
   export const BRAND = {
     name: "TAKUMI",
     nameJp: "匠",
     tagline: "時を紡ぐ — Weaving Time",
     email: "contact@takumi-watches.jp",
     phone: "+81-3-6284-1968",
     address: "4-12-8 Ginza, Chuo-ku, Tokyo 104-0061",
     social: {
       instagram: "https://instagram.com/takumi_watches",
       twitter: "https://x.com/takumi_watches",
     },
     founded: 1968,
   } as const;
   ```
   **CRITICAL:** Every email, phone, address reference across the entire site MUST import from this file. Zero hardcoded strings anywhere else.

4. Configure `tailwind.config.ts` with the Japanese color palette from Product.md:
   - `ai: "#1B3A4B"`, `kinari: "#F5F0E8"`, `sumi: "#1A1A1A"`, `sakura: "#D4A5A5"`, `matcha: "#6B8E6B"`, `kinu: "#FAFAF7"`, `gin: "#C0C0C0"`, `kurenai: "#B33A3A"`
   - Extend fontFamily: `display: ["Cormorant Garamond", "Georgia", "serif"]`, `body: ["Zen Kaku Gothic New", "sans-serif"]`, `jp: ["Noto Serif JP", "serif"]`, `mono: ["IBM Plex Mono", "monospace"]`

5. Setup `globals.css`:
   - Import Google Fonts: Cormorant Garamond (300,500,700), Zen Kaku Gothic New (300,400), Noto Serif JP (400,700), IBM Plex Mono (400)
   - CSS variables matching the Tailwind colors
   - Grain overlay using CSS pseudo-element with SVG noise filter at 3-5% opacity on `body::after`
   - Custom crosshair cursor on desktop
   - Lenis smooth scroll base styles
   - `@media (prefers-reduced-motion: reduce)` — disable all transforms, parallax, and GSAP scrub. Keep opacity transitions only.

6. Create `lib/gsap.ts` — register GSAP plugins:
   ```typescript
   import { gsap } from "gsap";
   import { ScrollTrigger } from "gsap/ScrollTrigger";
   gsap.registerPlugin(ScrollTrigger);
   export { gsap, ScrollTrigger };
   ```

7. Create `lib/utils.ts` with the `cn()` helper (clsx + tailwind-merge).

8. Create `lib/watches.ts` — collection data array for the 3 watches (HARUKAZE, MOMIJI, FUYUZORA) with name, nameJp, price, description, specs, and Unsplash image URLs.

9. Setup `app/layout.tsx`:
   - Import fonts via `next/font/google`
   - Initialize Lenis smooth scroll with GSAP ticker sync in a client component wrapper
   - Include `<GrainOverlay />` component
   - Wrap children in Framer Motion `<AnimatePresence>` for page transitions

### Phase 2 — Hero Section (`components/sections/Hero.tsx`)

This is the most important section. It must feel cinematic.

- Full viewport height (100vh), overflow hidden
- **3-layer parallax composition:**
  - **Layer 1 (Background):** Full-bleed image from Unsplash (zen garden / Japanese mountain mist). Use `next/image` with `priority`, `fill`, `object-cover`. Apply slow Ken Burns zoom animation (CSS `@keyframes` scale 1→1.08 over 15s, infinite alternate).
  - **Layer 2 (Midground):** Hero watch image centered. On desktop: GSAP 3D tilt effect — track mouse position, calculate normalized X/Y from center, `gsap.to(watchRef, { rotateY: x * 8, rotateX: y * -8, duration: 0.6, ease: "power2.out" })`. On mouse leave, reset to 0. On page load: `scale: 0.8→1, opacity: 0→1` over 1.5s with `ease: "power4.out"`. The watch should have `perspective: 1000px` on its parent.
  - **Layer 3 (Foreground):** Text content with staggered GSAP reveal. Each line animates with `clipPath: inset(0 100% 0 0) → inset(0 0% 0 0)`, stagger 0.2s, ease `power3.out`.

- **Text stack (exact hierarchy):**
  - Small caps label: `TAKUMI 匠 — SINCE 1968` in `--gin` color, letter-spacing 0.3em
  - Main heading: `"Where Silence\nMeets Precision"` — Cormorant Garamond, 80px desktop / 40px mobile, font-weight 300
  - Subtext: `"Each timepiece is a meditation in metal —\nforged in the mountains of Suwa, Japan."` — Zen Kaku Gothic, 18px, `--gin`, max-width 480px
  - CTA button: glassmorphism style (`backdrop-blur`, semi-transparent border in `--sakura`), hover fills with `--sakura`. Text: "Explore the Collection →"

- **Scroll indicator** at bottom center: thin animated line (height oscillates) + text "下にスクロール" in small text. Fades out on scroll or after 3s.

### Phase 3 — Philosophy Section (`components/sections/Philosophy.tsx`)

- GSAP ScrollTrigger **pinned section** — section stays fixed while user scrolls through 3 panels.
- Total scroll distance = 3x viewport height (each panel = 1vh scroll).
- 3 panels with crossfade transitions (opacity + `y: 30→0`):
  1. 一期一会 (Ichi-go Ichi-e) — "Every second is unrepeatable. We craft for the weight of that truth." + watch hands macro image
  2. 侘寂 (Wabi-Sabi) — "The brushed steel remembers every hand that shaped it." + brushed metal texture image
  3. 間 (Ma) — "The silence between ticks is where time lives." + minimalist dial image
- Right edge: 3-dot progress indicator, active dot = `--sakura` fill.
- Japanese characters displayed large (120px+) at low opacity (15%) as background decoration.

### Phase 4 — Collection Section (`components/sections/Collection.tsx`)

- Section heading: "The Collection" + コレクション in Japanese
- 3 watch cards: desktop = 3-column grid, mobile = horizontal scroll with snap
- **Card design:**
  - Glassmorphism card: `backdrop-filter: blur(20px)`, `bg-kinu/80`, subtle `--gin` border
  - Watch image with hover `scale(1.05)` + deeper shadow transition
  - Watch name in Cormorant Garamond, Japanese name below, price in IBM Plex Mono
  - "Discover →" link with magnetic hover (Framer Motion `useMotionValue` + `useTransform` — button follows cursor within a constrained radius)
- **Card entrance:** GSAP ScrollTrigger at `start: "top 80%"`, stagger 0.15s, `y: 60→0, opacity: 0→1`, ease `power3.out`
- **On card click:** Open shadcn Dialog modal with full watch details — larger image, specs table, description, "Request Appointment" button

### Phase 5 — Craftsmanship Section (`components/sections/Craftsmanship.tsx`)

- Section heading: "The Artisan's Journey" + 職人の旅路
- **GSAP horizontal scroll** — section pins, content scrolls horizontally as user scrolls vertically
- 5 process steps, each ~30vw wide:
  1. Design (設計) — pencil sketch image
  2. Movement (ムーブメント) — watch gears macro
  3. Polishing (研磨) — Zaratsu technique image
  4. Assembly (組立) — hands assembling
  5. Testing (検査) — testing rig
- Each step: large step number (01–05) in `--gin` at 15% opacity as background, Japanese + English title, 2-line description, full-bleed photo
- Step number counter animates (counts up) as each step enters viewport

### Phase 6 — Heritage Section (`components/sections/Heritage.tsx`)

- Section heading: "Heritage" + 歴史
- **Vertical timeline** — thin center line in `--gin`
- 6 events (1968, 1975, 1988, 2001, 2015, 2026) alternating left/right on desktop, all left-aligned on mobile
- The center line **draws itself** using SVG `stroke-dashoffset` animated by GSAP ScrollTrigger scrub
- Each event: year in large Cormorant Garamond, event text in Zen Kaku Gothic
- Events animate in from their respective sides (`x: ±40→0, opacity: 0→1`) triggered by scroll

### Phase 7 — Testimonials (`components/sections/Testimonials.tsx`)

- 3 editorial quote cards, auto-rotating every 6s
- Large `"` quotation mark in `--sakura` at 30% opacity as decoration
- Quote in Cormorant Garamond italic, attribution below in Zen Kaku Gothic
- Framer Motion `AnimatePresence` mode="wait" for crossfade between quotes
- Manual navigation dots below, active = `--sakura`
- `prefers-reduced-motion`: disable auto-rotate, show all 3 stacked

### Phase 8 — Newsletter CTA (`components/sections/Newsletter.tsx`)

- Full-width section with `--sumi` background
- Heading: "Join the Atelier" + アトリエに参加
- Subtext: "Receive our seasonal journal — stories of craft, time, and purpose."
- Email input (shadcn Input) + Submit button (shadcn Button with `--sakura` styling)
- Placeholder text in input: `BRAND.email` imported from constants
- Background: subtle floating particle dots (CSS-only animation, no JS library)

### Phase 9 — Navigation (`components/layout/Navbar.tsx`)

- **Desktop:** Horizontal bar — logo left ("TAKUMI 匠"), center nav links (Philosophy · Collection · Craftsmanship · Heritage · Contact), right side: CTA button
- **Mobile:** Hamburger icon → full-screen overlay menu with Framer Motion staggered entrance (`components/layout/MobileMenu.tsx`)
- **Scroll behavior:** Starts fully transparent over hero → becomes glassmorphism (`backdrop-filter: blur(16px)`, semi-transparent `--kinari` bg) when `scrollY > 100px`. Transition: 0.3s ease.
- **Active section detection:** GSAP ScrollTrigger updates active nav link with `--sakura` underline

### Phase 10 — Footer (`components/layout/Footer.tsx`)

- 4-column layout (stacks on mobile): Brand · Navigation · Legal · Contact
- **Brand:** Logo + tagline + social icons (Lucide `Instagram`, `Twitter`)
- **Navigation:** Anchor links to all sections
- **Legal:** Links to `/privacy`, `/terms`, `/cookies`
- **Contact:** `{BRAND.email}`, `{BRAND.phone}`, `{BRAND.address}` — ALL imported from `lib/constants.ts`
- Bottom bar: `© 2026 TAKUMI. All rights reserved.` left, "Crafted in Tokyo" right
- All links: hover color transition to `--sakura`
- GSAP entrance: staggered column fade-in on scroll
- Unsplash attribution line at very bottom in small text

### Phase 11 — Auxiliary Pages

All pages share Navbar + Footer. Wrap in `components/shared/PageTransition.tsx` (Framer Motion: `initial={{ opacity: 0, y: 20 }}`, `animate={{ opacity: 1, y: 0 }}`, `exit={{ opacity: 0, y: -20 }}`, transition 0.4s).

**`app/contact/page.tsx`:**
- Split layout: left = contact form, right = address card with map placeholder (styled div with pin icon)
- Form: Name, Email, Subject (shadcn Select: General / Purchase Inquiry / Press / Careers), Message (textarea)
- On submit: shadcn Toast — "ありがとうございます — Thank you. We'll respond within 48 hours."
- Below form: `{BRAND.email}`, `{BRAND.phone}`, `{BRAND.address}`

**`app/privacy/page.tsx`:**
- Clean article layout, max-width 720px centered, generous line-height (1.8)
- Sections: Information We Collect, How We Use It, Cookies, Third-Party Services, Your Rights, Contact Us
- Every email reference = `{BRAND.email}`

**`app/terms/page.tsx`:**
- Same layout as privacy
- Sections: Acceptance of Terms, Use of Website, Intellectual Property, Limitation of Liability, Governing Law (Japan), Contact
- Every email/address = imported from BRAND

**`app/cookies/page.tsx`:**
- Same layout + cookie category table (Essential / Analytics / Preferences)
- Link back to privacy policy

### Phase 12 — Polish & Performance

- All images: `next/image` with proper `sizes` attribute, `quality={85}`, lazy loading (except hero)
- GSAP tree-shaking: only import `gsap`, `ScrollTrigger`
- Font loading: `display: "swap"`, preload Cormorant Garamond 300 + Zen Kaku Gothic 400
- `prefers-reduced-motion` media query: disable parallax, GSAP scrub, Ken Burns, 3D tilt. Keep opacity fades.
- Keyboard accessibility: all interactive elements focusable, visible `--sakura` focus ring
- Skip-to-content link
- All images have descriptive alt text
- Color contrast ≥ 4.5:1 for body, ≥ 3:1 for large text
- Responsive: test at 375px, 640px, 768px, 1024px, 1440px

### Image Strategy

Use Unsplash URLs via `next/image`. Here are the search terms for each section — find real Unsplash URLs and use them:

| Section | Search on Unsplash |
|---------|-------------------|
| Hero BG | "zen garden morning mist japan" or "japanese mountain lake mist" |
| Hero Watch | "luxury watch product shot" (or use a transparent PNG placeholder) |
| Philosophy 1 | "watch hands macro" |
| Philosophy 2 | "brushed metal texture steel" |
| Philosophy 3 | "minimalist watch white dial" |
| Collection watches | "luxury watch white dial", "luxury watch gold", "luxury watch dark blue" |
| Craftsmanship steps | "watchmaker", "watch movement gears", "metal polishing", "craftsman hands", "precision testing" |
| Heritage | "japanese traditional workshop" |
| Contact | "tokyo ginza evening" |

### Final Checklist

- [ ] `BRAND.email` appears ONLY in `lib/constants.ts` — grep the entire codebase to confirm zero hardcoded emails elsewhere
- [ ] Every page has Navbar + Footer
- [ ] Framer Motion page transitions on all route changes
- [ ] GSAP ScrollTrigger cleanup in `useEffect` return / `useGSAP` context revert
- [ ] Lenis + GSAP ticker sync working
- [ ] Mobile menu opens/closes with animation
- [ ] All shadcn components properly themed with Japanese color palette
- [ ] Grain overlay visible but subtle (3-5% opacity)
- [ ] Contact form shows toast on submit
- [ ] No console errors, no hydration mismatches
- [ ] `npm run build` passes with zero errors

Build the entire project following this spec. Start with Phase 1 setup and work through each phase sequentially. Do NOT skip any section. Every animation, every color, every font choice is specified — follow the PRD exactly.