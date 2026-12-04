import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import {
  ServicesCatalogue,
  ServicesFaqAccordion,
} from "@/components/ServicesCatalogue";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, web applications, custom software, AI & automation, mobile apps, and e-commerce built around what you need.",
};

const TRUST_STRIP = [
  {
    value: "100%",
    label: "Source & IP Ownership",
    description: "Your delivered custom code belongs to you.",
  },
  {
    value: "Zero",
    label: "Vendor Lock-in",
    description: "No forced dependency on proprietary systems.",
  },
  {
    value: "Direct",
    label: "Engineer Collaboration",
    description: "Work directly with the people building your product.",
  },
  {
    value: "Automated",
    label: "Testing & Verification",
    description: "Automated checks integrated into the development process.",
  },
] as const;

const ENGAGEMENT_MODELS = [
  {
    number: "01",
    tag: "Build",
    title: "End-to-end Design & Build",
    subtitle: "Full Product Development",
    description:
      "From an initial product idea to a working release. We handle technical planning, application development, testing, and deployment.",
    deliverables: [
      "Application architecture and data schemas",
      "Frontend and backend development",
      "Automated testing and deployment",
      "Technical handover and documentation",
    ],
    suitableFor:
      "Founders launching a new product and teams building or replacing existing software.",
  },
  {
    number: "02",
    tag: "Integrate",
    title: "Targeted Capability Integration",
    subtitle: "Enhance What You Already Have",
    description:
      "Add AI capabilities, connect external services, automate workflows, or introduce new features without rebuilding your entire system.",
    deliverables: [
      "System and data integration planning",
      "API and webhook connections",
      "AI evaluation and safeguards",
      "Monitoring and error handling",
    ],
    suitableFor: "Businesses improving existing products and operations.",
  },
  {
    number: "03",
    tag: "Modernize",
    title: "Modernization & Code Audit",
    subtitle: "Improve Existing Systems",
    description:
      "Assess existing codebases, identify technical risks, and establish a practical path towards more maintainable software.",
    deliverables: [
      "Codebase and dependency assessment",
      "Refactoring and migration planning",
      "Automated testing improvements",
      "Technical modernization roadmap",
    ],
    suitableFor:
      "Teams dealing with fragile applications, technical debt, or difficult releases.",
  },
] as const;

const ENGINEERING_STANDARDS = [
  {
    label: "CONTRACTS FIRST",
    title: "Clear Data Contracts",
    description:
      "Use explicit types and runtime validation to keep data consistent between interfaces, APIs, and databases.",
  },
  {
    label: "AUTOMATED VERIFICATION",
    title: "Testing & CI/CD",
    description:
      "Use automated checks, unit tests, and end-to-end testing to catch problems before software reaches production.",
  },
  {
    label: "FAULT ISOLATION",
    title: "Reliable System Boundaries",
    description:
      "Design clear error boundaries, resilient background processes, and dependable API behaviour.",
  },
  {
    label: "OBSERVABILITY",
    title: "Monitoring & Diagnostics",
    description:
      "Use structured logs, performance monitoring, and health checks to understand how applications behave.",
  },
] as const;

const SERVICES_FAQ = [
  {
    question: "How do you ensure software reliability?",
    answer:
      "We use clear data contracts, automated checks, testing, explicit error handling, and maintainable application architecture.",
  },
  {
    question: "Can you work with our existing development team or codebase?",
    answer:
      "Yes. We can integrate into an existing repository, collaborate alongside your internal team, or take ownership of specific features and modules with clear documentation.",
  },
  {
    question: "How do you scope projects and determine pricing?",
    answer:
      "We start with a discovery conversation to clarify goals and technical requirements, then define clear milestones, deliverables, and transparent pricing before any development begins.",
  },
  {
    question: "Who owns the source code and intellectual property?",
    answer:
      "You own 100% of the custom deliverables created specifically for your project, subject to standard exclusions for open-source packages and pre-existing tools defined in the project agreement.",
  },
  {
    question: "How do you integrate AI while managing inaccurate outputs?",
    answer:
      "We design AI features with clear data boundaries, output validation, evaluation checks, and human review/fallback workflows so probabilistic outputs stay reliable in production.",
  },
  {
    question: "Can you improve or modernize an existing application?",
    answer:
      "Yes. We begin with a codebase and dependency audit, identify risks or bottlenecks, and map out an incremental modernization plan without unnecessary rewrites.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* 01 · Services Hero */}
      <section className="bg-hero-gradient relative w-full px-6 pt-32 pb-20 text-white sm:px-10 sm:pt-40 sm:pb-24 lg:px-16 xl:px-20">
        <div className="max-w-4xl">
          <p className="editorial-kicker text-aqua-splash">
            Engineering &amp; Digital Products
          </p>
          <h1 className="mt-4 text-[40px] font-bold leading-[1.05] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[66px]">
            Software capabilities shaped{" "}
            <span className="text-aqua-splash">around what you need.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] font-normal leading-[1.68] text-white/80 sm:text-[18px]">
            From websites and web applications to custom software, AI
            integrations, and business automation, explore the ways we can help
            bring your ideas to life.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn-primary group">
              <span>Discuss a Project</span>
              <ArrowUpRight
                className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/25 bg-midnight-teal/70 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-aqua-splash/60 hover:bg-midnight-teal"
            >
              <span>Explore Services</span>
              <ArrowDown
                className="h-3.5 w-3.5 text-aqua-splash transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      {/* 02 · Trust Strip */}
      <section className="relative w-full bg-soft-white py-12 text-midnight-teal sm:py-16">
        <div aria-hidden="true" className="section-top-accent" />
        <div className="grid w-full gap-8 px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:gap-10 lg:px-16 xl:px-20">
          {TRUST_STRIP.map((item) => (
            <div
              key={item.label}
              className="border-t border-mist-border pt-5"
            >
              <p className="font-display text-[28px] font-bold tracking-[-0.02em] text-ocean-teal sm:text-[32px]">
                {item.value}
              </p>
              <h2 className="mt-1.5 text-[15px] font-semibold text-midnight-teal">
                {item.label}
              </h2>
              <p className="mt-1 text-[13.5px] leading-relaxed text-slate-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03, 04, 05 · Service Navigation + Featured Capability + Complete Catalogue */}
      <ServicesCatalogue />

      {/* 06 · Engagement Models (Three Large Numbered Horizontal Sections) */}
      <section className="relative w-full bg-ice-mist py-16 text-midnight-teal sm:py-22">
        <div aria-hidden="true" className="section-top-accent opacity-50" />

        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="editorial-index-bar">
            <span className="text-ocean-teal">How we partner</span>
            <span className="text-slate-muted">Three engagement models</span>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="editorial-heading text-midnight-teal">
                Different needs.{" "}
                <span className="text-coral-gradient">
                  Clear ways to work together.
                </span>
              </h2>
            </div>
            <p className="text-[16px] leading-[1.65] text-dark-surface/80 lg:col-span-5">
              Choose an engagement based on what you need built, improved, or
              integrated.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.number}
                className="grid gap-8 rounded-[24px] border border-mist-border bg-white p-7 shadow-[0_14px_36px_rgba(20,11,28,0.04)] sm:p-9 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[26px] font-bold text-aqua-splash">
                      {model.number}
                    </span>
                    <span className="rounded-full bg-ice-mist px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ocean-teal">
                      {model.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[24px] font-bold tracking-[-0.015em] text-midnight-teal">
                    {model.title}
                  </h3>
                  <p className="mt-1 text-[14px] font-semibold text-ocean-teal">
                    {model.subtitle}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.68] text-dark-surface/85">
                    {model.description}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <p className="editorial-overline text-slate-muted">
                    Key Deliverables
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {model.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2.5 text-[14px] text-midnight-teal"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-aqua-splash"
                          aria-hidden="true"
                        />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-5 border-t border-mist-border pt-5 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                  <div>
                    <p className="editorial-overline text-slate-muted">
                      Suitable For
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-dark-surface/85">
                      {model.suitableFor}
                    </p>
                  </div>
                  <Link
                    href={`/contact?need=${encodeURIComponent(model.title)}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ocean-teal transition-colors hover:text-aqua-splash"
                  >
                    <span>Discuss this model</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · Engineering Standards (Dark Editorial Rows) */}
      <section className="relative w-full bg-midnight-teal py-16 text-white sm:py-22">
        <div aria-hidden="true" className="section-top-accent opacity-50" />

        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5 text-[12px] font-semibold uppercase tracking-[0.16em]">
            <span className="text-aqua-splash">The way we engineer</span>
            <span className="text-white/55">Engineering standards</span>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="editorial-heading text-white">
                Quality is built{" "}
                <span className="text-aqua-splash">into the process.</span>
              </h2>
            </div>
            <p className="text-[16px] leading-[1.65] text-white/75 lg:col-span-5">
              The engineering practices that help make software understandable,
              testable, and dependable.
            </p>
          </div>

          <div className="mt-12 divide-y divide-white/12 border-y border-white/12">
            {ENGINEERING_STANDARDS.map((item) => (
              <div
                key={item.label}
                className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-7"
              >
                <span className="editorial-overline text-aqua-splash sm:col-span-3">
                  {item.label}
                </span>
                <h3 className="text-[20px] font-bold text-white sm:col-span-4">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.68] text-white/75 sm:col-span-5">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 · Services FAQ */}
      <section className="relative w-full bg-soft-white py-16 text-midnight-teal sm:py-22">
        <div aria-hidden="true" className="section-top-accent" />

        <div className="grid w-full gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16 xl:px-20">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="editorial-kicker text-ocean-teal">FAQ</p>
            <h2 className="editorial-heading mt-3 text-midnight-teal">
              Questions about{" "}
              <span className="text-coral-gradient">our services?</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-muted">
              Learn more about our engineering practices, project engagements,
              and working arrangements.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <ServicesFaqAccordion items={SERVICES_FAQ} />
          </div>
        </div>
      </section>

      {/* 9 · Final CTA */}
      <section className="bg-hero-gradient relative overflow-hidden py-16 text-white sm:py-24">
        <div aria-hidden="true" className="section-top-accent opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-12 h-80 w-80 rounded-full bg-aqua-splash/15 blur-3xl"
        />
        <div className="relative flex w-full flex-col items-start justify-between gap-8 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-16 xl:px-20">
          <div className="max-w-2xl">
            <p className="editorial-kicker text-aqua-splash">
              Have something to build?
            </p>
            <h2 className="editorial-heading mt-4 text-white">
              Let&apos;s talk about{" "}
              <span className="text-aqua-splash">what you&apos;re working on.</span>
            </h2>
            <p className="mt-4 text-[17px] font-normal leading-[1.65] text-white/80 sm:text-[18px]">
              Tell us what you need, what you&apos;re trying to improve, and
              what you want to achieve. We can start with a straightforward
              conversation.
            </p>
          </div>

          <Link href="/contact" className="btn-primary group shrink-0">
            <span>Discuss a Project</span>
            <ArrowUpRight
              className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
