import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, Section } from "@/components/layout/PageLayout";
import { WorkShowcase } from "@/components/WorkShowcase";

export const metadata: Metadata = {
  title: "Work — Selected Concepts & Independent Builds",
  description:
    "Explore a collection of digital concepts, prototypes, and Concept software builds by Archex Craft.",
};

export default function WorkPage() {
  return (
    <>
      {/* 01 · Introduction */}
      <PageHero>
        <div className="max-w-4xl">
          <p className="editorial-kicker text-aqua-splash">
            What we have Built
          </p>
          <h1 className="mt-4 text-[38px] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-[54px] lg:text-[64px]">
            Selected Concepts &amp;{" "}
            <span className="text-aqua-splash">Independent Builds.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] font-normal leading-[1.68] text-white/80 sm:text-[18px]">
            Explore a collection of digital concepts, prototypes, and
            Concept software projects built by Archex Craft.
          </p>
          <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#FFD1C7]">
            Websites · Applications · Software · AI · Automation
          </p>
        </div>
      </PageHero>

      {/* 02 & 03 · Category Filters + Project Collection */}
      <Section tone="soft-white">
        <div className="editorial-index-bar">
          <span className="text-ocean-teal">Projects we have</span>
          <span className="text-slate-muted">Concepts Built</span>
        </div>

        <div className="mt-10 max-w-3xl">
          <h2 className="editorial-heading text-midnight-teal">
            Built out of curiosity.{" "}
            <span className="text-coral-gradient">Designed with purpose.</span>
          </h2>
          <p className="mt-4 text-[16px] leading-[1.68] text-dark-surface/80 sm:text-[17px]">
            Concept projects exploring ideas, interfaces, and engineering
            possibilities.
          </p>
        </div>

        <WorkShowcase />
      </Section>

      {/* 04 · Closing CTA */}
      <Section
        tone="hero"
        accentOpacity="soft"
        containerClassName="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
      >
        <div className="max-w-2xl">
          <p className="editorial-kicker text-aqua-splash">Next step</p>
          <h2 className="editorial-heading mt-3 text-white">
            Have an idea{" "}
            <span className="text-aqua-splash">of your own?</span>
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-white/80 sm:text-[18px]">
            Let&apos;s explore what we can build together.
          </p>
        </div>

        <Link href="/contact" className="btn-primary group shrink-0">
          <span>Discuss a project</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </Section>
    </>
  );
}
