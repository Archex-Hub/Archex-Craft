"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const CRAFT_LAYERS = [
  {
    index: "01",
    tag: "01 / THINK",
    stageName: "Think",
    stageSubtitle: "Discovery & Architecture",
    deliverables: ["Problem Scope", "System Map"],
    output: "Clear technical direction before code",
    title: "Understand the idea.",
    description: "Know what needs solving before choosing how to build it.",
  },
  {
    index: "02",
    tag: "02 / REFINE",
    stageName: "Refine",
    stageSubtitle: "Design & Prototyping",
    deliverables: ["UX Flows", "Visual Craft"],
    output: "Considered details and edge cases",
    title: "Think through the details.",
    description: "Make considered decisions at every stage.",
  },
  {
    index: "03",
    tag: "03 / BUILD",
    stageName: "Build",
    stageSubtitle: "Engineering & Launch",
    deliverables: ["Clean Code", "Production QA"],
    output: "Dependable software built to last",
    title: "Build with purpose.",
    description: "Create something useful, dependable, and made to last.",
  },
] as const;

export function AboutStudioSection() {
  const [activeLayer, setActiveLayer] = useState(0);

  const handleNextStep = () => {
    setActiveLayer((prev) => (prev + 1) % CRAFT_LAYERS.length);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveLayer((prev) => (prev + 1) % CRAFT_LAYERS.length);
      }
    }, 3600);

    return () => window.clearInterval(timer);
  }, [activeLayer]);

  return (
    <section className="relative w-full bg-ice-mist py-7 text-midnight-teal sm:py-8 lg:py-9">
      {/* Subtle Coral-to-Crimson accent line at top edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-ocean-teal via-aqua-splash to-transparent opacity-50"
      />

      <div className="w-full px-2 sm:px-6 lg:px-16 xl:px-12">
        {/* Top Editorial Index Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-mist-border pb-5 text-[12px] font-semibold uppercase tracking-[0.16em]">
          <span className="text-ocean-teal">Behind the build</span>
          <Link
            href="/about"
            className="group inline-flex items-center gap-1.5 text-midnight-teal/70 transition-colors hover:text-ocean-teal"
          >
            <span>Meet Archex Craft</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Asymmetric 12-Column Editorial + Interactive Sculpture Split */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left: Interactive Editorial Workflow Pipeline */}
          <div className="lg:col-span-6">
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-[24px] border border-mist-border bg-gradient-to-br from-white via-soft-white to-ice-mist/70 p-5 shadow-[0_18px_44px_rgba(20,11,28,0.05)] sm:p-8">
              {/* Subtle architectural inset frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-[18px] border border-dashed border-midnight-teal/10"
              />

              {/* Workflow Header Bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-mist-border/80 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-aqua-splash" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-midnight-teal">
                    Studio Workflow
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleNextStep}
                  aria-label="Show next workflow step"
                  className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-mist-border bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ocean-teal transition-colors hover:border-aqua-splash hover:bg-aqua-splash hover:text-white"
                >
                  <span>Stage {CRAFT_LAYERS[activeLayer].index} / 03</span>
                  <ArrowRight
                    className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Connected Workflow Nodes */}
              <div className="relative z-10 my-6 flex flex-col">
                {CRAFT_LAYERS.map((layer, idx) => {
                  const isActive = activeLayer === idx;
                  const isPassed = idx < activeLayer;
                  const isLast = idx === CRAFT_LAYERS.length - 1;

                  return (
                    <div key={layer.index} className="relative flex flex-col">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveLayer((prev) =>
                            prev === idx ? (prev + 1) % CRAFT_LAYERS.length : idx
                          )
                        }
                        aria-pressed={isActive}
                        className={`group relative flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 sm:items-center sm:p-4.5 ${
                          isActive
                            ? "border-aqua-splash/60 bg-white shadow-[0_12px_30px_rgba(217,56,72,0.08)]"
                            : "border-mist-border/80 bg-white/70 hover:border-aqua-splash/35 hover:bg-white"
                        }`}
                      >
                        {/* Node Circle */}
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-[12px] font-bold tracking-[0.08em] transition-colors duration-300 ${
                            isActive
                              ? "border-aqua-splash bg-aqua-splash text-white shadow-[0_4px_14px_rgba(255,90,61,0.35)]"
                              : isPassed
                                ? "border-midnight-teal/30 bg-midnight-teal text-white"
                                : "border-mist-border bg-soft-white text-midnight-teal group-hover:border-aqua-splash/50"
                          }`}
                        >
                          {layer.index}
                        </div>

                        {/* Stage Details */}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <span
                              className={`font-display text-[17px] font-bold tracking-[-0.01em] transition-colors duration-200 ${
                                isActive ? "text-midnight-teal" : "text-midnight-teal/85"
                              }`}
                            >
                              {layer.stageName}
                            </span>
                            <span className="text-[12px] font-medium text-slate-muted">
                              — {layer.stageSubtitle}
                            </span>
                          </div>

                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {layer.deliverables.map((item) => (
                              <span
                                key={item}
                                className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors duration-200 ${
                                  isActive
                                    ? "bg-ice-mist text-ocean-teal"
                                    : "bg-soft-white text-slate-muted"
                                }`}
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Active Status Indicator */}
                        <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
                          <span
                            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                              isActive
                                ? "bg-aqua-splash"
                                : isPassed
                                  ? "bg-midnight-teal/40"
                                  : "bg-mist-border"
                            }`}
                          />
                        </div>
                      </button>

                      {/* Directional Connector Between Nodes */}
                      {!isLast && (
                        <div
                          aria-hidden="true"
                          className="relative flex h-6 items-center pl-9"
                        >
                          <div
                            className={`h-full w-[2px] transition-colors duration-300 ${
                              idx < activeLayer ? "bg-aqua-splash" : "bg-mist-border"
                            }`}
                          />
                          <svg
                            viewBox="0 0 12 12"
                            fill="none"
                            className={`ml-3 h-3 w-3 transition-colors duration-300 ${
                              idx < activeLayer ? "text-aqua-splash" : "text-slate-muted/50"
                            }`}
                          >
                            <path
                              d="M6 2v8m0 0-3-3m3 3 3-3"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Workflow Output Footer */}
              <div className="relative z-10 flex items-center justify-between gap-3 rounded-xl border border-mist-border/80 bg-white/85 px-4 py-3">
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-ocean-teal">
                    Output
                  </span>
                  <span className="block truncate text-[13px] font-medium text-midnight-teal">
                    {CRAFT_LAYERS[activeLayer].output}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-mist-border bg-soft-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-midnight-teal transition-colors hover:border-aqua-splash hover:bg-aqua-splash hover:text-white"
                >
                  <span>Next step</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Editorial Story + Synced 3 Principles */}
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-muted">
              Our studio philosophy
            </p>

            <h2 className="mt-4 text-[36px] font-bold leading-[1.08] tracking-[-0.025em] text-midnight-teal sm:text-[48px] lg:text-[52px]">
              Good software starts{" "}
              <span className="bg-gradient-to-r from-ocean-teal to-aqua-splash bg-clip-text text-transparent">
                with understanding.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-[16px] font-normal leading-[1.65] text-dark-surface/85 sm:text-[17px]">
              Before anything gets built, there&apos;s a problem to understand, an idea
              to explore, and a better way to make something work. That&apos;s where we
              begin.
            </p>

            {/* Interactive Editorial Principles List (syncs with SVG layers) */}
            <div className="mt-8 divide-y divide-mist-border border-y border-mist-border">
              {CRAFT_LAYERS.map((layer, idx) => {
                const isActive = activeLayer === idx;
                return (
                  <button
                    key={layer.index}
                    type="button"
                    onClick={() =>
                      setActiveLayer((prev) =>
                        prev === idx ? (prev + 1) % CRAFT_LAYERS.length : idx
                      )
                    }
                    className="group flex w-full cursor-pointer items-start gap-4 py-4 text-left transition-colors"
                  >
                    <span
                      className={`mt-1 w-14 shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${isActive ? "text-aqua-splash" : "text-slate-muted"
                        }`}
                    >
                      {layer.index}
                    </span>
                    <div
                      className={`border-l-2 pl-4 transition-colors duration-200 ${isActive
                        ? "border-aqua-splash"
                        : "border-transparent group-hover:border-mist-border"
                        }`}
                    >
                      <h3 className="text-[18px] font-semibold text-midnight-teal">
                        {layer.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-slate-muted">
                        {layer.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
