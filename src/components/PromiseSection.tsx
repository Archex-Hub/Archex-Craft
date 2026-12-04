import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HairlineRule, Reveal } from "@/components/motion/Reveal";

const PROMISES = [
  {
    value: "100%",
    oversized: true,
    title: "Code ownership",
    description: "Your code. Your product. Your ownership.",
  },
  {
    value: "0",
    oversized: false,
    title: "Hidden charges",
    description: "Clear scope and agreed pricing.",
  },
  {
    value: "1:1",
    oversized: false,
    title: "Direct collaboration",
    description: "Work directly with the people building it.",
  },
  {
    value: "24h",
    oversized: false,
    title: "Response commitment",
    description: "A reply within one business day.",
  },
] as const;

export function PromiseSection() {
  return (
    <section className="relative w-full bg-soft-white py-6 text-midnight-teal sm:py-8 lg:py-12">
      {/* Subtle Coral-to-Crimson accent line at top edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-ocean-teal via-aqua-splash to-transparent opacity-60"
      />

      <div className="w-full px-2 sm:px-4 lg:px-8 xl:px-12">
        {/* Top Editorial Index Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 text-[12px] font-semibold uppercase tracking-[0.16em]">
          <span className="text-ocean-teal">Why Archex Craft</span>
          <Link
            href="/about"
            className="group inline-flex items-center gap-1.5 text-midnight-teal/70 transition-colors hover:text-ocean-teal"
          >
            <span>The way we work</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <HairlineRule light className="mb-14 sm:mb-16" />

        {/* Asymmetric 12-Column Editorial Composition */}
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column: Statement, CTAs & Faceted Signature */}
          <Reveal className="flex h-full flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-muted">
                Built around your needs
              </p>

              <h2 className="mt-5 text-[38px] font-bold leading-[1.06] tracking-[-0.025em] text-midnight-teal sm:text-[50px] lg:text-[56px]">
                Less agency.{" "}
                <span className="bg-gradient-to-r from-ocean-teal to-aqua-splash bg-clip-text text-transparent">
                  More actual engineering.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-[16px] font-normal leading-[1.65] text-dark-surface/85 sm:text-[17px]">
                Work directly with the people building your product. Know what it
                costs. Own everything we build for you.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-cta-gradient px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href="#services"
                  className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-midnight-teal transition-colors hover:text-ocean-teal"
                >
                  <span>Explore what we build</span>
                  <ArrowDown
                    className="h-3.5 w-3.5 text-ocean-teal transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Signature Prismatic Reference + Editorial Caption */}
            <div className="mt-12 flex items-center gap-4 border-t border-mist-border pt-6 lg:mt-16">
              <svg
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
                className="h-9 w-9 shrink-0"
              >
                <polygon
                  points="20,3 37,33 3,33"
                  fill="#2D163D"
                  fillOpacity="0.12"
                  stroke="#D93848"
                  strokeWidth="1.2"
                />
                <polygon
                  points="20,3 37,33 20,23"
                  fill="#FF5A3D"
                  fillOpacity="0.22"
                />
                <line
                  x1="20"
                  y1="3"
                  x2="20"
                  y2="23"
                  stroke="#140B1C"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
                <line
                  x1="3"
                  y1="33"
                  x2="20"
                  y2="23"
                  stroke="#140B1C"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              </svg>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-midnight-teal/70">
                  Small details. Solid engineering.
                </p>
                <p className="mt-0.5 text-[12px] text-slate-muted">
                  What we build ↓
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Open Editorial Number Grid (no card boxes) */}
          <div className="grid grid-cols-1 border-t border-mist-border sm:grid-cols-2 lg:col-span-7">
            {PROMISES.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.07}
                className={`group flex flex-col justify-between border-b border-mist-border py-8 transition-colors sm:py-10 ${idx % 2 === 0 ? "sm:border-r sm:pr-8 lg:pr-10" : "sm:pl-8 lg:pl-10"
                  }`}
              >
                <div>
                  <span
                    className={`block bg-gradient-to-r from-ocean-teal via-aqua-splash to-[#FF845E] bg-clip-text font-bold leading-[0.95] tracking-[-0.035em] text-transparent transition-transform duration-300 ease-out group-hover:translate-x-1.5 ${item.oversized
                      ? "text-[76px] sm:text-[90px] lg:text-[104px]"
                      : "text-[68px] sm:text-[80px] lg:text-[90px]"
                      }`}
                  >
                    {item.value}
                  </span>

                  <span
                    aria-hidden="true"
                    className="mt-5 block h-[2px] w-8 bg-aqua-splash/60 transition-all duration-300 group-hover:w-16 group-hover:bg-aqua-splash"
                  />

                  <h3 className="mt-4 text-[19px] font-semibold leading-snug text-midnight-teal sm:text-[22px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-muted sm:text-[16px]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
