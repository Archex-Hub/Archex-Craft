export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
] as const;

export const CONTACT_EMAIL = "hello@archexweb.in";

export interface HomeServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
}

export const HOME_SERVICES: HomeServiceItem[] = [
  {
    id: "websites-web-apps",
    title: "Websites & Web Apps",
    description: "Websites that represent your business and online tools built to make work easier.",
    href: "/services#website-development",
  },
  {
    id: "custom-software",
    title: "Custom Software",
    description: "Software made for the way your business works.",
    href: "/services#custom-software",
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    description: "Automate tasks and make everyday work easier.",
    href: "/services#ai-automation",
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    description: "Useful mobile apps for your customers and teams.",
    href: "/services#mobile-apps",
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    description: "Online stores built to sell and grow.",
    href: "/services#ecommerce",
  },
];

export interface FullServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
}

export const FULL_SERVICES: FullServiceItem[] = [
  {
    id: "website-development",
    number: "01",
    title: "Website Development",
    summary: "Websites that represent your business and bring in customers.",
    details:
      "Fast, clear, mobile-ready websites structured so visitors understand what you offer and how to reach you.",
    deliverables: [
      "Clear page structure and responsive design",
      "Search-ready HTML, metadata, and fast loading",
      "Simple contact and enquiry flows",
    ],
  },
  {
    id: "web-applications",
    number: "02",
    title: "Web Applications",
    summary: "Online tools built to make work easier.",
    details:
      "Browser-based portals, dashboards, and internal tools designed around your daily workflows and team roles.",
    deliverables: [
      "User accounts, roles, and clean interfaces",
      "Reliable databases and API integrations",
      "Built for desktop and mobile browsers",
    ],
  },
  {
    id: "custom-software",
    number: "03",
    title: "Custom Software",
    summary: "Software made for the way your business works.",
    details:
      "When off-the-shelf tools force awkward workarounds, we build focused software tailored to your exact operations.",
    deliverables: [
      "Scoped around your actual workflow",
      "Clean, maintainable codebase you fully own",
      "Documentation and smooth team handover",
    ],
  },
  {
    id: "ai-automation",
    number: "04",
    title: "AI & Automation",
    summary: "Automate tasks and make everyday work easier.",
    details:
      "Practical automation for repetitive admin, data entry, document handling, and customer workflows.",
    deliverables: [
      "Workflow automation between your existing tools",
      "Practical AI assistants grounded in your data",
      "Clear human review and fallback controls",
    ],
  },
  {
    id: "mobile-apps",
    number: "05",
    title: "Mobile Apps",
    summary: "Useful mobile apps for your customers and teams.",
    details:
      "Dependable iOS and Android apps built for everyday clarity, speed, and offline-friendly reliability.",
    deliverables: [
      "iOS and Android builds from a unified codebase",
      "Push notifications, auth, and backend sync",
      "App Store and Play Store launch support",
    ],
  },
  {
    id: "ecommerce",
    number: "06",
    title: "E-commerce",
    summary: "Online stores built to sell and grow.",
    details:
      "Easy-to-use storefronts with clear product pages, smooth checkout, and straightforward inventory management.",
    deliverables: [
      "Fast product browsing and mobile checkout",
      "Payment gateway and shipping integrations",
      "Simple order and catalog management",
    ],
  },
];

export const WHY_US_POINTS = [
  "Built around your needs.",
  "Direct communication with developers.",
  "Clear pricing and timelines.",
  "You own what we build.",
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discuss",
    note: "Share your idea, problem, and goals.",
  },
  {
    step: "02",
    title: "Plan",
    note: "Clear scope, timeline, and pricing.",
  },
  {
    step: "03",
    title: "Build",
    note: "Steady progress with direct updates.",
  },
  {
    step: "04",
    title: "Launch",
    note: "Tested, deployed, and handed over.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "We build business websites, web applications, custom internal software, AI & workflow automation, mobile apps, and e-commerce stores.",
  },
  {
    question: "How do pricing and timelines work?",
    answer:
      "After an initial conversation, we map out a clear scope with fixed milestones, transparent pricing, and a realistic delivery timeline before any build starts.",
  },
  {
    question: "Who do I communicate with during the project?",
    answer:
      "You speak directly with the developers building your software—no account-manager layers or telephone games.",
  },
  {
    question: "Do we own the code and design once it's finished?",
    answer:
      "Yes. You own 100% of the source code, repositories, and assets we build for your project.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. We help with launch, handover, and ongoing improvements or maintenance whenever your business needs them.",
  },
] as const;

export const ENQUIRY_NEEDS = [
  "Website Development",
  "Web Application",
  "Custom Software",
  "AI & Automation",
  "Mobile App",
  "E-commerce",
  "Not sure yet",
] as const;
