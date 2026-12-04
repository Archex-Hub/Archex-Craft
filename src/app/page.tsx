import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroInteractiveStage } from "@/components/HeroInteractiveStage";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { PromiseSection } from "@/components/PromiseSection";
import { TechStackMarquee } from "@/components/TechStackMarquee";
import { ServicesHoverDeck } from "@/components/ServicesHoverDeck";
import { AboutStudioSection } from "@/components/AboutStudioSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/motion/Reveal";
import { CONTACT_EMAIL } from "@/data/site-content";

export default function HomePage() {
  return (
    <>
      {/* 01 · Hero (Interactive kinetic spotlight & capability stage) */}
      <HeroInteractiveStage />

      {/* Services Marquee (Above Introduction) */}
      <ServicesMarquee />

      {/* 02 · Why Archex Craft (Hybrid Promise + Tactile Card Placement) */}
      <PromiseSection />

      {/* Tech Stack Marquee */}
      <TechStackMarquee />

      {/* 03 · Services (5-card horizontal expanding hover deck) */}
      <ServicesHoverDeck />

      {/* 04 · About (Behind the Build + Anatomy of Craft hybrid) */}
      <AboutStudioSection />

      {/* 05 · FAQ (Soft White, full-width 12-col split) */}
      <section className="bg-soft-white py-20 text-midnight-teal sm:py-28">
        <div className="grid w-full gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16 xl:px-20">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-medium text-ocean-teal">07 · FAQ</p>
            <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-[-0.015em] text-midnight-teal sm:text-[42px]">
              A few things you might want to know.
            </h2>
          </Reveal>

          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 06 · Final CTA (Dark Gradient, full-width asymmetric band) */}
      <section className="bg-hero-gradient relative overflow-hidden py-24 text-white sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-12 h-80 w-80 rounded-full bg-aqua-splash/15 blur-3xl"
        />
        <div className="relative grid w-full items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:px-16 xl:px-20">
          <Reveal className="lg:col-span-7">
            <h2 className="mt-4 text-[36px] font-semibold leading-[1.12] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[52px]">
              Have an idea? Let&apos;s build it.
            </h2>
            <p className="mt-4 max-w-xl text-[17px] font-normal leading-[1.65] text-white/80 sm:text-[18px]">
              Tell us what you need. We&apos;ll help you figure out the next step.
            </p>
          </Reveal>

          <Reveal
            delay={0.08}
            className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-cta-gradient px-5 py-2.5 text-[14px] font-semibold text-white shadow-lg shadow-black/20 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight
                className="h-4 w-4 text-aqua-splash transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <p className="text-[15px] font-normal text-white/75">
              Or email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-aqua-splash underline underline-offset-4 hover:text-white"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
