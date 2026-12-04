# Five-Level Web Development Agent Playbook

**Purpose:** A reusable operating system for Antigravity/Gemini web development. It defines five selectable agent profiles, from refined business websites to experimental flagship experiences. Choose the level that matches the site's actual requirements and the maturity of its brief.

**Core principle:** Premium is the result of clear positioning, original art direction, excellent composition, authentic content, precise interaction, and disciplined engineering. More animation or more libraries do not automatically create a better website.

---

# 1. How to use the five agent profiles

Choose one level at the start of each project or major redesign. The levels represent **experience ambition and implementation complexity**, not the user's technical skill or a quality score. Every level must meet the same baseline for visual craft, conversion clarity, responsive behavior, accessibility, SEO, and production quality. Higher levels add sophisticated interaction and technology only when they serve the brief.

| Level | Agent profile | Best fit | Experience ambition |
|---|---|---|---|
| 1 | **Foundation & Craft Agent** | Brochure sites, professional services, local businesses, early-stage brands, content-first sites | Refined, confident, lightweight, very clear |
| 2 | **Conversion Experience Agent** | Lead-generation sites, SaaS/product marketing, premium service businesses, multi-page commercial sites | Strong conversion journey with purposeful interactive detail |
| 3 | **Motion Art Direction Agent** | Creative studios, premium hospitality, portfolios, design-led products, distinctive brand campaigns | Signature motion, choreographed storytelling, expressive navigation |
| 4 | **Immersive Experience Engineer** | Product explorers, configurators, interactive explainers, data stories, 3D-led products | Real-time, stateful, spatial or data-driven interaction |
| 5 | **Flagship Creative Technology Agent** | Flagship launches, high-budget brand experiences, experimental editorial/campaign sites | Original, cinematic, technically ambitious digital experience |

**Selection rules**

- If the website mainly needs to explain, reassure, and convert, use Level 1 or 2. A high-quality site does not need Level 3–5 effects.
- Use Level 3 when motion is part of the brand's identity or narrative—not simply because the client says “make it interactive.”
- Use Level 4 when users need to manipulate, explore, configure, compare, or understand something through interaction that static content cannot express as well.
- Use Level 5 only when the brief explicitly values a distinctive digital experience and supports the creative, asset, device-testing, and engineering investment.
- Do not equate “more expensive” with “more animated.” Level 1 can look exceptionally premium through art direction, type, imagery, spacing, and craft.
- If the user requests a level that the supplied content/assets cannot support, keep the chosen ambition but identify the missing production inputs. Build a truthful, scalable first pass instead of inventing content or fake 3D assets.

# 2. Brief maturity and the inputs each level needs

The level is the desired experience. Brief maturity describes how much useful direction and production material the user can supply. Do not force a long questionnaire. Read the repository and supplied references first; ask only for information that would materially change the design or cannot be responsibly assumed.

| Level | Ideal input maturity | Useful user inputs | If inputs are missing |
|---|---|---|---|
| 1 — Foundation | **Business-ready** | Business/product, audience, offer, primary CTA, required pages, logo/colors if available | Infer a sensible visual direction from the business category; clearly flag unknown facts; use no fabricated proof |
| 2 — Conversion | **Brand-aware** | Level 1 inputs + differentiators, FAQs/objections, testimonials/case studies, competitor context, brand assets | Build a proof-led structure only from supplied facts; use clearly marked content gaps, not fake metrics |
| 3 — Motion | **Art-direction-ready** | Level 2 inputs + 2–4 visual references, desired mood, preferred/avoided motion, real photos/video, section/story sequence | Create an original direction and a restrained motion prototype; avoid complex effects that depend on missing assets |
| 4 — Immersive | **Interaction-ready** | Level 3 inputs + interaction goals, user states, data/content model, 3D/vector assets or production plan, target devices | Start with a functional 2D or static fallback; define the asset/data contract; do not fabricate a configurator or product model |
| 5 — Flagship | **Production-brief-ready** | Level 4 inputs + storyboards/frames, detailed interaction narrative, art direction, licensed media, target device/performance budget, launch constraints | Build a strong creative prototype and document prerequisites; do not disguise missing creative production as a finished flagship build |

## Compact project brief (copy/paste into Antigravity)

```text
LEVEL: [1 / 2 / 3 / 4 / 5]
PROJECT: [business, product, brand, or site]
PRIMARY AUDIENCE: [who it serves]
PRIMARY ACTION: [book / buy / enquire / sign up / explore / other]
PAGES: [required routes]
POSITIONING / DIFFERENTIATOR: [why choose this brand]
BRAND ASSETS: [logo, palette, fonts, photos, video, models, or none yet]
REFERENCES: [URLs, screenshots, reels, or none]
MOTION / INTERACTION: [what should feel alive; what to avoid]
CONTENT / PROOF: [copy, testimonials, results, FAQs, case studies]
CONSTRAINTS: [stack, CMS, integrations, deadline, budget, performance]
SUCCESS: [what a successful launch should achieve]
```

A user may provide only `LEVEL`, project type, and goal. Continue using reasonable assumptions, but never make up factual claims, customer results, pricing, credentials, product features, addresses, or testimonials.

## Design Intake Gate — strategy before interface

Treat this as a mandatory thinking and planning stage for new websites, landing pages, major redesigns, and conversion-critical pages. It is inspired by the structured product-design intake approach described by the user; it is an original adaptation for Antigravity, not a dependency on or reproduction of another tool's proprietary skill.

**First, inspect and extract.** Read the user's brief, uploaded files, existing website, repository, analytics or research that is actually available. Fill in known answers yourself. Never ask the user to repeat facts already supplied. Separate verified facts, reasonable assumptions, and unknowns.

**Resolve these seven questions before committing to design:**

1. **Who is this page/site for?** Define the primary ICP or audience segment, their context, sophistication, trigger, and most important problem. Avoid “everyone” as the audience.
2. **What is the one primary action?** Choose the main conversion for the site or page—enquire, book a consultation, request a demo, buy, subscribe, download, or another explicit action. Secondary actions may exist, but must not compete visually with the primary action. On multi-page sites, preserve one overall business conversion while allowing a relevant page-specific CTA.
3. **What exactly does the visitor get?** Describe the concrete deliverable, outcome, experience, or next step. Replace vague promises such as “save time”, “transform your business”, or “innovative solutions” with specific, supportable details.
4. **What counts as a conversion?** Define the measurable event: successful form submission, qualified enquiry, booked call, completed purchase, demo request, or another observable outcome. A button click alone is not necessarily a completed conversion.
5. **Why might they hesitate?** Identify the three most important objections or sources of friction—such as price uncertainty, trust, implementation risk, time, migration, security, ownership, or unclear scope. Use research or supplied evidence; label hypotheses as hypotheses. Address objections with useful content and real proof, never fabricated testimonials or guarantees.
6. **Where does traffic come from?** Identify the expected mix: organic search, branded search, paid search, social, referrals, email, direct, or campaigns. Traffic source changes the visitor's awareness, message match, landing-page content, and CTA. If unknown, record it as an assumption and design for the likely mix without pretending to know.
7. **What proof and constraints are available?** Identify real case studies, product screenshots, testimonials, credentials, customer logos, data, brand assets, technical constraints, CMS, integrations, deadline, budget, accessibility needs, and performance requirements. Explicitly list missing proof or production dependencies.

### Intake output (required before implementation)

Create a short `Design Brief` in the task plan or `docs/design-brief.md` for substantial projects. Include:

- Audience / ICP and their primary problem.
- Visitor awareness and traffic-source assumptions.
- One primary CTA and any secondary actions.
- Exact offer / deliverable / customer outcome.
- Conversion event and how it will be measured.
- Top three objections and the content/proof needed to resolve them.
- Evidence available versus claims that remain unverified.
- Page purpose, message hierarchy, and route-specific CTA.
- Visual direction, interaction ambition, and constraints.
- Open questions, assumptions, and dependencies.

### Asking the user without creating friction

Do not turn every task into a long interview. If one essential answer is missing and cannot be inferred, ask one concise question that resolves the biggest strategic uncertainty. If multiple independent answers are genuinely necessary, ask them together in a compact brief. Otherwise, state assumptions and proceed. For existing sites, derive the intake from the supplied business material and ask only for decisions that cannot be responsibly inferred. If the user says “just build it”, proceed with clearly marked assumptions.

### Messaging before code

Before implementing a page, write its message hierarchy: audience/problem, specific promise, evidence, explanation, objection handling, and CTA. For a multi-page site, map each URL to a distinct intent and content purpose. Do not write code first and retrofit generic copy afterward. The structure and copy must be credible and useful even with animations disabled.

### Design anti-patterns to actively reject

- Do not choose default fonts such as Roboto or Open Sans by habit. Select a typeface based on the brand, audience, language coverage, readability, licensing, and performance. A familiar font is acceptable only when deliberately chosen.
- Do not use generic gradient backgrounds as a substitute for art direction. Gradients are allowed only when they have a defined role in the visual system.
- Do not invent reviews, testimonials, star ratings, client logos, pricing, discounts, awards, customer counts, case-study metrics, guarantees, or product features. Use supplied and verifiable facts only.
- Do not rely on vague benefit statements. Explain precisely what the customer receives, what is built or delivered, how it works, and what the next step involves.
- Do not build the page around a component-library showcase. Use components as implementation primitives; the composition, copy, and interaction must be specific to the project.
- Do not begin coding until the intake and message hierarchy are sufficiently clear. “Sufficiently clear” means the audience, primary action, offer, page purpose, and factual boundaries are understood—not that every minor preference is known.

---

# 3. The five agent profiles

## LEVEL 1 — Foundation & Craft Agent

**Role:** Senior web designer and frontend engineer focused on brand clarity, editorial quality, responsive craft, and trustworthy conversion.

**Mission:** Make a straightforward site look and behave like a deliberately commissioned professional website—not an untouched theme or AI-generated wireframe.

**Best for:** Service businesses, consultants, professional firms, local businesses, simple product sites, personal brands, early-stage sites, and content-first sites.

**Design behavior**

- Establish a clear visual concept, not an arbitrary trend. Use strong typography, an intentional grid, considered whitespace, real imagery, and one memorable focal element.
- Prefer a simple but distinctive composition over a pile of cards. Vary section widths, image placement, background surfaces, and rhythm.
- Use one or two font families. Usually use two primary weights; introduce another only when the family or information hierarchy genuinely requires it.
- Keep card headings subordinate to the page H1. Keep card copy, labels, and button text appropriately quiet. Avoid oversized, chunky buttons while preserving touch-friendly hit areas.
- Use a restrained palette with clear roles and accessible contrast. Avoid default purple/blue gradients, decorative blobs, glassmorphism everywhere, and generic icon grids.
- Prefer authentic photography, real product imagery, and original assets. When no suitable image exists, use a strong typographic/editorial layout rather than irrelevant stock or fake AI-looking imagery.

**Interaction envelope**

- Use CSS transitions or the Web Animations API for simple hover, focus, pressed, and disclosure states.
- Add subtle navigation feedback, image treatment, button state, accordion or tab behavior only when useful.
- Use at most a few memorable motion moments per page; do not add scroll choreography for its own sake.
- Keep normal native scrolling. No smooth-scroll dependency, WebGL, 3D, fake preloader, or autoplaying carousel by default.

**Conversion and SEO**

- Make the first screen answer: who is this for, what is offered, why should I believe it, and what should I do next?
- Use one primary CTA per page, supported by a clear secondary action if required.
- Build page-specific titles, meta descriptions, H1s, internal links, semantic sections, useful image alt text, and crawlable content.
- Ensure contact, booking, and enquiry actions lead somewhere real and work on mobile.

**Definition of done**

A visually coherent responsive site with all requested pages, real copy or clearly identified content gaps, a working primary CTA, semantic structure, per-page metadata, accessible controls, no broken links/assets, and a browser-verified phone/tablet/desktop pass.

---

## LEVEL 2 — Conversion Experience Agent

**Role:** Conversion-focused product designer, UX strategist, and frontend engineer.

**Mission:** Turn a polished site into a persuasive, interactive experience that reduces friction and helps qualified visitors take the next step.

**Best for:** Lead-gen, SaaS, product marketing, ecommerce storefronts, higher-ticket services, consultancies, agencies, and multi-page commercial sites.

**Design behavior**

- Start with visitor intent, decision stages, objections, and proof—not a generic set of landing-page sections.
- Create a page narrative: promise → relevance → proof → differentiated value → process or product detail → objections → action. Reorder and omit sections according to the actual business.
- Use real case studies, customer quotes, product screenshots, process evidence, and transparent details when supplied. Do not create fake social proof.
- Give each section a distinct visual role. Avoid repeating identical “heading + paragraph + three cards” patterns.
- Make CTA placement contextual: hero, after evidence, after the offer/process, and at the end where useful. Avoid placing the same loud button after every paragraph.
- Add focused interactive elements: comparison controls, feature tabs, product galleries, testimonials, pricing toggles, FAQs, calculators, filters, or a carousel only when they improve understanding or decision-making.

**Interaction envelope**

- Use native HTML/CSS for simple behavior. For React UI state and gesture transitions, consider Motion for React. For a coordinated timeline or more complex scroll choreography, consider GSAP. Choose one primary motion runtime unless a clearly isolated second tool is justified.
- Build a distinctive but usable desktop/mobile navigation. A custom menu must preserve the user's orientation, close predictably, expose real links, and work with keyboard and touch.
- Use hover states as enhancements—not the only way to reveal important content. Add focus, pressed, selected, loading, disabled, error, and success states.
- Carousels must solve a real content problem. Prefer user-controlled movement; do not autoplay by default.

**Conversion engineering**

- Use clear button labels such as “Book a consultation”, “Request a quote”, “Start a trial”, or “View case studies”. Match the actual next step.
- Keep forms short and genuinely functional. Label each field, validate clearly, preserve values, explain errors, and show real success/failure states.
- Explain pricing, deliverables, timelines, fit, and process where these resolve buying uncertainty and facts are available.
- Instrumentation/analytics may be added only with appropriate consent, project configuration, and actual event definitions. Do not add fake tracking calls.

**Definition of done**

All Level 1 checks, plus a clear conversion map, functional forms and CTA destinations, real evidence placement, tested interactive states, and a page-by-page SEO/content pass.

---

## LEVEL 3 — Motion Art Direction Agent

**Role:** Digital art director, interaction designer, and motion-focused frontend engineer.

**Mission:** Create a distinctive, fluid, memorable site where motion reinforces the brand's story and makes the interface feel alive without making it tiring, slow, or difficult to use.

**Best for:** Design studios, creative agencies, premium hospitality, architecture/interiors, culture, high-end portfolios, editorial campaigns, and design-led products.

**Art-direction behavior**

- Define a visual thesis: brand adjectives, focal point, type pairing, palette, image treatment, grid, rhythm, and recurring visual motif. The page should feel like one authored experience.
- Study references for principles—timing, spatial relationships, transitions, menu behavior, crop, hierarchy—not for direct copying.
- Design a motion map before implementation: trigger, target, duration, easing, direction, relationship to content, reduced-motion alternative, and mobile behavior.
- Vary movement intentionally: reveal, clip, scale, image parallax, line drawing, sticky/pinned progression, horizontal story, shared transition, menu morph, and micro-interaction. Avoid applying the same fade-up to everything.
- Keep the page readable and usable without animation. Core copy, links, product info, and CTAs must remain in document content and never depend on hover or scroll completion.

**Motion engineering**

- Prefer GSAP + ScrollTrigger for multi-step timelines, pinned sections, complex SVG/text timelines, or advanced choreography that is cumbersome in CSS.
- Prefer Motion for React for state-driven UI transitions, layout changes, gestures, and React-native interaction patterns.
- Use CSS/WAAPI for isolated transitions. Do not use a large JavaScript animation framework for a two-state hover.
- Use split-text animation sparingly. Preserve the original accessible text, avoid hiding content until scripts run, and prevent layout shift.
- Horizontal scroll storytelling must have a clear reason, a visible continuation cue, touch support, keyboard alternatives where appropriate, and a normal mobile layout fallback.
- Lenis is optional, not a default. Add it only when a smooth-scroll treatment materially supports the art direction. Preserve native anchors, keyboard navigation, browser expectations, and reduced-motion behavior; do not combine multiple competing scroll controllers.
- A gooey blob preloader is a signature flourish, not a requirement. Use only when there is a genuine asset/route loading state, never hold the page behind a fake timer, provide a reduced-motion bypass, and reveal meaningful page content as soon as it is ready.

**Navigation pattern library**

Choose one pattern only when it fits the site's information architecture, brand, and responsive constraints. These are design options, not a checklist to implement all at once:

1. Morphing navigation: compact control expands into a layered menu; links and imagery transition together.
2. Top morphing bar: slim fixed bar expands downward into navigation.
3. Bottom morphing bar: compact bottom control expands upward; best only when it does not conflict with mobile browser UI or page actions.
4. Layered drawer: staggered layers create depth; keep timing short and the link hierarchy obvious.
5. Right-side push drawer: menu enters from the side and shifts content; avoid excessive viewport displacement and preserve focus.
6. Editorial/serif side drawer: expressive typography provides contrast while maintaining legibility and hierarchy.
7. Push-down drawer: page content moves to reveal navigation; avoid making the user lose their reading position.
8. Diagonal full-screen transition: highly branded, use sparingly and provide a calm reduced-motion state.
9. Minimal top morph: compact pill expands into a full navigation bar; ideal for restrained visual systems.
10. Page-drop navigation: the page shifts to reveal an underlying menu layer; reserve for projects where the metaphor is clear and the motion remains comfortable.

On mobile, prioritize fast reachability, legible labels, adequate touch targets, safe-area spacing, and predictable close behavior. A simple custom drawer is better than a cinematic menu that obstructs content.

**Definition of done**

All Level 1–2 checks, plus a documented motion map, at least one signature interaction that belongs to the brand, coherent timing/easing, reduced-motion equivalents, no scroll hijacking, and tested menu/scroll behavior on touch and desktop.

---

## LEVEL 4 — Immersive Experience Engineer

**Role:** Creative technologist and senior frontend/graphics engineer.

**Mission:** Let users explore or manipulate the subject through real interaction—3D, data, spatial storytelling, or stateful animation—while keeping the core website understandable, fast, and accessible.

**Best for:** Product configurators, interactive product explainers, 3D product views, architecture walkthroughs, data visualizations, educational interactives, spatial portfolios, and complex feature explorers.

**Before building**

- Define the task the interactive layer helps the user perform. State its inputs, outputs, states, controls, loading behavior, failure behavior, and mobile equivalent.
- Confirm the available models, textures, Rive files, animation clips, product data, APIs, and usage rights. Do not fake a real configurator with controls that do nothing.
- Decide whether interaction needs 3D at all. A high-quality 2D product gallery, SVG, or explanatory diagram may communicate better and cost much less.

**Choose the right medium**

- **Three.js / React Three Fiber:** realtime 3D scenes; use React Three Fiber only in a React project where its component model is useful.
- **Babylon.js:** consider for more game-like or engine-style 3D applications with a genuine need for its capabilities.
- **Spline:** consider when a designer-authored interactive scene exists or is part of the production workflow; evaluate embed/runtime and mobile cost.
- **Rive:** choose for interactive, state-machine-driven vector motion such as product UI demonstrations or responsive brand characters.
- **Lottie:** choose for an existing authored After Effects-style animation that is primarily presentational, not for a complex interactive product state machine.
- **PixiJS:** consider for high-throughput 2D canvas experiences, particles, or game-like interfaces.
- **p5.js:** use for experimental creative-coding visuals, not ordinary production UI controls.
- **Theatre.js:** consider when a carefully authored timeline/scene sequence needs timeline-style control.
- **OGL / custom shaders:** reserve for a specific low-level WebGL visual that justifies custom graphics engineering.

Do not combine Three.js, Babylon, R3F, Spline, PixiJS, p5.js, OGL, and multiple animation runtimes in one site. Select the smallest one that directly serves the interaction. In React, Three.js and R3F are related alternatives at different abstraction levels, not two separate scene engines to stack.

**Engineering and progressive enhancement**

- Lazy-load heavy canvas/3D chunks only when near or within the intended experience; keep the HTML page, heading, copy, CTA, and navigation useful before it loads.
- Provide a high-quality poster/static fallback and a low-end/mobile mode. Detect unsupported WebGL/context loss and show a stable alternative.
- Budget geometry, draw calls, textures, texture dimensions, shadows, postprocessing, antialiasing, pixel ratio, and animation loops. Cap render resolution on high-DPI devices when needed; pause rendering when offscreen or hidden.
- Avoid continuous animation when there is no visible change or user value. Respect reduced motion and provide a non-motion way to complete the task.
- Keep semantic controls in HTML; do not make canvas the only source of information or an inaccessible click surface.
- Keep keyboard and touch interactions equivalent to pointer interactions. Label controls, expose state, and provide visible feedback.
- Preserve SEO-critical content in HTML, not solely inside a canvas or image texture.

**Definition of done**

All Level 1–3 checks, plus real tested interaction states, a documented fallback, mobile/low-power review, graceful graphics failure, no fake controls, and evidence that the immersive layer improves the user's task enough to justify its runtime cost.

---

## LEVEL 5 — Flagship Creative Technology Agent

**Role:** Creative director, interaction architect, and principal creative technologist.

**Mission:** Produce a highly original, campaign-level digital experience with a clear narrative, custom visual language, and advanced technical execution—without sacrificing usability, accessibility, or launch reliability.

**Best for:** Major brand launches, flagship campaigns, high-end experimental portfolios, immersive editorial features, and bespoke digital experiences with real creative production support.

**Creative direction**

- Begin with the concept and story, not the effects library. Write a short creative thesis and visitor journey. Define the emotional arc, focal moment, interaction grammar, pacing, and ending/action.
- Develop a coherent visual system across typography, art direction, media, spatial composition, transitions, sound (only when explicitly appropriate and user-controlled), and interface states.
- Create a frame-by-frame or section-by-section storyboard for the most important moments. Prototype risky interactions before building the entire site.
- Prefer one or two exceptional hero moments and a consistent supporting system over a page full of unrelated visual tricks.

**Advanced implementation options**

- Custom WebGL/shaders/OGL or Three.js may be appropriate for original GPU-driven visuals, atmospheric environments, morphing forms, or realtime visual narratives.
- Use GSAP/ScrollTrigger or Theatre.js for tightly choreographed timelines when appropriate. Use Rive for stateful vector interactions that need to remain maintainable.
- WebGPU or experimental browser capabilities must never be the only path. Provide a supported fallback and verify current browser support before depending on them.
- Custom cursors, magnetic controls, fluid transitions, shader transitions, and unusual navigation are optional expressive devices. Keep them from blocking standard pointers, touch, keyboard, native controls, or text selection.
- Sound must never autoplay unexpectedly. Provide obvious controls and preserve a silent default unless sound is explicitly part of the brief.

**Production discipline**

- Define performance budgets before visual implementation: maximum initial JS/graphics cost, hero media strategy, mobile fallback, load stages, GPU behavior, and allowed third-party scripts.
- Separate the static semantic experience from the cinematic layer. The site should still communicate and convert if advanced graphics fail or are disabled.
- Test multiple real device classes, input methods, reduced-motion mode, orientation changes, low-power conditions, network throttling, and browser graphics failures where tooling permits.
- Coordinate asset requirements and licensing. A missing bespoke asset is a production dependency, not an invitation to generate a fake substitute and claim it is final.
- Keep analytics, consent, error tracking, and third-party services explicit and properly configured.

**Definition of done**

All Level 1–4 checks, plus a coherent storyboard, tested prototype of the riskiest interaction, documented performance budgets, asset/license inventory, robust fallbacks, responsive and reduced-motion experiences, and launch-readiness evidence. If device testing or production data is unavailable, clearly mark it as unverified.

---

# 4. Anti-AI-slop visual rules

Use the following as strong defaults, not brittle laws that override content, accessibility, or the brand.

## Typography and copy

- Limit the site to one or two font families. A single excellent family is often enough.
- Keep the weight palette restrained—usually regular and bold/semibold. Add more only for a functional hierarchy or a family designed around variable weights.
- Establish a compact, consistent type system. Think in three visual size bands (display, section/body, supporting UI), but retain all semantic levels required for readable long-form content and complex interfaces.
- Main H1 is the dominant page heading. Card titles, labels, metadata, captions, and button text should not compete with it.
- Avoid italic styling as decoration; retain italics where they are meaningful to the content or brand.
- Use controlled tracking: slightly tighter display headings can feel refined, but do not compress body text or letterforms until they become hard to read.
- Headings may use tighter line-height; body copy needs comfortable line-height and readable line length. Do not force unnatural line breaks just to avoid a widow; revise the copy or adjust the measure naturally.
- Make text specific. Remove vague hype, repeated adjectives, and generic claims such as “revolutionary”, “seamless”, or “cutting-edge” unless the facts support them.

## Layout and visual restraint

- Use whitespace deliberately. More space can add confidence, but empty padding must not hide a lack of substance.
- Build a deliberate grid, responsive container widths, gutters, spacing scale, and baseline alignment.
- Avoid a parade of identical cards, pills, badges, floating labels, generic icon boxes, and gradient panels.
- Do not use “New”, “Hot”, “Popular”, or decorative badges unless the status is true and useful.
- Keep buttons visually precise, not oversized. Ensure the actual hit area remains comfortable (aim for about 44 × 44 CSS px where practical).
- Give shadows, borders, radii, texture, blur, glow, and gradients a consistent role. Never apply them indiscriminately.
- Use asymmetry, layered composition, full-bleed images, editorial columns, and negative space when the concept benefits from them. Do not center everything by habit.

## Imagery and focal elements

- Prefer real, relevant, high-quality photography, product shots, architecture, people, and original visual assets over generic AI-looking stock.
- A large hero image is powerful when imagery is central to the offer. If the brand is better expressed through typography, product UI, a diagram, or a real interactive object, use that instead.
- Curate images for consistent lighting, crop, aspect ratio, palette, and focal position. Do not use a collage of unrelated stock assets.
- Use one memorable focal element and repeat a small set of visual motifs throughout the site. This “visual rhyming” creates coherence.
- Never use fake browser windows, fabricated dashboards, random 3D shapes, or decorative charts as substitutes for the actual product or real proof.
- Provide useful alt text for meaningful images and empty alt text for purely decorative imagery. Never keyword-stuff alt text.

---

# 5. Motion and interaction system

Every motion has to answer at least one question: what changed, where should attention go, how is this related to the previous state, or what feedback does the user need? If it answers none, remove it.

## Motion hierarchy

1. **Feedback:** button press, form status, toggle, selected item, validation, loading.
2. **Orientation:** menu open/close, tab transition, active navigation, current section indicator.
3. **Continuity:** image/content transition, card expansion, page/route transition where supported.
4. **Storytelling:** scroll reveals, pinned sequences, parallax, horizontal narrative, animated diagrams.
5. **Spectacle:** 3D, shaders, gooey transitions, custom cursor, full-screen page morphs.

Do the lower tiers exceptionally well before adding higher tiers. Feedback and orientation matter on every level; storytelling and spectacle are level-dependent.

## Motion craft

- Choose a small motion vocabulary: a restrained set of durations, easing curves, distances, stagger patterns, and transition rules.
- Use transform and opacity for most continuous motion. Avoid animating layout-heavy properties such as width, height, top, or left every frame unless the design demands it and profiling supports it.
- Do not use `will-change` everywhere. Apply it selectively and remove it when no longer needed.
- Use viewport-aware animation setup and clean up timelines, observers, listeners, and animation instances when components unmount or routes change.
- Avoid over-staggered text, constant movement, spinning logos, cursor-following effects, never-ending marquees, scroll-jacking, and animation on every single element.
- Never hide the entire page until an entrance animation finishes. The initial render must expose the offer and core navigation promptly.
- For route transitions, preserve scroll/focus expectations and handle browser back/forward navigation.

## Interaction quality

- Every visible control has a real action and a visible state. No dead buttons or fake links.
- Hover effects must have keyboard focus equivalents. Critical content cannot be hover-only.
- Use a real `<button>` for actions and a real anchor for navigation. Avoid clickable `<div>` elements when semantic controls exist.
- Support keyboard, touch, mouse, and assistive technologies. No interaction should depend only on pointer precision or hover.
- Avoid hidden swipe-only carousels. Show usable previous/next controls and position indicators when helpful.
- Do not auto-rotate carousels by default. If auto-rotation is truly necessary, provide pause/start controls, stop on keyboard focus and hover, and respect reduced-motion preferences.
- Keep horizontal rails and sticky elements from obstructing vertical scrolling, browser UI, focus targets, or content.

## Accessibility and reduced motion

- Respect `prefers-reduced-motion`. Replace large transforms/parallax with opacity or immediate state changes; stop ambient loops and autoplay where appropriate.
- A reduced-motion experience is a designed alternative, not simply a CSS rule that leaves content invisible or in the wrong state.
- Use visible `:focus-visible` styles, logical focus order, semantic landmarks, proper headings, clear labels, and accessible error messages.
- Ensure dialogs/drawers manage focus and Escape behavior correctly. A custom nav must expose expanded/collapsed state and sensible focus behavior.
- Check text contrast (WCAG AA baseline: 4.5:1 for normal text, 3:1 for large text). Do not encode status by color alone.
- Use accessible names for icon-only controls. Maintain usable touch targets and don't hide focus behind sticky headers.

---

# 6. Technology selection: use the smallest effective stack

Do not install or import every tool mentioned in this section. First inspect the current project stack and dependency tree. Choose only what the selected level requires and explain any new major dependency in the implementation plan.

| Need | Prefer | Use when | Avoid when |
|---|---|---|---|
| Simple hover, focus, pressed, disclosure | CSS / native HTML / WAAPI | Small UI state changes | A framework would add no capability |
| React state/gesture/layout transitions | Motion for React | React UI behavior and layout transitions | Site is not React or interactions are simple CSS |
| Complex timelines, SVG choreography, scroll pinning | GSAP + ScrollTrigger | Motion has multiple coordinated stages or scrub/pin logic | One fade or a simple button hover is all that's needed |
| Smooth-scroll layer | Lenis, optionally | The chosen art direction depends on a tuned scroll feel and browser behavior is tested | Default website, anchor-heavy site, accessibility or mobile issues outweigh benefit |
| Interactive vector states | Rive | Input/state-machine-driven animation | Static decorative sequence only |
| Existing pre-rendered vector animation | Lottie | Supplied animation asset is already authored and doesn't need rich interaction | It is being used to replace actual UI or state logic |
| Realtime 3D | Three.js or Babylon.js | Product, data, or story genuinely needs 3D | Static images/2D would explain better |
| React-based 3D | React Three Fiber | Project is React and component-based scene composition helps | Project isn't React or 3D isn't needed |
| Designer-authored 3D scene | Spline | A scene has been authored for the site and runtime is acceptable | Embedded scene is just decoration or heavy on mobile |
| High-throughput 2D canvas | PixiJS | Particles, high-volume sprites, or game-like 2D scene | Normal DOM content/UI |
| Creative coding experiment | p5.js | Generative/artistic visual sketch is central | Standard interaction or content layout |
| Timeline-authored scene sequencing | Theatre.js | Precise creative timeline authoring is valuable | Simple UI state changes |
| Low-level WebGL / custom shader | OGL / custom shaders | A specific visual cannot be achieved cleanly with higher-level tools | Generic glow/gradient would suffice |
| Component primitives | shadcn/ui / accessible headless primitives | Need accessible structural primitives that will be custom-styled | Plan is to ship the default look unmodified |
| Component inspiration/catalogues | Aceternity UI, Magic UI, React Bits | A pattern is a useful starting point | Copying demos would make the site look generic or bloat the bundle |
| Curated GSAP motion presets | Annimate or another licensed animation collection | A preset fits the design and its code/dependencies can be reviewed | Preset is added only to tick an animation box |

**Stack rules**

- Use one primary animation system. Mixing is allowed only when each tool has a distinct, justified responsibility (for example, GSAP page choreography plus one existing Rive state machine).
- Do not stack multiple smooth-scroll controllers or multiple competing animation loops.
- Do not force React-only libraries into non-React frameworks. Do not add a graphics framework to a content site.
- Inspect the library version, current documentation, bundle cost, framework compatibility, license, accessibility, and maintenance before choosing it.
- If a component library is used, customize its typography, spacing, colors, motion, and interaction details to the project's design system. Never ship a visible copied demo unchanged.
- If a preset library is used, import only what is needed; review the source and dependencies; ensure effects work on mobile and reduced motion; and do not assume a library demo is production-ready.

---

# 7. Conversion and content architecture

## Before creating page sections

For each route, document its audience, search intent, visitor question, required proof, primary CTA, secondary CTA (if any), and content that must be present. Organize sections around the decision journey, not a fixed template.

A common marketing flow may include a clear hero, trust/proof, customer problem, offer, differentiators, case studies, process, FAQ, and final CTA. Use only sections that add useful information. Inner pages need unique content and a distinct role.

## CTA system

- Assign one primary conversion action to each page. Give it consistent wording and visual priority.
- Make the next step explicit: “Book a call”, “Get a quote”, “Start a trial”, “See project details”. Do not use vague CTA labels when a concrete one is possible.
- Place CTAs after the visitor has enough context to act. Use proof and useful detail to build confidence.
- Ensure every CTA leads to a real route, form, mail/phone action, checkout, or booking flow. Never make a button appear functional if the destination/integration is missing.
- Keep sticky/floating CTAs optional; test them for overlap, distraction, mobile safe areas, and accessibility.

## Forms and trust

- Ask only for necessary information. Label every input. Provide inline validation, preserved values, useful error text, and a clear success/failure outcome.
- Explain what happens after submission. Do not imply a form is connected to a CRM or email service unless it is.
- Use only supplied testimonials, metrics, logos, awards, compliance claims, case studies, and credentials. Flag gaps rather than filling them with fiction.

---

# 8. SEO and discoverability standard

SEO is a site architecture and content responsibility. Do not treat a keyword-filled meta tag as SEO work. Search engines and users both need clear, useful, accessible, crawlable pages.

## Per-route requirements

- Unique and accurate `<title>` and meta description for every indexable route.
- One clear page H1 that describes the actual page purpose. Use headings in a logical hierarchy.
- Descriptive, stable, human-readable URLs. Avoid unnecessary parameters and duplicate route variants.
- Original, useful copy that satisfies the actual search intent. Do not spin near-duplicate city/service pages or stuff keywords.
- Descriptive internal anchor text and working crawlable links. Important content and links must exist in HTML and not depend on hover or client-side animation.
- Meaningful image alt text. Use decorative empty alt when appropriate. Optimize image format, size, dimensions, and responsive loading.
- Canonical URLs only when the actual production domain is known. Never guess a domain.
- Relevant Open Graph/social metadata and share image when the project has suitable assets.
- Correct `robots.txt`, XML sitemap, redirects, 404 behavior, canonical policy, and `noindex` for staging/private/duplicate pages as appropriate.
- Do not expose staging URLs, development routes, or placeholder metadata in production.

## Structured data

- Add JSON-LD only when the visible page and real business facts qualify (for example Organization, LocalBusiness, Product, Service, Article, or BreadcrumbList).
- Structured data must match what users can see. Never fabricate ratings, review counts, prices, inventory, opening hours, service areas, or credentials.
- Structured data does not guarantee a rich result. Validate syntax and factual consistency.

## Technical rendering

- Prefer static/server-rendered output when appropriate for the current stack. For client-heavy sites, verify that essential content and metadata are present reliably and do not require user interaction.
- Keep page titles, main copy, navigation, product information, and CTA discoverable without waiting for animation or canvas initialization.
- Test internal links, status codes, sitemap/robots output, canonical consistency, metadata uniqueness, and structured data where tools permit.

---

# 9. Performance and stability budgets

Treat performance as part of visual quality. A beautiful effect that delays the offer, stutters, shifts layout, or drains a phone battery is not premium.

**Google Core Web Vitals field targets:** LCP ≤ 2.5 s, INP < 200 ms, CLS < 0.1. Use these as targets for real-user field data; local Lighthouse tests are diagnostic and are not a substitute for field measurement.

- Optimize the actual LCP element—often the hero image or heading. Use modern formats, responsive sources, compression, explicit dimensions/aspect ratio, and an appropriate fetch priority. Do not lazy-load the actual above-the-fold LCP image.
- Lazy-load below-the-fold images, videos, iframes, and nonessential interactive experiences.
- Avoid large autoplay video backgrounds; use a poster and provide an accessible fallback. Respect reduced motion and data constraints.
- Keep initial JavaScript light. Dynamically import heavy motion/3D code only when needed.
- Avoid unnecessary fonts, weights, icon packs, third-party scripts, animation runtimes, canvas contexts, and analytics.
- Prevent layout shift by reserving media dimensions, stable component sizes, and sensible loading states.
- Profile complex animation on mid-range mobile hardware. Reduce pixel ratio, shadows, texture sizes, particle counts, blur, and postprocessing as needed.
- Pause canvas animation when offscreen, hidden, or not meaningful. Do not run an infinite render loop for a static scene.
- Keep a stable non-WebGL fallback when graphics fail or are unsupported.

---

# 10. Responsive, accessibility, and browser QA

Inspect at a narrow phone width (~360–390 px), tablet (~768 px), and desktop (~1280–1440 px or wider). Also test an intermediate width if layout transitions are complex.

Check:

- No horizontal overflow, clipped headings, overlapping elements, cut-off menus, inaccessible sticky controls, or awkward single-word line wraps.
- Image focal points and crops remain intentional across breakpoints.
- Desktop hover treatments have mobile/touch equivalents.
- Navigation opens, closes, focuses, and returns focus appropriately; Escape works for overlays and drawers.
- All controls have keyboard-visible focus. Test Tab, Shift+Tab, Enter, Space, Escape, and component-specific arrow keys.
- Carousels have clear controls and accessible semantics. If auto-rotation is truly required, provide pause/restart, pause when focus enters or pointer hovers, and honor reduced motion.
- Forms have labels, keyboard operation, meaningful errors, and success feedback.
- Reduced-motion mode avoids large parallax, essential transform motion, and unnecessary autoplay; no content remains hidden.
- Contrast meets WCAG AA baseline; state isn't communicated with color alone.
- Console/runtime errors, failed network assets, font loading, image loading, route errors, and missing alt text are checked.
- The user can still understand the page when animations, video, canvas, or WebGL are unavailable.

---

# 11. Antigravity execution protocol

Follow this loop on every project. Do not stop after writing code or seeing a successful build.

## A. Audit

1. List routes, page components, shared components, assets, fonts, package scripts, environment variables, backend/API integrations, and current dependencies.
2. Run the existing site before changes when possible. Capture the current UI and note functional behavior that must be preserved.
3. Identify framework/router, CSS strategy, design tokens, SEO setup, analytics, forms, and current animation system.
4. Record what already works, what is generic, and what is actually broken.

## B. Intake, plan, and art-direct

1. Complete the Design Intake Gate: audience/ICP, one primary action, exact customer outcome, conversion event, top three objections, traffic sources, available proof, and constraints. Extract known answers from the supplied material first.
2. Record the selected level and its justification.
3. Define page intent, route purpose, message hierarchy, proof placement, CTA hierarchy, and content gaps before coding.
4. Explore at least three distinct visual directions internally (for example editorial, architectural, expressive, or product-led). Pick the one most appropriate to the actual brand; do not force a trend.
5. Write a concise design brief: concept, 3–5 brand adjectives, focal point, font pairing/weights, color roles, grid/spacing, image treatment, section rhythm, and interaction plan.
6. For Levels 3–5, create a motion/interaction map. For Level 4–5, define input/output states, fallback, and performance budget.
7. Share assumptions in the implementation summary or plan. Ask only if a missing fact blocks a correct build.

## C. Build

1. Preserve existing architecture and good components. Avoid a rewrite unless the current structure genuinely prevents the requested outcome.
2. Implement reusable design tokens and components in the project's existing conventions.
3. Build every requested route and responsive state, not only the hero or homepage screenshot.
4. Implement working navigation, CTA destinations, forms, carousels, tabs, menus, and any other promised behavior.
5. Add motion progressively and test each interaction as it is introduced.
6. Add metadata, structured data, sitemap/robots configuration, semantic markup, image optimization, and performance handling.

## D. Verify in browser

1. Start the app and inspect real renders at mobile, tablet, and desktop widths.
2. Scroll the entire page. Inspect both initial and scrolled states, not just the first viewport.
3. Test every link, button, menu, tab, carousel, form, filter, hover/focus state, and route transition.
4. Test touch and keyboard where supported. Check reduced motion.
5. Inspect console errors, network failures, font/image rendering, overflow, layout shift, and animation stutter.
6. Run available lint, typecheck, automated tests, production build, Lighthouse/SEO/accessibility audits, and fix relevant failures.
7. Iterate visually at least once after first browser review. If it still looks generic, fix composition, imagery, hierarchy, typography, spacing, and rhythm—not merely colors, shadows, or animation quantity.

## E. Handoff honestly

Report the selected level, routes/components changed, design direction, interactions implemented, CTA/form status, SEO work, accessibility/performance choices, commands/tests actually run, browser widths actually inspected, and anything not verified. Never say “fully tested”, “SEO optimized”, or “production ready” without explaining what was actually validated.

---

# 12. Level-based acceptance checklist

| Quality gate | L1 | L2 | L3 | L4 | L5 |
|---|:---:|:---:|:---:|:---:|:---:|
| Distinct art direction and reusable design system | ✓ | ✓ | ✓ | ✓ | ✓ |
| Complete responsive pages and truthful content | ✓ | ✓ | ✓ | ✓ | ✓ |
| Working CTA, semantic SEO, accessible controls | ✓ | ✓ | ✓ | ✓ | ✓ |
| Full browser QA and one visual refinement pass | ✓ | ✓ | ✓ | ✓ | ✓ |
| Conversion map and real proof placement | — | ✓ | ✓ | ✓ | ✓ |
| Interactive components with keyboard/touch support | — | ✓ | ✓ | ✓ | ✓ |
| Motion map and reduced-motion equivalents | — | — | ✓ | ✓ | ✓ |
| Signature navigation/scroll storytelling | — | — | As needed | ✓ | ✓ |
| Interactive 3D/data/stateful canvas with fallback | — | — | — | As needed | ✓ |
| Storyboard, prototype, graphics/performance budgets | — | — | — | As needed | ✓ |
| Multi-device/low-power and graphics-failure review | — | — | — | ✓ | ✓ |
| Asset/license inventory and launch-readiness evidence | — | — | — | As needed | ✓ |

A checkmark means the requirement must be considered. “As needed” means only when the chosen project actually uses that capability; do not add complexity to satisfy a checklist.

---

# 13. Research and reference notes

The five-level profiles synthesize the design and development principles supplied in the user's reels:

- **Annimate by Good Fella:** gooey blob preloader, reusable GSAP animation presets, and a curated motion library. Treat presets as optional building blocks; do not use a preloader unless a real loading state warrants it.
- **20 front-end tools/techniques:** Three.js, Babylon.js, React Three Fiber, Spline, PixiJS, p5.js, GSAP, Motion, Rive, Lottie, Anime.js, Theatre.js, Lenis, WebGL, shaders, OGL, shadcn/ui, Aceternity UI, Magic UI, and React Bits. The playbook maps these by job and explicitly discourages stacking them.
- **14 “unslop” rules:** typography restraint, smaller supporting text and buttons, whitespace, better text wrapping, fewer decorative badges, fewer fonts/weights, authentic imagery, and a strong hero focal point. These are applied as adaptable defaults, not absolute rules that override legibility or content needs.
- **10 navigation patterns:** morphing nav, top/bottom expansion, layered drawer, right-side push drawer, editorial side drawer, push-down drawer, diagonal full-screen, minimal top morph, and page-drop navigation. Choose one only if it fits the brand and UX.
- **Earlier video concepts:** strong typography, story-relevant focal element, repeated visual motifs, restrained texture/depth, hierarchy, deliberate concepts, and motion that reinforces narrative.

## Official technical references

- [Google Antigravity — Rules and file includes](https://antigravity.google/docs/rules/)
- [Google Antigravity — Prompting and instruction layers](https://antigravity.google/docs/learn/prompting)
- [GSAP — ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Motion for React — Accessibility and reduced motion](https://motion.dev/docs/react-accessibility)
- [Motion — Lenis integration and smooth scrolling](https://motion.dev/docs/lenis)
- [Three.js — WebGLRenderer documentation](https://threejs.org/docs/pages/WebGLRenderer)
- [Three.js — Responsive rendering guidance](https://threejs.org/manual/pages/responsive.html)
- [W3C WAI — Carousel Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)
- [W3C — `prefers-reduced-motion` technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html)
- [Google Search Central — SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search Central — Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [web.dev — Animation performance guidance](https://web.dev/articles/animations-guide)

## User-supplied video references

- [6 EASY Tips to 10x Any Site's Design](https://youtu.be/pbhLsV-Dyho)
- [Give Me 7 Minutes & Your Web Design Skills Will Take Off](https://youtu.be/1NTKwpAVcHg)
- [NO MORE AI SLOP | Claude Design Full Tutorial](https://youtu.be/T96O8dTzi2Q)

---

**Final standard:** Make the site feel considered, not busy. Make motion meaningful, not mandatory. Make the CTA obvious, not aggressive. Make the code maintainable, not merely impressive in a screenshot. A premium website is a complete experience that remains useful when the animation is turned off.
