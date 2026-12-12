import { PRICING_CONFIG } from "@/data/pricing";

export const PROJECT_TYPES = [
  "landing-page",
  "business-website",
  "ecommerce",
  "website-redesign",
  "web-application",
  "custom-software",
  "ai-automation",
  "mobile-application",
  "not-sure",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];
export type ProductRange = "1-20" | "21-50" | "51-100" | "over-100";

export interface QuoteAnswers {
  projectType: ProjectType | "";
  landingSections: "up-to-6" | "more-than-6" | "";
  additionalPages: number;
  businessPageRange: "2-4" | "up-to-5" | "6-8" | "over-8" | "";
  businessNeeds: string[];
  productRange: ProductRange | "";
  productsExact: number;
  storeNeeds: string[];
  selectedAddons: string[];
  contentReady: "yes" | "partly" | "no" | "";
  timeline: string;
  budget: string;
  businessStage: string;
  existingWebsite: string;
  description: string;
  name: string;
  businessName: string;
  email: string;
  phone: string;
  contactMethod: "email" | "whatsapp" | "phone" | "";
  consent: boolean;
  honeypot: string;
}

export interface QuoteLineItem {
  id: string;
  label: string;
  amount: number;
}

export interface QuoteResult {
  status: "estimate" | "manual-review";
  projectName: string;
  packageName: string | null;
  total: number | null;
  lineItems: QuoteLineItem[];
  manualReason: string | null;
}

export const EMPTY_QUOTE_ANSWERS: QuoteAnswers = {
  projectType: "",
  landingSections: "",
  additionalPages: 0,
  businessPageRange: "",
  businessNeeds: [],
  productRange: "",
  productsExact: 30,
  storeNeeds: [],
  selectedAddons: [],
  contentReady: "",
  timeline: "",
  budget: "",
  businessStage: "",
  existingWebsite: "",
  description: "",
  name: "",
  businessName: "",
  email: "",
  phone: "+91 ",
  contactMethod: "",
  consent: false,
  honeypot: "",
};

const PROJECT_LABELS: Record<ProjectType, string> = {
  "landing-page": "Landing Page",
  "business-website": "Business Website",
  ecommerce: "E-commerce Website",
  "website-redesign": "Website Redesign",
  "web-application": "Web Application",
  "custom-software": "Custom Software",
  "ai-automation": "AI & Automation",
  "mobile-application": "Mobile Application",
  "not-sure": "Guided requirements enquiry",
};

const ADDON_BY_ID = new Map<string, (typeof PRICING_CONFIG.addons)[number]>(
  PRICING_CONFIG.addons.map((addon) => [addon.id, addon] as const)
);

const ALLOWED_ADDONS: Record<ProjectType, string[]> = {
  "landing-page": ["cms", "booking", "payment-gateway", "analytics", "extra-revision"],
  "business-website": ["cms", "booking", "payment-gateway", "analytics", "extra-revision"],
  ecommerce: ["cms", "booking", "analytics", "extra-revision"],
  "website-redesign": [],
  "web-application": [],
  "custom-software": [],
  "ai-automation": [],
  "mobile-application": [],
  "not-sure": [],
};

function manualResult(projectType: ProjectType, reason: string): QuoteResult {
  return {
    status: "manual-review",
    projectName: PROJECT_LABELS[projectType],
    packageName: null,
    total: null,
    lineItems: [],
    manualReason: reason,
  };
}

export function calculateQuote(answers: QuoteAnswers): QuoteResult {
  const projectType = answers.projectType;
  if (!projectType || !PROJECT_TYPES.includes(projectType)) {
    throw new Error("Choose a project type to continue.");
  }

  let packageId: string;
  let packageName: string;
  let basePrice: number;

  if (projectType === "landing-page") {
    if (!answers.landingSections) throw new Error("Choose the number of landing page sections.");
    if (answers.landingSections === "more-than-6") {
      return manualResult(projectType, "More than six landing page sections need a scope review.");
    }
    const selectedPackage = PRICING_CONFIG.packages.find((item) => item.id === "landing-page");
    if (!selectedPackage?.price) throw new Error("Landing Page pricing is unavailable.");
    packageId = selectedPackage.id;
    packageName = selectedPackage.name;
    basePrice = selectedPackage.price;
    if (answers.additionalPages > 5) {
      return manualResult(projectType, "More than five additional pages need a scope review.");
    }
  } else if (projectType === "business-website") {
    if (!answers.businessPageRange) throw new Error("Choose the number of pages.");
    if (answers.businessPageRange === "over-8") {
      return manualResult(projectType, "Websites with more than eight pages need a custom quotation.");
    }
    packageId = answers.businessPageRange === "6-8" ? "business-website-plus" : "business-website";
    const selectedPackage = PRICING_CONFIG.packages.find((item) => item.id === packageId);
    if (!selectedPackage?.price) throw new Error("Website package pricing is unavailable.");
    packageName = selectedPackage.name;
    basePrice = selectedPackage.price;
    if (answers.businessNeeds.includes("admin-panel") || answers.businessNeeds.includes("multilingual")) {
      return manualResult(projectType, "Admin panels and multilingual websites need a custom scope review.");
    }
  } else if (projectType === "ecommerce") {
    if (!answers.productRange) throw new Error("Choose your product catalogue size.");
    if (answers.productRange === "over-100") {
      return manualResult(projectType, "Catalogues with more than 100 products need a custom quotation.");
    }
    if (answers.storeNeeds.length > 0) {
      return manualResult(projectType, "The selected store functionality needs a technical scope review.");
    }
    const selectedPackage = PRICING_CONFIG.packages.find((item) => item.id === "starter-ecommerce");
    if (!selectedPackage?.price) throw new Error("E-commerce package pricing is unavailable.");
    packageId = selectedPackage.id;
    packageName = selectedPackage.name;
    basePrice = selectedPackage.price;
  } else {
    return manualResult(projectType, "This project type is quoted after reviewing the technical requirements.");
  }

  const selectedPackage = PRICING_CONFIG.packages.find((item) => item.id === packageId);
  const lineItems: QuoteLineItem[] = [{ id: packageId, label: packageName, amount: basePrice }];

  if (projectType === "landing-page" && answers.additionalPages > 0) {
    const extraPageAddon = ADDON_BY_ID.get("extra-page");
    if (extraPageAddon) {
      lineItems.push({
        id: extraPageAddon.id,
        label: `${extraPageAddon.name} × ${answers.additionalPages}`,
        amount: extraPageAddon.price * answers.additionalPages,
      });
    }
  }

  if (projectType === "ecommerce") {
    const productCount = answers.productRange === "1-20"
      ? 20
      : answers.productRange === "21-50"
        ? Math.min(50, Math.max(21, answers.productsExact))
        : Math.min(100, Math.max(51, answers.productsExact));
    const includedProducts = PRICING_CONFIG.packages.find((item) => item.id === "starter-ecommerce")?.productsIncluded ?? 20;
    const extraProducts = Math.max(0, productCount - includedProducts);
    const extraProductAddon = ADDON_BY_ID.get("extra-product");
    if (extraProducts > 0 && extraProductAddon) {
      lineItems.push({
        id: extraProductAddon.id,
        label: `Additional product uploads × ${extraProducts}`,
        amount: extraProductAddon.price * extraProducts,
      });
    }
  }

  const includedAddons = new Set<string>(selectedPackage?.includedAddons ?? []);
  for (const addonId of new Set(answers.selectedAddons)) {
    if (!ALLOWED_ADDONS[projectType].includes(addonId) || includedAddons.has(addonId)) continue;
    const addon = ADDON_BY_ID.get(addonId);
    if (!addon || addon.id === "speed-optimisation" || addon.id === "extra-product" || addon.id === "extra-page") continue;
    lineItems.push({ id: addon.id, label: addon.name, amount: addon.price });
  }

  const packageForEstimate = PRICING_CONFIG.packages.find((item) => item.id === packageId);
  if (projectType === "business-website" && answers.businessPageRange === "6-8" && packageForEstimate) {
    packageName = packageForEstimate.name;
  }

  return {
    status: "estimate",
    projectName: PROJECT_LABELS[projectType],
    packageName,
    total: lineItems.reduce((sum, item) => sum + item.amount, 0),
    lineItems,
    manualReason: null,
  };
}

export function sanitizeQuoteAnswers(input: unknown): QuoteAnswers | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const value = input as Record<string, unknown>;
  const projectType = typeof value.projectType === "string" && PROJECT_TYPES.includes(value.projectType as ProjectType)
    ? value.projectType as ProjectType
    : "";
  const strings = (key: string, maxLength: number) =>
    typeof value[key] === "string"
      ? value[key].replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, maxLength)
      : "";
  const list = (key: string) => Array.isArray(value[key])
    ? value[key].filter((item): item is string => typeof item === "string").slice(0, 20)
    : [];
  const integer = (key: string, fallback: number) => {
    const number = Number(value[key]);
    return Number.isInteger(number) ? Math.max(0, Math.min(1_000, number)) : fallback;
  };

  return {
    ...EMPTY_QUOTE_ANSWERS,
    projectType,
    landingSections: value.landingSections === "up-to-6" || value.landingSections === "more-than-6" ? value.landingSections : "",
    additionalPages: integer("additionalPages", 0),
    businessPageRange: ["2-4", "up-to-5", "6-8", "over-8"].includes(String(value.businessPageRange)) ? value.businessPageRange as QuoteAnswers["businessPageRange"] : "",
    businessNeeds: list("businessNeeds"),
    productRange: ["1-20", "21-50", "51-100", "over-100"].includes(String(value.productRange)) ? value.productRange as ProductRange : "",
    productsExact: Math.max(1, integer("productsExact", 30)),
    storeNeeds: list("storeNeeds"),
    selectedAddons: list("selectedAddons"),
    contentReady: value.contentReady === "yes" || value.contentReady === "partly" || value.contentReady === "no" ? value.contentReady : "",
    timeline: strings("timeline", 80),
    budget: strings("budget", 80),
    businessStage: strings("businessStage", 80),
    existingWebsite: strings("existingWebsite", 2_000),
    description: strings("description", 2_000),
    name: strings("name", 120),
    businessName: strings("businessName", 160),
    email: strings("email", 254),
    phone: strings("phone", 40),
    contactMethod: value.contactMethod === "email" || value.contactMethod === "whatsapp" || value.contactMethod === "phone" ? value.contactMethod : "",
    consent: value.consent === true,
    honeypot: strings("honeypot", 200),
  };
}
