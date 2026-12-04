import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { WHATSAPP_NUMBER, WHATSAPP_URL } from "@/data/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Archex Craft is an independent software development studio building websites, applications, and custom software with direct engineer collaboration.",
};

const TRUST_POINTS = [
  "Direct engineer collaboration",
  "Clear project pricing",
  "100% code ownership",
] as const;

const STUDIO_VALUES = [
  {
    number: "01",
    title: "Understand Before Building",
    description:
      "Every good solution starts with understanding the problem. We take the time to understand your needs before deciding how to build.",
  },
  {
    number: "02",
    title: "Clarity Over Complexity",
    description:
      "Good software doesn't need unnecessary complexity. We favour thoughtful decisions, straightforward communication, and solutions that make sense.",
  },
  {
    number: "03",
    title: "Details Matter",
    description:
      "The small things make a difference. From the experience of using a website to the structure of its code, we pay attention to both.",
  },
  {
    number: "04",
    title: "Your Product, Your Ownership",
    description:
      "We build for you, not to keep you dependent on us. Your delivered custom code belongs to you.",
  },
] as const;

const PROCESS_TIMELINE = [
  {
    number: "01",
    title: "Understand",
    description:
      "We start by discussing your idea, business needs, requirements, and what you want to achieve.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We establish the project scope, technical direction, deliverables, and pricing before development begins.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We design, develop, and refine your product while keeping communication and progress transparent.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We prepare the finished product, provide the agreed code and documentation handover, and discuss the next steps.",
  },
] as const;

const SERVICE_AREAS = [
  {
    title: "Websites & Web Applications",
    description:
      "Business websites, landing pages, and interactive web applications built around your goals.",
    href: "/services#website-development",
  },
  {
    title: "Custom Software",
    description:
      "Purpose-built software designed around your business processes, requirements, and workflows.",
    href: "/services#custom-software",
  },
  {
    title: "AI & Automation",
    description:
      "Practical AI integrations and automated workflows that help reduce repetitive work.",
    href: "/services#ai-automation",
  },
  {
    title: "Mobile Applications",
    description:
      "Mobile applications designed to make your products and services accessible on the go.",
    href: "/services#mobile-apps",
  },
  {
    title: "E-commerce",
    description:
      "Online stores and e-commerce experiences built to support your products and customers.",
    href: "/services#ecommerce",
  },
] as const;

const TECH_CATEGORIES = [
  {
    category: "Frontend & Interface",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "Figma"],
  },
  {
    category: "Backend & APIs",
    tools: ["Node.js", "Python", "FastAPI", "NestJS", "Java", "Spring Boot"],
  },
  {
    category: "Data & Infrastructure",
    tools: ["PostgreSQL", "Neon", "Supabase", "Redis", "MongoDB", "Docker", "AWS", "Vercel", "Cloudflare"],
  },
  {
    category: "AI & Automation",
    tools: ["OpenAI", "Claude", "Custom Workflows"],
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* 01 · About Hero */}
      <section className="bg-hero-gradient relative w-full page-hero-pad text-white">
        <div className="site-container">
          <div className="max-w-4xl">
          <p className="editorial-kicker text-aqua-splash">
            About Archex Craft
          </p>
          <h1 className="mt-4 text-[40px] font-bold leading-[1.05] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[68px]">
            Small details.{" "}
            <span className="text-aqua-splash">Solid engineering.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] font-medium leading-[1.55] text-white/90 sm:text-[20px]">
            An independent software development studio building websites,
            applications, and custom software for real-world needs.
          </p>
          <p className="mt-4 max-w-2xl text-[16px] font-normal leading-[1.7] text-white/75 sm:text-[17px]">
            We work directly with the people building your product, keeping
            communication clear, pricing transparent, and code ownership
            entirely yours.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn-primary group">
              <span>Start a Conversation</span>
              <ArrowUpRight
                className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-midnight-teal/70 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-aqua-splash/60 hover:bg-midnight-teal"
            >
              <span>Explore Our Services</span>
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/12 pt-6 text-[13px] font-medium text-white/75">
            {TRUST_POINTS.map((point) => (
              <span key={point} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-aqua-splash"
                />
                <span>{point}</span>
              </span>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* 02 · Our Story */}
      <section className="relative w-full bg-soft-white section-pad text-midnight-teal">
        <div aria-hidden="true" className="section-top-accent" />

        <div className="site-container">
          <div className="editorial-index-bar">
            <span className="text-ocean-teal">Our story</span>
            <span className="text-slate-muted">
              Independent studio · West Bengal, India
            </span>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <Reveal className="space-y-5 lg:col-span-7">
              <h2 className="editorial-heading text-midnight-teal">
                Why Archex Craft{" "}
                <span className="text-coral-gradient">exists.</span>
              </h2>
              <p className="text-[19px] font-medium leading-[1.45] text-midnight-teal/90">
                Good technology starts with understanding the problem.
              </p>
              <p className="text-[16px] leading-[1.72] text-dark-surface/85 sm:text-[17px]">
                We believe building software should be a clear and collaborative
                experience. Businesses deserve more than a website that simply
                looks good or software that only works on paper.
              </p>
              <p className="text-[16px] leading-[1.72] text-dark-surface/85 sm:text-[17px]">
                Archex Craft brings ideas to life through thoughtful design and
                solid engineering. We focus on understanding what needs to be
                built, making considered technical decisions, and creating
                digital products that are useful, reliable, and built around the
                people who use them.
              </p>

              <blockquote className="border-l-2 border-aqua-splash pl-5 pt-1 text-[17px] font-semibold leading-[1.5] text-midnight-teal">
                We don&apos;t just care about getting things built. We care about
                getting them built right.
              </blockquote>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-[24px] border border-mist-border bg-white p-7 shadow-[0_18px_44px_rgba(20,11,28,0.05)] sm:p-9">
                <div className="flex items-center justify-between border-b border-mist-border pb-4">
                  <span className="editorial-overline text-ocean-teal">
                    Studio Practice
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

                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="editorial-overline text-slate-muted">
                      Model
                    </dt>
                    <dd className="mt-1 text-[16px] font-semibold text-midnight-teal">
                      Direct with the engineers
                    </dd>
                    <p className="mt-1 text-[14px] text-slate-muted">
                      No account-manager layers or telephone games between your
                      idea and the code.
                    </p>
                  </div>
                  <div className="border-t border-mist-border pt-5">
                    <dt className="editorial-overline text-slate-muted">
                      Focus
                    </dt>
                    <dd className="mt-1 text-[16px] font-semibold text-midnight-teal">
                      Purpose-built digital products
                    </dd>
                    <p className="mt-1 text-[14px] text-slate-muted">
                      Websites, web apps, internal software, AI workflows,
                      mobile apps, and e-commerce.
                    </p>
                  </div>
                  <div className="border-t border-mist-border pt-5">
                    <dt className="editorial-overline text-slate-muted">
                      Ownership
                    </dt>
                    <dd className="mt-1 text-[16px] font-semibold text-midnight-teal">
                      100% yours upon delivery
                    </dd>
                    <p className="mt-1 text-[14px] text-slate-muted">
                      Clean repositories, agreed documentation, and zero
                      vendor lock-in.
                    </p>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 · What We Believe (Numbered Editorial Rows — No Cards) */}
      <section className="relative w-full bg-ice-mist section-pad text-midnight-teal">
        <div aria-hidden="true" className="section-top-accent opacity-50" />

        <div className="site-container">
          <div className="editorial-index-bar">
            <span className="text-ocean-teal">What we believe</span>
            <span className="text-slate-muted">Four guiding principles</span>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="editorial-heading text-midnight-teal">
                Four principles behind{" "}
                <span className="text-coral-gradient">everything we build.</span>
              </h2>
            </div>
            <p className="text-[16px] leading-[1.65] text-dark-surface/80 lg:col-span-5">
              The thinking and standards that guide our work, from the first
              conversation to the final handover.
            </p>
          </div>

          <div className="mt-12 divide-y divide-mist-border border-y border-mist-border">
            {STUDIO_VALUES.map((val) => (
              <div
                key={val.number}
                className="grid gap-4 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-8"
              >
                <span className="font-display text-[28px] font-bold tracking-[-0.02em] text-aqua-splash sm:col-span-2 sm:text-[34px]">
                  {val.number}
                </span>
                <h3 className="text-[21px] font-bold tracking-[-0.01em] text-midnight-teal sm:col-span-4 sm:text-[23px]">
                  {val.title}
                </h3>
                <p className="text-[15.5px] leading-[1.68] text-dark-surface/85 sm:col-span-6">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · How We Work (Horizontal 4-Stage Timeline on Desktop, Vertical on Mobile) */}
      <section className="relative w-full bg-soft-white section-pad text-midnight-teal">
        <div aria-hidden="true" className="section-top-accent" />

        <div className="site-container">
          <div className="editorial-index-bar">
            <span className="text-ocean-teal">How we work</span>
            <span className="text-slate-muted">Four-stage delivery</span>
          </div>

          <div className="mt-12 max-w-3xl">
            <h2 className="editorial-heading text-midnight-teal">
              From first conversation{" "}
              <span className="text-coral-gradient">to finished product.</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-dark-surface/80 sm:text-[17px]">
              A straightforward approach that keeps you involved and informed
              throughout the project.
            </p>
          </div>

          {/* Connected Timeline */}
          <div className="relative mt-14 grid gap-8 border-l-2 border-mist-border pl-6 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pt-8">
            {PROCESS_TIMELINE.map((step) => (
              <div key={step.number} className="relative">
                {/* Timeline node marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-aqua-splash bg-soft-white lg:-top-[39px] lg:left-0"
                />
                <p className="editorial-overline text-ocean-teal">
                  Step {step.number}
                </p>
                <h3 className="mt-2 text-[22px] font-bold tracking-[-0.015em] text-midnight-teal">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-dark-surface/85">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 & 07 · What We Build + Technology We Use (Compact Studio Overview) */}
      <section className="relative w-full bg-ice-mist section-pad text-midnight-teal">
        <div aria-hidden="true" className="section-top-accent opacity-50" />

        <div className="site-container grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Services Summary */}
          <div className="lg:col-span-6">
            <p className="editorial-kicker text-ocean-teal">What we build</p>
            <h2 className="mt-3 text-[28px] font-bold leading-[1.14] tracking-[-0.02em] text-midnight-teal sm:text-[34px]">
              Ideas take different forms. We build them.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-dark-surface/80">
              From straightforward websites to custom-built software, we create
              digital solutions around what you need.
            </p>

            <div className="mt-8 divide-y divide-mist-border border-y border-mist-border">
              {SERVICE_AREAS.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group flex items-start justify-between gap-4 py-4 transition-colors"
                >
                  <div>
                    <h3 className="text-[17px] font-semibold text-midnight-teal transition-colors group-hover:text-ocean-teal">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-slate-muted">
                      {service.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-slate-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-aqua-splash"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Technology We Use */}
          <div className="lg:col-span-6">
            <p className="editorial-kicker text-ocean-teal">Our technology</p>
            <h2 className="mt-3 text-[28px] font-bold leading-[1.14] tracking-[-0.02em] text-midnight-teal sm:text-[34px]">
              The right tools for the right job.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-dark-surface/80">
              We choose technologies based on the needs of each project, with an
              emphasis on maintainability, performance, and long-term usefulness.
            </p>

            <div className="mt-8 space-y-6 rounded-[22px] border border-mist-border bg-white/85 p-6 sm:p-8">
              {TECH_CATEGORIES.map((group) => (
                <div key={group.category}>
                  <p className="editorial-overline text-slate-muted">
                    {group.category}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-mist-border bg-soft-white px-3 py-1 text-[13px] font-medium text-midnight-teal"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 · The People Behind the Work */}
      <section className="relative w-full bg-soft-white section-pad text-midnight-teal">
        <div aria-hidden="true" className="section-top-accent" />

        <div className="site-container grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <p className="editorial-kicker text-ocean-teal">
              The people behind the work
            </p>
            <h2 className="mt-3 text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-midnight-teal sm:text-[38px]">
              Built by people who{" "}
              <span className="text-coral-gradient">care about the details.</span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.68] text-dark-surface/80">
              Get to know who is responsible for the thinking, design, and
              engineering behind Archex Craft.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-mist-border bg-white p-7 shadow-[0_14px_36px_rgba(20,11,28,0.04)] sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-mist-border pb-4">
                <div>
                  <h3 className="text-[22px] font-bold text-midnight-teal">
                    Kaif
                  </h3>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-ocean-teal">
                    Founder &amp; Lead Engineer · Archex Craft
                  </p>
                </div>
                <span className="text-[12px] font-medium text-slate-muted">
                  West Bengal, India
                </span>
              </div>
              <p className="mt-5 text-[15.5px] leading-[1.72] text-dark-surface/85">
                Archex Craft is an independently operated practice managed
                directly by Kaif. From initial architecture and interface
                decisions to writing production code and handling final
                handover, projects are built with direct accountability rather
                than passed down a chain of intermediaries.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-mist-border pt-5">
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-muted">
                  Founder Contact:
                </span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-mist-border bg-soft-white px-4 py-1.5 text-[14px] font-semibold text-midnight-teal transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10 hover:text-ocean-teal"
                >
                  <MessageCircle className="h-4 w-4 text-[#128C7E]" aria-hidden="true" />
                  <span>WhatsApp: {WHATSAPP_NUMBER}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09 · Final CTA */}
      <section className="bg-hero-gradient relative overflow-hidden section-pad text-white">
        <div aria-hidden="true" className="section-top-accent opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-12 h-80 w-80 rounded-full bg-aqua-splash/15 blur-3xl"
        />
        <div className="site-container relative grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="editorial-kicker text-aqua-splash">
              Have something in mind?
            </p>
            <h2 className="editorial-heading mt-4 text-white">
              Let&apos;s build{" "}
              <span className="text-aqua-splash">something worthwhile.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[17px] font-normal leading-[1.65] text-white/80 sm:text-[18px]">
              Have a website, application, or custom software idea? Tell us what
              you&apos;re thinking. Let&apos;s discuss what it takes to bring it
              to life.
            </p>
          </Reveal>

          <Reveal
            delay={0.08}
            className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end"
          >
            <Link href="/contact" className="btn-primary group">
              <span>Start a Project</span>
              <ArrowUpRight
                className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-midnight-teal/70 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-aqua-splash/60 hover:bg-midnight-teal"
            >
              <span>Explore Our Services</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
