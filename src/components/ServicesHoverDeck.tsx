"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface ServicePillar {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  bullets: string[];
  closing: string;
  href: string;
  gradient: string;
  stripBg: string;
  glowColor: string;
  pattern: ReactNode;
  icon: ReactNode;
}

function AlluringServiceIcon({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.09] shadow-[0_0_20px_rgba(255,90,61,0.2)] transition-transform duration-300 group-hover:scale-105">
      {children}
    </div>
  );
}

const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: "01",
    id: "websites-web-apps",
    title: "Websites & Web Apps",
    subtitle: "Websites that represent your business and bring in customers.",
    bullets: [
      "Fast, mobile-ready marketing sites and landing pages",
      "Browser-based portals, dashboards, and internal tools",
      "Search-ready structure with clean, reliable hosting",
    ],
    closing: "Built for clarity, speed, and everyday usability.",
    href: "/services#website-development",
    gradient: "from-[#210A2E] via-[#3F1457] to-[#6B217A]",
    stripBg: "bg-[#5B1B68]/95",
    glowColor: "bg-fuchsia-400/25",
    pattern: (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pat-grid-01" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="white" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pat-grid-01)" />
      </svg>
    ),
    icon: (
      <AlluringServiceIcon>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="3.5"
            stroke="#FF845E"
            strokeWidth="1.6"
          />
          <path d="M3 9h18" stroke="#FF845E" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="6.5" cy="6.5" r="0.9" fill="#FF845E" />
          <circle cx="9.5" cy="6.5" r="0.9" fill="#FF845E" fillOpacity="0.6" />
          <rect
            x="6.5"
            y="12"
            width="5"
            height="4.5"
            rx="1"
            fill="#FF845E"
            fillOpacity="0.28"
            stroke="#FF845E"
            strokeWidth="1.2"
          />
          <path
            d="M14 12.8h4M14 15.6h3"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </AlluringServiceIcon>
    ),
  },
  {
    number: "02",
    id: "custom-software",
    title: "Custom Software",
    subtitle: "Software made for the way your business works.",
    bullets: [
      "Tailored workflows without off-the-shelf workarounds",
      "Clean, maintainable codebase you 100% own",
      "Built directly with the developers writing the code",
    ],
    closing: "Practical technology shaped around your operations.",
    href: "/services#custom-software",
    gradient: "from-[#1A0E24] via-[#32193E] to-[#522459]",
    stripBg: "bg-[#461E4D]/95",
    glowColor: "bg-rose-400/25",
    pattern: (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="pat-diag-02"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <line x1="0" y1="0" x2="0" y2="28" stroke="#FF845E" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pat-diag-02)" />
      </svg>
    ),
    icon: (
      <AlluringServiceIcon>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M12 3L20 7.5v9L12 21l-8-4.5v-9L12 3z"
            fill="#FF845E"
            fillOpacity="0.16"
            stroke="#FF845E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 12l8-4.5M12 12v9M12 12L4 7.5"
            stroke="#FFFFFF"
            strokeOpacity="0.8"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2" fill="#FF845E" />
        </svg>
      </AlluringServiceIcon>
    ),
  },
  {
    number: "03",
    id: "ai-automation",
    title: "AI & Automation",
    subtitle: "Automate tasks and make everyday work easier.",
    bullets: [
      "Connect your existing tools and remove manual entry",
      "Practical AI assistants grounded in your own data",
      "Reliable human-in-the-loop controls and fallbacks",
    ],
    closing: "Save hours every week with calm, dependable automation.",
    href: "/services#ai-automation",
    gradient: "from-[#360E0D] via-[#6E1C1A] to-[#B83227]",
    stripBg: "bg-[#A32B21]/95",
    glowColor: "bg-orange-400/30",
    pattern: (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
        viewBox="0 0 400 400"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="320" cy="90" r="70" stroke="white" strokeWidth="1" />
        <circle cx="320" cy="90" r="120" stroke="white" strokeWidth="0.9" strokeDasharray="4 6" />
        <circle cx="320" cy="90" r="180" stroke="white" strokeWidth="0.8" />
        <circle cx="320" cy="90" r="245" stroke="white" strokeWidth="0.6" strokeDasharray="3 8" />
      </svg>
    ),
    icon: (
      <AlluringServiceIcon>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="8.5"
            stroke="#FF845E"
            strokeOpacity="0.35"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
          <path
            d="M12 4.5l1.6 4.7 4.9 1.6-4.9 1.6L12 17.1l-1.6-4.7-4.9-1.6 4.9-1.6L12 4.5z"
            fill="#FF845E"
            fillOpacity="0.28"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="5.5" r="1.2" fill="#FF845E" />
        </svg>
      </AlluringServiceIcon>
    ),
  },
  {
    number: "04",
    id: "mobile-apps",
    title: "Mobile Apps",
    subtitle: "Useful mobile apps for your customers and teams.",
    bullets: [
      "iOS and Android apps from a unified, fast codebase",
      "Offline-friendly sync, accounts, and notifications",
      "Smooth App Store and Google Play launch support",
    ],
    closing: "Focused mobile experiences people actually enjoy using.",
    href: "/services#mobile-apps",
    gradient: "from-[#19112B] via-[#2F1F52] to-[#4D307A]",
    stripBg: "bg-[#42286B]/95",
    glowColor: "bg-violet-400/25",
    pattern: (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
        viewBox="0 0 400 400"
        fill="none"
        preserveAspectRatio="none"
      >
        <path d="M0 90 Q100 50 200 90 T400 90" stroke="white" strokeWidth="1.1" />
        <path d="M0 140 Q100 100 200 140 T400 140" stroke="white" strokeWidth="1" />
        <path d="M0 190 Q100 150 200 190 T400 190" stroke="white" strokeWidth="0.9" />
        <path d="M0 240 Q100 200 200 240 T400 240" stroke="white" strokeWidth="0.8" />
        <path d="M0 290 Q100 250 200 290 T400 290" stroke="white" strokeWidth="0.7" />
      </svg>
    ),
    icon: (
      <AlluringServiceIcon>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <rect
            x="6.5"
            y="2.5"
            width="11"
            height="19"
            rx="3"
            fill="#FF845E"
            fillOpacity="0.14"
            stroke="#FF845E"
            strokeWidth="1.6"
          />
          <path
            d="M10.5 5.5h3"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.6" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="1" fill="#FF845E" />
          <path
            d="M10.5 18.5h3"
            stroke="#FF845E"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </AlluringServiceIcon>
    ),
  },
  {
    number: "05",
    id: "ecommerce",
    title: "E-commerce",
    subtitle: "Online stores built to sell and grow.",
    bullets: [
      "Fast product browsing and friction-free checkout",
      "Payment gateway, tax, and shipping integrations",
      "Simple order, catalog, and inventory management",
    ],
    closing: "Storefronts engineered for trust and higher conversion.",
    href: "/services#ecommerce",
    gradient: "from-[#2B0E1D] via-[#591A36] to-[#8F2B4C]",
    stripBg: "bg-[#7D2441]/95",
    glowColor: "bg-rose-400/25",
    pattern: (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.1]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="pat-dots-05" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.2" fill="#FF845E" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pat-dots-05)" />
      </svg>
    ),
    icon: (
      <AlluringServiceIcon>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M5 8.5h14l-1.2 10.2A2.5 2.5 0 0 1 15.3 21H8.7a2.5 2.5 0 0 1-2.5-2.3L5 8.5z"
            fill="#FF845E"
            fillOpacity="0.18"
            stroke="#FF845E"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9.5 14.5l1.8 1.8 3.4-3.6"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </AlluringServiceIcon>
    ),
  },
];

export function ServicesHoverDeck() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number>(0);

  return (
    <section id="services" className="relative w-full bg-soft-white py-7 text-midnight-teal sm:py-8 lg:py-10">
      {/* Subtle Coral-to-Crimson accent line at top edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-aqua-splash to-ocean-teal opacity-50"
      />

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Top Editorial Index Bar (matching Section 02 rhythm) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-mist-border pb-5 text-[12px] font-semibold uppercase tracking-[0.16em]">
          <span className="text-ocean-teal">What we build</span>
          <Link
            href="/services"
            className="group inline-flex items-center gap-1.5 text-midnight-teal/70 transition-colors hover:text-ocean-teal"
          >
            <span>View all services</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Asymmetric Editorial Header */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-muted">
              Five core capabilities
            </p>
            <h2 className="mt-4 text-[38px] font-bold leading-[1.06] tracking-[-0.025em] text-midnight-teal sm:text-[50px] lg:text-[56px]">
              What can we{" "}
              <span className="bg-gradient-to-r from-ocean-teal to-aqua-splash bg-clip-text text-transparent">
                build for you?
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-muted">
                Hover or tap a pillar
              </span>
              <svg
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="h-6 w-6 shrink-0"
              >
                <polygon
                  points="14,2 26,14 14,26 2,14"
                  fill="#2D163D"
                  fillOpacity="0.1"
                  stroke="#FF5A3D"
                  strokeWidth="1.2"
                />
                <polygon points="14,7 21,14 14,21 7,14" fill="#D93848" fillOpacity="0.22" />
              </svg>
            </div>
          </div>
        </div>

        {/* Desktop 5-card horizontal expanding hover deck */}
        <div
          onMouseLeave={() => setActiveIndex(null)}
          className="mt-12 hidden h-[430px] w-full gap-3 lg:flex"
        >
          {SERVICE_PILLARS.map((service, idx) => {
            const isExpanded = activeIndex === idx;
            const isCompressed = activeIndex !== null && activeIndex !== idx;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocusCapture={() => setActiveIndex(idx)}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${service.gradient} text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24),inset_0_-36px_70px_rgba(8,3,14,0.44)] transition-[flex-grow,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),inset_0_-36px_70px_rgba(8,3,14,0.42),0_20px_48px_rgba(20,11,28,0.26),0_0_34px_rgba(255,90,61,0.18)] motion-reduce:transition-none ${isExpanded
                  ? "flex-[3.4]"
                  : isCompressed
                    ? "flex-[0.62]"
                    : "flex-1"
                  }`}
              >
                {/* Silky multi-band diagonal sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.06)_24%,rgba(255,255,255,0.01)_48%,rgba(8,3,14,0.24)_100%)]"
                />

                {/* Soft radiating center aura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.16)_0%,rgba(255,132,94,0.14)_36%,transparent_72%)] opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Bespoke SVG Design Pattern */}
                {service.pattern}

                {/* Atmospheric nebula glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full ${service.glowColor} blur-3xl transition-opacity duration-500 ${isExpanded ? "opacity-90" : "opacity-55"
                    }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-aqua-splash/10 blur-2xl"
                />

                {isExpanded ? (
                  /* Expanded Detail State */
                  <div className="relative z-10 flex h-full flex-col justify-between p-8">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          {service.icon}
                          <h3 className="text-[26px] font-semibold leading-[1.2] text-white">
                            {service.title}
                          </h3>
                        </div>
                        <span className="text-2xl font-semibold text-white/35">
                          {service.number}
                        </span>
                      </div>

                      <p className="mt-6 text-[16px] font-medium text-aqua-splash">
                        {service.subtitle}
                      </p>

                      <ul className="mt-4 space-y-2.5">
                        {service.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-[14px] leading-relaxed text-white/85"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 text-[14px] text-white/70">{service.closing}</p>
                    </div>

                    <Link
                      href={service.href}
                      className="inline-flex w-fit items-center gap-2 text-[15px] font-semibold text-white transition-colors hover:text-aqua-splash"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight className="h-4 w-4 text-aqua-splash" aria-hidden="true" />
                    </Link>
                  </div>
                ) : isCompressed ? (
                  /* Compressed Vertical Strip State */
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Expand ${service.title}`}
                    className="relative z-10 flex h-full w-full flex-col items-center justify-between px-3 py-6 text-left"
                  >
                    <span className="text-2xl font-semibold text-white/35">
                      {service.number}
                    </span>

                    <div className="opacity-80">{service.icon}</div>

                    <span className="rotate-180 whitespace-nowrap text-[15px] font-medium tracking-wide text-white/90 [writing-mode:vertical-rl]">
                      {service.title}
                    </span>
                  </button>
                ) : (
                  /* Default Equal 5-Card State */
                  <Link
                    href={service.href}
                    className="relative z-10 flex h-full w-full flex-col justify-between"
                  >
                    <div className="p-6">
                      <span className="text-4xl font-semibold text-white/30">
                        {service.number}
                      </span>
                    </div>

                    <div className="flex flex-1 items-center justify-center px-6 pb-4">
                      <div className="scale-[2.6] transition-transform duration-300 group-hover:scale-[2.75]">
                        {service.icon}
                      </div>
                    </div>

                    <div
                      className={`flex items-center justify-between gap-2 px-5 py-4 ${service.stripBg}`}
                    >
                      <h3 className="text-[17px] font-medium leading-snug text-white">
                        {service.title}
                      </h3>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-aqua-splash transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Accordion Stack */}
        <div className="mt-10 space-y-3 lg:hidden">
          {SERVICE_PILLARS.map((service, idx) => {
            const isOpen = mobileOpenIndex === idx;
            return (
              <div
                key={service.id}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${service.gradient} text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-28px_50px_rgba(8,3,14,0.42)]`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(130deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.05)_26%,rgba(255,255,255,0.01)_48%,rgba(8,3,14,0.22)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(255,255,255,0.12)_0%,rgba(255,132,94,0.1)_40%,transparent_72%)]"
                />
                {service.pattern}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileOpenIndex(isOpen ? -1 : idx)}
                  className="relative z-10 flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    {service.icon}
                    <div>
                      <span className="block text-xs font-medium text-aqua-splash">
                        {service.number}
                      </span>
                      <h3 className="text-[19px] font-medium text-white">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 text-aqua-splash transition-transform duration-200 ${isOpen ? "rotate-90" : ""
                      }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="relative z-10 border-t border-white/10 px-5 pt-4 pb-6">
                    <p className="text-[15px] font-medium text-aqua-splash">
                      {service.subtitle}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-[14px] text-white/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={service.href}
                      className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-white hover:text-aqua-splash"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight className="h-4 w-4 text-aqua-splash" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
