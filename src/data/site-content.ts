export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
] as const;

export const CONTACT_EMAIL = "hello@archexweb.in";
export const WHATSAPP_NUMBER = "+91 79084 20848";
export const WHATSAPP_URL =
  "https://wa.me/917908420848?text=Hi%20Kaif%2C%20I%27d%20like%20to%20discuss%20a%20project%20with%20Archex%20Craft.";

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
      "Custom deliverables are handed over after full payment, subject to third-party licences and the ownership terms in your project agreement.",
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
