"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Plus, Search } from "lucide-react";

export interface ServiceOffering {
  title: string;
  description: string;
  focus: string[];
}

export interface ServiceCategory {
  id: string;
  anchorAlias?: string;
  number: string;
  title: string;
  description: string;
  services: ServiceOffering[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "website-development",
    anchorAlias: "web-development",
    number: "01",
    title: "Websites & Web Apps",
    description:
      "Customer-facing websites, content platforms, and browser-based applications built around clear user journeys and business goals.",
    services: [
      {
        title: "Custom Website Development",
        description:
          "Websites designed and developed around your organisation, audience, and goals.",
        focus: [
          "Information architecture and page structure",
          "Responsive frontend development",
        ],
      },
      {
        title: "Web Application Development",
        description:
          "Browser-based products, portals, dashboards, and internal tools built around how people work.",
        focus: [
          "Application architecture and user journeys",
          "Frontend, backend, and integrations",
        ],
      },
      {
        title: "CMS Development",
        description:
          "Content management systems and publishing experiences that make managing website content straightforward.",
        focus: [
          "Content modelling and editorial workflows",
          "Structured content and frontend templates",
        ],
      },
    ],
  },
  {
    id: "custom-software",
    number: "02",
    title: "Custom Software",
    description:
      "Purpose-built software for businesses that need more than an off-the-shelf tool or a conventional website.",
    services: [
      {
        title: "MVP Development",
        description:
          "Turn a focused product idea into a useful first release with clear priorities and defined learning goals.",
        focus: [
          "Product discovery and planning",
          "First-release architecture and development",
        ],
      },
      {
        title: "SaaS Development",
        description:
          "Build software products with the foundations needed for users, permissions, data, and ongoing development.",
        focus: [
          "Product and application architecture",
          "User, subscription, and data systems",
        ],
      },
      {
        title: "ERP & CRM Systems",
        description:
          "Build or improve business systems that organise operational processes and customer relationships.",
        focus: [
          "Workflow and data modelling",
          "Business process integrations",
        ],
      },
      {
        title: "Enterprise Software",
        description:
          "Develop dependable applications for complex organisational requirements and connected workflows.",
        focus: [
          "System architecture",
          "Integration and dependency planning",
        ],
      },
      {
        title: "Custom Business Software",
        description:
          "Create internal tools, portals, workflow applications, and software tailored to specific business needs.",
        focus: [
          "Requirements and technical planning",
          "Custom application development",
        ],
      },
      {
        title: "Application Modernization",
        description:
          "Improve existing software through assessment, refactoring, migration, testing, and technical improvements.",
        focus: [
          "Codebase and dependency assessment",
          "Incremental modernization planning",
        ],
      },
    ],
  },
  {
    id: "ai-automation",
    number: "03",
    title: "AI & Automation",
    description:
      "Practical AI integrations and automated workflows that connect technology with real business tasks.",
    services: [
      {
        title: "Chatbots & Conversational AI",
        description:
          "Build conversational experiences that help users find information, ask questions, and complete defined tasks.",
        focus: [
          "Conversation and intent design",
          "Data boundaries and human escalation",
        ],
      },
      {
        title: "Generative AI Development",
        description:
          "Develop generative AI features around useful product experiences and operational requirements.",
        focus: [
          "Workflow discovery and prototyping",
          "AI feature integration and evaluation",
        ],
      },
      {
        title: "AI Integration",
        description:
          "Connect AI capabilities to existing applications, business data, and operational workflows.",
        focus: [
          "System and data-flow mapping",
          "Evaluation, safeguards, and human review",
        ],
      },
      {
        title: "Business Process Automation",
        description:
          "Connect tools and automate repetitive processes to reduce manual work across business operations.",
        focus: [
          "Workflow and API integration",
          "Automation monitoring and error handling",
        ],
      },
    ],
  },
  {
    id: "mobile-apps",
    number: "04",
    title: "Mobile Apps",
    description:
      "Mobile applications built around useful interactions, dependable integrations, and real product requirements.",
    services: [
      {
        title: "Android App Development",
        description:
          "Develop Android applications around focused product requirements and connected systems.",
        focus: [
          "Mobile user flows",
          "Application development and integration",
        ],
      },
      {
        title: "iOS App Development",
        description:
          "Build iOS applications with clear user experiences and dependable functionality.",
        focus: [
          "User journeys and interaction design",
          "Application architecture",
        ],
      },
      {
        title: "Cross-platform Development",
        description:
          "Build shared mobile experiences where a cross-platform approach makes sense for the product.",
        focus: [
          "Cross-platform application architecture",
          "Consistent interface and functionality",
        ],
      },
    ],
  },
  {
    id: "ecommerce",
    number: "05",
    title: "E-commerce",
    description:
      "Online stores and commerce experiences designed around products, customers, and the operational work behind selling online.",
    services: [
      {
        title: "E-commerce Design & Development",
        description:
          "Plan and build commerce experiences with clear shopping journeys, catalogue structures, and operational workflows.",
        focus: [
          "Shopping journey and catalogue planning",
          "Storefront and checkout implementation",
        ],
      },
      {
        title: "Shopify Development",
        description:
          "Build and customise Shopify storefronts around your products and commerce requirements.",
        focus: [
          "Theme and storefront development",
          "Commerce integrations",
        ],
      },
      {
        title: "WooCommerce Development",
        description:
          "Build or extend WooCommerce stores with tailored storefronts and catalogue functionality.",
        focus: [
          "Storefront customisation",
          "Catalogue and commerce workflows",
        ],
      },
    ],
  },
];

export function ServicesCatalogue() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    SERVICE_CATEGORIES[0].id
  );
  const [catalogueFilter, setCatalogueFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [expandedService, setExpandedService] = useState<string | null>(
    "Custom Website Development"
  );

  const featuredCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === selectedCategoryId) ??
    SERVICE_CATEGORIES[0];

  const filteredCatalogue = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter(
      (cat) => catalogueFilter === "all" || cat.id === catalogueFilter
    )
      .map((cat) => ({
        ...cat,
        services: cat.services.filter((srv) => {
          if (!normalized) return true;
          return (
            srv.title.toLowerCase().includes(normalized) ||
            srv.description.toLowerCase().includes(normalized) ||
            srv.focus.some((f) => f.toLowerCase().includes(normalized)) ||
            cat.title.toLowerCase().includes(normalized)
          );
        }),
      }))
      .filter((cat) => cat.services.length > 0);
  }, [catalogueFilter, query]);

  return (
    <>
      {/* 03 · Service Navigation + 04 · Featured Capability */}
      <section
        id="services"
        className="relative w-full scroll-mt-20 bg-ice-mist py-16 text-midnight-teal sm:py-22"
      >
        <div aria-hidden="true" className="section-top-accent opacity-50" />

        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="editorial-index-bar">
            <span className="text-ocean-teal">Explore our capabilities</span>
            <span className="text-slate-muted">Five core disciplines</span>
          </div>

          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="editorial-heading text-midnight-teal">
              Find the right{" "}
              <span className="text-coral-gradient">kind of help.</span>
            </h2>

            {/* 5 Compact Category Switcher Links */}
            <div
              role="tablist"
              aria-label="Service categories"
              className="flex flex-wrap gap-2"
            >
              {SERVICE_CATEGORIES.map((cat) => {
                const isSelected = cat.id === selectedCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-all duration-200 ${
                      isSelected
                        ? "border-aqua-splash bg-aqua-splash text-white shadow-sm"
                        : "border-mist-border bg-white/85 text-midnight-teal hover:border-aqua-splash/60 hover:text-ocean-teal"
                    }`}
                  >
                    <span className="mr-1.5 opacity-70">{cat.number}</span>
                    <span>{cat.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 04 · Featured Capability Asymmetric Split */}
          <div className="mt-12 grid gap-10 rounded-[24px] border border-mist-border bg-white p-6 shadow-[0_18px_44px_rgba(20,11,28,0.05)] sm:p-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between border-b border-mist-border pb-4">
                <span className="editorial-overline text-ocean-teal">
                  Featured capability · {featuredCategory.number}
                </span>
                <svg
                  viewBox="0 0 28 28"
                  fill="none"
                  aria-hidden="true"
                  className="h-6 w-6"
                >
                  <polygon
                    points="14,2 26,14 14,26 2,14"
                    fill="#2D163D"
                    fillOpacity="0.08"
                    stroke="#FF5A3D"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="14,8 20,14 14,20 8,14"
                    fill="#D93848"
                    fillOpacity="0.24"
                  />
                </svg>
              </div>

              <h3 className="mt-6 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-midnight-teal sm:text-[34px]">
                {featuredCategory.title}
              </h3>
              <p className="mt-4 text-[16px] leading-[1.68] text-dark-surface/85">
                {featuredCategory.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?need=${encodeURIComponent(featuredCategory.title)}`}
                  className="btn-primary group"
                >
                  <span>Discuss {featuredCategory.title}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={`#${featuredCategory.id}`}
                  className="text-[13px] font-semibold text-ocean-teal underline underline-offset-4 hover:text-midnight-teal"
                >
                  Jump to catalogue ↓
                </a>
              </div>
            </div>

            <div className="divide-y divide-mist-border border-y border-mist-border lg:col-span-7">
              {featuredCategory.services.map((srv) => (
                <div key={srv.title} className="py-5 first:pt-2 last:pb-2">
                  <h4 className="text-[18px] font-semibold text-midnight-teal">
                    {srv.title}
                  </h4>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-dark-surface/80">
                    {srv.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {srv.focus.map((f) => (
                      <span
                        key={f}
                        className="rounded-md bg-ice-mist px-2.5 py-1 text-[12px] font-medium text-ocean-teal"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Complete Service Catalogue (Searchable & Expandable) */}
      <section className="relative w-full bg-soft-white py-16 text-midnight-teal sm:py-22">
        <div aria-hidden="true" className="section-top-accent" />

        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="editorial-index-bar">
            <span className="text-ocean-teal">Complete service catalogue</span>
            <span className="text-slate-muted">
              Searchable directory · 19 capabilities
            </span>
          </div>

          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCatalogueFilter("all")}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                  catalogueFilter === "all"
                    ? "border-midnight-teal bg-midnight-teal text-white"
                    : "border-mist-border bg-white text-midnight-teal hover:border-aqua-splash/60"
                }`}
              >
                All
              </button>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCatalogueFilter(cat.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                    catalogueFilter === cat.id
                      ? "border-midnight-teal bg-midnight-teal text-white"
                      : "border-mist-border bg-white text-midnight-teal hover:border-aqua-splash/60"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search capabilities (e.g. SaaS, AI, Shopify)"
                aria-label="Search service capabilities"
                className="w-full rounded-xl border border-mist-border bg-white py-2.5 pr-4 pl-10 text-[13.5px] text-midnight-teal placeholder:text-slate-muted/75 focus:border-aqua-splash focus:outline-none"
              />
            </div>
          </div>

          {/* Directory Results */}
          {filteredCatalogue.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-mist-border bg-white p-10 text-center">
              <p className="text-[16px] font-medium text-midnight-teal">
                No capabilities matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCatalogueFilter("all");
                }}
                className="mt-4 cursor-pointer text-[13px] font-semibold text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
              >
                Reset search &amp; filters
              </button>
            </div>
          ) : (
            <div className="mt-12 space-y-12">
              {filteredCatalogue.map((cat) => (
                <div
                  key={cat.id}
                  id={cat.id}
                  className="scroll-mt-28 grid gap-6 lg:grid-cols-12 lg:gap-12"
                >
                  {cat.anchorAlias && (
                    <span id={cat.anchorAlias} className="sr-only" />
                  )}

                  {/* Category Column */}
                  <div className="lg:col-span-4">
                    <p className="editorial-overline text-ocean-teal">
                      {cat.number}
                    </p>
                    <h3 className="mt-2 text-[24px] font-bold tracking-[-0.015em] text-midnight-teal">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-muted">
                      {cat.description}
                    </p>
                  </div>

                  {/* Expandable Offerings List */}
                  <div className="divide-y divide-mist-border border-y border-mist-border lg:col-span-8">
                    {cat.services.map((srv) => {
                      const isOpen = expandedService === srv.title;
                      return (
                        <div key={srv.title} className="py-4">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setExpandedService(isOpen ? null : srv.title)
                            }
                            className="group flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left"
                          >
                            <span className="text-[18px] font-semibold text-midnight-teal transition-colors group-hover:text-ocean-teal">
                              {srv.title}
                            </span>
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                                isOpen
                                  ? "rotate-45 border-aqua-splash bg-aqua-splash/10 text-ocean-teal"
                                  : "border-mist-border bg-white text-midnight-teal group-hover:border-aqua-splash/60"
                              }`}
                              aria-hidden="true"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </span>
                          </button>

                          {isOpen && (
                            <div className="mt-3 pr-8">
                              <p className="text-[15px] leading-relaxed text-dark-surface/85">
                                {srv.description}
                              </p>
                              <ul className="mt-3 flex flex-wrap gap-2">
                                {srv.focus.map((item) => (
                                  <li
                                    key={item}
                                    className="rounded-md bg-ice-mist px-2.5 py-1 text-[12px] font-medium text-ocean-teal"
                                  >
                                    {item}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-4">
                                <Link
                                  href={`/contact?need=${encodeURIComponent(srv.title)}`}
                                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ocean-teal transition-colors hover:text-aqua-splash"
                                >
                                  <span>Discuss {srv.title}</span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

interface ServicesFaqItem {
  question: string;
  answer: string;
}

export function ServicesFaqAccordion({ items }: { items: ServicesFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <div className="divide-y divide-mist-border border-y border-mist-border">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question} className="py-5">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left text-[19px] font-semibold leading-[1.35] text-midnight-teal transition-colors hover:text-ocean-teal sm:text-[21px]"
              >
                <span>{item.question}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.2 }}
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-aqua-splash bg-aqua-splash/10 text-ocean-teal"
                      : "border-mist-border bg-white text-midnight-teal group-hover:border-aqua-splash/60 group-hover:text-ocean-teal"
                  }`}
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </motion.span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : { height: "auto", opacity: 1 }
                  }
                  exit={
                    prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pr-10 text-base leading-relaxed text-dark-surface/85">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
