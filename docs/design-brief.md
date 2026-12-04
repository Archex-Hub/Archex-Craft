# Archex Craft — Design Brief (Level 3: Motion Art Direction)

## 1. Design Intake Gate

- **Audience / ICP:** Business owners, startup founders, and operations leads who need a website, web application, custom software, AI automation, mobile app, or e-commerce store—and want direct access to the developers building it without agency layers or vague jargon.
- **Visitor awareness & traffic assumptions:** Mixed direct/referral, organic search, and social/LinkedIn traffic. Visitors should understand what Archex Craft does within **10 seconds** and reach any core destination within **3 clicks**.
- **Primary CTA:** `Start a Project ↗` / `Let's Talk ↗` / `Start a Conversation ↗` → `/contact` (4-field enquiry form) or direct email `hello@archexweb.in`.
- **Secondary CTA:** `Explore Services ↓` (scrolls to Services on `/`) and `Meet Archex Craft ↗` (`/about`).
- **Exact offer & customer outcome:** Websites, web applications, custom software, AI & automation, mobile apps, and e-commerce stores tailored to how the client's business works—delivered with clear pricing, clear timelines, direct developer communication, and full code ownership.
- **Conversion event:** Completed submission of the 4-field enquiry form (Name, Email, What do you need?, Tell us a little about it) or initiating a `mailto:hello@archexweb.in` email. *(Note: Backend email/CRM delivery is not yet connected; the form validates client-side and provides an instant confirmation state plus a pre-filled `mailto:` fallback.)*
- **Top 3 objections & resolution:**
  1. *Unclear pricing & timelines* → Addressed directly in Why Us ("Clear pricing and timelines"), Process (01 Discuss → 02 Plan → 03 Build → 04 Launch), and FAQ.
  2. *Communication gaps / agency middlemen* → Addressed in Why Us ("Direct communication with developers") and About ("Small details. Solid engineering.").
  3. *Vendor lock-in* → Addressed in Why Us ("You own what we build.") and FAQ.
- **Evidence boundaries:** No fabricated client logos, testimonials, case study metrics, or guarantees. Copy adheres strictly to the plain-language writing rules and keeps the homepage around **250–350 words**.

## 2. Level 3 Justification & Art Direction

- **Selected Level:** **Level 3 — Motion Art Direction Agent**.
- **Visual Thesis:** *Architectural Aqua Precision* — Dark-first with crisp light sections. Calm confidence, subtle futuristic depth, and editorial restraint.
- **Palette — Aqua Tech:**
  - `#101F25` Midnight Teal (Primary dark surface)
  - `#1B3B40` Deep Ocean (Secondary dark surface)
  - `#85CED1` Aqua Splash (Signature accent)
  - `#397F83` Ocean Teal (Secondary accent)
  - `#E8F3F2` Ice Mist (Light accent surface)
  - `#F7F9F8` Soft White (Main light background)
  - Supporting UI: `#718589`, `#D9E5E3`, `#FFFFFF`, `#24343A`
- **Typography:**
  - Single font family: `Vankis` (Zeenesia Studio) across the entire site, weights `400`, `500`, `600`, `700` (using `Plus Jakarta Sans` as the geometric fallback until licensed `Vankis-*.woff2` files are placed in `public/fonts/`).
  - Scale: Hero `h1` Bold 700 (`64–76px`), Section `h2` SemiBold 600 (`36–44px`), Card `h3` Medium 500 (`20–24px`), Body Regular 400 (`16–18px`), Navigation Medium 500 (`14–15px`), Buttons SemiBold 600 (`14–16px`).
  - Rules: Sentence case (no excessive uppercase), short headings, no unnecessary italics, generous line spacing, no excessive letter spacing, no animated/distorted text effects, strictly 1 `<h1>` per page.
- **Glassmorphism Rules:** Used selectively for the floating navigation bar, hero architectural glass prism, and selected light service/feature panels (`rgba(255,255,255,0.12)` / `rgba(16,31,37,0.72)`, `1px` translucent border, `16–24px` blur, `14–20px` radius).

## 3. Motion Map (Level 3)

| Element / Section | Trigger | Motion & Easing | Reduced-Motion Alternative |
|---|---|---|---|
| **Top Navigation** | Scroll > 24px | Minimal top morph: compacts padding, deepens frosted glass & subtle aqua border (`0.3s cubic-bezier(0.22,1,0.36,1)`) | Instant state change, no transform |
| **Hero Aqua Prism** | Mount + Scroll | Subtle layered glass depth & gentle vertical parallax (`useScroll` + `useTransform`) | Static layered architectural composition |
| **Section Introductions** | Viewport (`once: true`) | Varied per section: horizontal rule draw, masked vertical rise (`14px`), or subtle opacity settle | Immediate full opacity, no translate |
| **Services Cards** | Hover / Focus | Shared-layout aqua highlight border + `↗` diagonal micro-shift (`180ms`) | Static highlight border, no shift |
| **Process Timeline (01–04)** | Scroll in view | Progressive connecting line draw (`scaleX` / `scaleY`) across 01 Discuss → 02 Plan → 03 Build → 04 Launch | Static visible connector line |
| **FAQ Accordion** | Click / Enter / Space | Smooth height/opacity reveal (`AnimatePresence`) + `+` to `×` rotation | Instant expand/collapse |

## 4. Route Architecture

- `/` — Homepage (8 focused sections: Hero, Introduction, Services, Why Us, Process, About, FAQ, Final CTA)
- `/services` — All 6 services with clear one-line descriptions, what's included, and direct enquiry links
- `/about` — Studio philosophy ("Small details. Solid engineering."), working principles, and direct CTA
- `/contact` — 4-field enquiry form (Name, Email, What do you need?, Tell us a little about it) + `hello@archexweb.in`
