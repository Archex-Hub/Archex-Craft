export type ConceptStatus =
  | "Concept"
  | "Concept"
  | "Design Concept"
  | "Prototype"
  | "Independent Build";

export type ConceptCategory =
  | "Websites"
  | "Web Apps"
  | "Software"
  | "AI & Automation"
  | "Mobile Apps"
  | "E-commerce";

export interface ConceptProject {
  slug: string;
  number: string;
  name: string;
  category: ConceptCategory;
  categoryDetail: string;
  status: ConceptStatus;
  statusNote: string;
  featuredOnHome: boolean;
  liveUrl: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  technologies: string[];
  enquiryNeed: string;
  introduction: string;
  theIdea: string;
  theApproach: string[];
  features: string[];
  technicalImplementation: string[];
  learnings: string[];
}

export const WORK_FILTERS: ("All Projects" | ConceptCategory)[] = [
  "All Projects",
  "Websites",
  "Web Apps",
  "Software",
  "AI & Automation",
  "Mobile Apps",
  "E-commerce",
];

export const CONCEPTS: ConceptProject[] = [
  {
    slug: "aera-interior-architecture",
    number: "01",
    name: "AÉRA — Studio of Interior Architecture",
    category: "Websites",
    categoryDetail: "Websites · Editorial Portfolio",
    status: "Concept",
    statusNote:
      "A Concept concept built independently to explore calm editorial pacing and architectural typography.",
    featuredOnHome: true,
    liveUrl: "https://aero-demo-rho.vercel.app/",
    image: "/concepts/aera.png",
    imageAlt:
      "AÉRA Studio of Interior Architecture concept website showing editorial typography and warm stone palette",
    shortDescription:
      "An editorial portfolio concept for residential, boutique hospitality, and commercial interior environments.",
    technologies: ["Next.js", "TypeScript", "Editorial CSS", "Responsive UI"],
    enquiryNeed: "Website Development",
    introduction:
      "AÉRA is a Concept architectural portfolio concept exploring how spatial design studios can present residential, hospitality, and commercial environments with restraint and clarity.",
    theIdea:
      "Many architecture and interior websites rely on heavy motion or cluttered grids that compete with the photography. The goal here was to create a quiet, paper-toned editorial canvas where typography, proportion, and whitespace carry the visual weight.",
    theApproach: [
      "Paired high-contrast serif display headings with clean geometric body copy for clear visual hierarchy.",
      "Built a warm stone, paper, and olive palette designed to complement architectural photography without visual noise.",
      "Structured page sections around spatial storytelling: practice ethos, selected environments, and direct studio enquiries.",
    ],
    features: [
      "Editorial hero composition with restrained typographic rhythm",
      "Curated showcase structure for residential, hospitality, and commercial spaces",
      "Responsive layout adapting cleanly from widescreen monitors to mobile viewports",
      "Fast static delivery with accessible semantic landmarks",
    ],
    technicalImplementation: [
      "Built with Next.js App Router and TypeScript for type-safe component composition",
      "Custom CSS design tokens for paper, ink, stone, and olive surface scales",
      "Fluid viewport clamping for predictable typography across screen sizes",
    ],
    learnings: [
      "Generous negative space and disciplined type scale do more for luxury and architectural brands than decorative animations.",
      "Fluid CSS clamp tokens reduce breakpoint overrides while keeping line lengths comfortable.",
    ],
  },
  {
    slug: "baked-and-crust",
    number: "02",
    name: "Baked & Crust — Artisan Bakery",
    category: "E-commerce",
    categoryDetail: "E-commerce · Storefront",
    status: "Concept",
    statusNote:
      "An experimental product and storefront concept exploring local bakery discovery, custom cake ordering, and gifting.",
    featuredOnHome: true,
    liveUrl: "https://baked-n-crust.vercel.app/",
    image: "/concepts/baked-and-crust.png",
    imageAlt:
      "Baked & Crust artisan bakery storefront concept featuring custom cakes and dessert collections",
    shortDescription:
      "An artisan bakery storefront concept for celebration cakes, handcrafted bakes, dessert boxes, and custom orders.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Storefront UI"],
    enquiryNeed: "E-commerce",
    introduction:
      "Baked & Crust is a storefront concept for an artisan bakery and patisserie in Kolkata, focused on making celebration cakes, handcrafted bakes, and dessert gifting effortless to browse and order.",
    theIdea:
      "Local bakeries often lose custom cake enquiries in scattered social DMs. This concept explores a warm, inviting storefront where visitors can browse signature collections and start a custom cake request in seconds.",
    theApproach: [
      "Organized the catalogue around real customer intent: Cakes, Custom Cakes, Desserts, and Gifting.",
      "Used tactile typography, warm bakery tones, and clear visual hierarchy to keep browsing personal rather than sterile.",
      "Placed direct order and custom-cake calls to action prominently without overwhelming the visitor.",
    ],
    features: [
      "Category-led storefront navigation (Cakes, Custom Cakes, Desserts, Gifting)",
      "Dedicated custom-cake enquiry path alongside signature collection browsing",
      "Mobile-first responsive cards and readable typography",
      "Clear story and local identity integration",
    ],
    technicalImplementation: [
      "Developed with Next.js, React, and TypeScript",
      "Styled with Tailwind CSS utility tokens for rapid visual iteration",
      "Structured modular product and collection sections for easy future backend or checkout integration",
    ],
    learnings: [
      "Separating ready-to-order collections from custom-order flows makes bakery storefronts much easier to navigate.",
      "Warm, approachable microcopy improves clarity on custom celebration orders.",
    ],
  },
  {
    slug: "invitation-extractor",
    number: "03",
    name: "Invitation Extractor",
    category: "AI & Automation",
    categoryDetail: "AI & Automation · Document Operations",
    status: "Prototype",
    statusNote:
      "A partially working application prototype exploring batch document intake, structured extraction visibility, and role-based access.",
    featuredOnHome: true,
    liveUrl: "https://invitation-extractor.vercel.app/",
    image: "/concepts/invitation-extractor.png",
    imageAlt:
      "Invitation Extractor document operations workspace showing batch upload rules and role-based access",
    shortDescription:
      "A document-operations workspace concept for batch invitation uploads, extraction monitoring, and export-ready records.",
    technologies: [
      "HTML/CSS",
      "JavaScript",
      "Batch Processing UI",
      "Role-Based Views",
    ],
    enquiryNeed: "AI & Automation",
    introduction:
      "Invitation Extractor is a prototype workspace designed to turn batches of invitation images into structured, export-ready records with clear traceability and role separation.",
    theIdea:
      "Event teams and operations staff frequently receive hundreds of invitation images or PDFs that have to be manually logged into spreadsheets. This concept explores a controlled intake workspace with batch visibility and strict role boundaries.",
    theApproach: [
      "Designed a clean, high-clarity operations interface focused on batch status, file rules, and processing policy.",
      "Separated administrator oversight from individual uploader views so every user sees only their permitted batches.",
      "Included interactive role-switching and workspace flows to validate the end-to-end operator experience.",
    ],
    features: [
      "Bulk ZIP intake workflow with defined file validation rules",
      "Background processing queue and per-batch visibility tracking",
      "Role-based access views separating administrators and uploaders",
      "Structured record preview and export-ready data layout",
    ],
    technicalImplementation: [
      "Built as a lightweight interactive frontend prototype with clean CSS custom properties and modular JavaScript",
      "Simulated batch state transitions and role-scoped data views",
      "Structured to connect cleanly to an OCR/LLM extraction pipeline and object storage backend",
    ],
    learnings: [
      "Operational tools benefit from explicit policy cues and traceable batch IDs right in the workspace.",
      "Separating admin oversight from uploader views simplifies the UI for day-to-day operators.",
    ],
  },
  {
    slug: "morrow-cafe",
    number: "04",
    name: "Morrow Café — Coffee & Kitchen",
    category: "Websites",
    categoryDetail: "Websites · Hospitality",
    status: "Concept",
    statusNote:
      "A Concept hospitality concept exploring calm pacing, seasonal menu presentation, and local café storytelling.",
    featuredOnHome: false,
    liveUrl: "https://morrow-cafe-iota.vercel.app/",
    image: "/concepts/morrow-cafe.png",
    imageAlt:
      "Morrow Café website concept featuring slow-morning editorial copy and menu exploration",
    shortDescription:
      "A neighbourhood café and seasonal kitchen website concept designed around calm pacing, menu discovery, and table visits.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Editorial Layout"],
    enquiryNeed: "Website Development",
    introduction:
      "Morrow Café is a Concept hospitality website concept for a neighbourhood coffee bar and seasonal kitchen, built to convey atmosphere while keeping hours, menu, and location effortless to find.",
    theIdea:
      "Hospitality websites often bury the two things visitors actually open the site for—the menu and opening hours. This concept balances editorial warmth with immediate access to the menu, space, and table booking.",
    theApproach: [
      "Placed daily hours, menu navigation, and location cues right in the opening fold.",
      "Used numbered editorial sections (01 Story, 02 Menu, 03 The Space, 04 Find Us) for effortless scanning.",
      "Kept the visual rhythm calm and unhurried to match the brand's slow-morning positioning.",
    ],
    features: [
      "Immediate opening hours and table-booking entry points",
      "Numbered section index for Story, Menu, Space, and Location",
      "Responsive layout tailored for on-the-go mobile visitors",
      "Clean, readable menu presentation without PDF downloads",
    ],
    technicalImplementation: [
      "Built with Next.js App Router, React, and TypeScript",
      "Styled with Tailwind CSS for consistent spacing and responsive breakpoints",
      "Optimized for fast mobile loading on cellular connections",
    ],
    learnings: [
      "Putting hours, menu, and location upfront solves 90% of real-world café visitor needs.",
      "Numbered editorial anchors help visitors orient themselves quickly on single-page hospitality sites.",
    ],
  },
];

export function getConceptBySlug(slug: string): ConceptProject | undefined {
  return CONCEPTS.find((c) => c.slug === slug);
}
