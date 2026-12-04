"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDown, Move3d, X } from "lucide-react";

const HeroPrismaticAtlas = dynamic(
  () => import("@/components/HeroPrismaticAtlas").then((mod) => mod.HeroPrismaticAtlas),
  { ssr: false }
);

const CORE_PILLARS = [
  "Websites",
  "Web Apps",
  "Custom Software",
  "AI & Automation",
  "Mobile Apps",
  "E-commerce",
] as const;

export function HeroInteractiveStage() {
  const [interactive3D, setInteractive3D] = useState(false);

  useEffect(() => {
    if (!interactive3D) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInteractive3D(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [interactive3D]);

  return (
    <section className="bg-hero-gradient relative flex min-h-[92vh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-20 text-center text-white sm:px-8 sm:pt-36 sm:pb-24 lg:px-12">
      {/* 1. Architectural Light Curtain & Material Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Left gallery plum light & vertical shadow band */}
        <div className="absolute -top-20 -left-32 h-[120%] w-[42%] bg-gradient-to-r from-[#531E5C]/35 via-[#2D143B]/15 to-transparent blur-2xl" />
        <div className="absolute inset-y-0 left-[14%] w-24 bg-gradient-to-r from-black/25 to-transparent blur-xl" />

        {/* Right gallery warm wine-coral ambient wash */}
        <div className="absolute -top-10 -right-28 h-[115%] w-[44%] bg-gradient-to-l from-[#9B2C3E]/32 via-[#5B1D40]/15 to-transparent blur-2xl" />
        <div className="absolute inset-y-0 right-[14%] w-24 bg-gradient-to-l from-black/25 to-transparent blur-xl" />

        {/* Static tactile paper/material grain (zero animation cost) */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.04] mix-blend-soft-light">
          <filter id="hero-paper-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#hero-paper-grain)" />
        </svg>
      </div>

      {/* 2. Oversized Cropped Typographic Ghost (Left Flank, xl+) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden items-center overflow-hidden select-none [mask-image:linear-gradient(to_right,black_35%,transparent_95%)] xl:flex"
      >
        <span className="-ml-6 rotate-180 font-bold leading-none tracking-[-0.04em] text-white/[0.045] [writing-mode:vertical-rl] text-[clamp(110px,12vw,210px)]">
          CRAF<span className="inline-block pt-[0.09em]">T</span>
        </span>
      </div>

      {/* 3. Single Peripheral Sculptural Ribbon Fragment (Right Flank, xl+) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 640"
        fill="none"
        className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-[72vh] w-56 -translate-y-1/2 opacity-30 xl:block"
      >
        <defs>
          <linearGradient id="flank-sculpture" x1="260" y1="40" x2="40" y2="600" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF7A59" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#6D286B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#140B1C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M270 20C185 120 110 215 138 330C162 430 220 495 140 620"
          stroke="url(#flank-sculpture)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M275 80C205 170 155 255 182 355C204 438 242 505 185 605"
          stroke="#FFD3C8"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>

      {/* 4. Editorial Marginalia (Outer Corners, lg+) */}


      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-8 z-10 hidden text-right text-[10px] font-medium uppercase tracking-[0.18em] text-white/45 lg:block xl:right-12"
      >
        <p>Built With Intention</p>
        <p className="mt-0.5 text-white/30">Direct With Engineers</p>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-8 z-10 hidden items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-white/35 lg:flex xl:left-12"
      >
        <span className="rotate-180 [writing-mode:vertical-rl]">01 — 06</span>
        <span className="h-8 w-px bg-white/15" />
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none absolute right-8 bottom-10 z-10 hidden text-right text-[10px] font-medium uppercase tracking-[0.18em] text-white/35 lg:block xl:right-12"
      >
        Surface 01 / Aubergine · Coral
      </p>

      {/* Interactive Prismatic Atlas + Connected Core */}
      <HeroPrismaticAtlas interactive={interactive3D} />

      {/* Soft readability scrim between 3D globe and foreground copy */}
      {!interactive3D && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(ellipse_65%_55%_at_50%_48%,rgba(18,9,24,0.52)_0%,transparent_100%)]"
        />
      )}

      {/* Centerpiece Statement + CTAs */}
      <div
        className={`relative z-10 flex w-full flex-col items-center transition-opacity duration-300 ${interactive3D ? "pointer-events-none opacity-35" : "opacity-100"
          }`}
      >
        <h1 className="mt-7 w-full text-[40px] font-bold leading-[1.04] tracking-[-0.025em] text-white drop-shadow-[0_6px_28px_rgba(12,4,18,0.65)] sm:text-[60px] lg:text-[78px] xl:text-[88px]">
          Websites, apps &amp; custom software.{" "}
          <span className="bg-gradient-to-r from-[#FF7A59] via-[#FF9E8D] to-white bg-clip-text text-transparent">
            We&apos;ve got you covered.
          </span>
        </h1>

        <p className="mt-6 w-full text-[17px] font-normal leading-[1.65] text-white/90 drop-shadow-[0_2px_12px_rgba(12,4,18,0.6)] sm:text-[19px] lg:text-[21px]">
          Built directly with the engineers—clear pricing, fast delivery, and 100%
          ownership.
        </p>

        {/* Crisp capability strip */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[14px] font-medium text-[#FFB8A8] sm:text-[15px]">
          {CORE_PILLARS.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-3">
              <span>{item}</span>
              {idx < CORE_PILLARS.length - 1 && (
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Unmistakable CTA Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-cta-gradient px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_10px_28px_rgba(255,90,61,0.32)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span>Start a Project</span>
          </Link>

          <a
            href="#services"
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-midnight-teal/80 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-aqua-splash/60 hover:bg-midnight-teal"
          >
            <span>Explore Services</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-aqua-splash transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Bottom 3D Interactivity Toggle & Scroll Cue */}
      <div className="relative z-30 mt-14 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-white/80 sm:mt-16">
        <button
          type="button"
          aria-pressed={interactive3D}
          onClick={() => setInteractive3D((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] transition-all duration-200 ${interactive3D
            ? "border-aqua-splash bg-aqua-splash text-midnight-teal shadow-[0_0_24px_rgba(255,90,61,0.45)]"
            : "border-white/20 bg-midnight-teal/85 text-white/85 hover:border-aqua-splash/60 hover:text-white"
            }`}
        >
          {interactive3D ? (
            <>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Exit 3D Mode (Drag / Click Active)</span>
            </>
          ) : (
            <>
              <Move3d className="h-3.5 w-3.5 text-aqua-splash" aria-hidden="true" />
              <span>Interact with 3D</span>
            </>
          )}
        </button>

        <a
          href="#services"
          className="inline-flex items-center gap-1.5 tracking-[0.12em] uppercase transition-colors hover:text-white"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 text-aqua-splash" aria-hidden="true" />
        </a>
      </div>
    </section >
  );
}
