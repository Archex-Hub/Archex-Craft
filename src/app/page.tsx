import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeroInteractiveStage } from "@/components/HeroInteractiveStage";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { PromiseSection } from "@/components/PromiseSection";
import { TechStackMarquee } from "@/components/TechStackMarquee";
import { ServicesHoverDeck } from "@/components/ServicesHoverDeck";
import { SelectedConceptsSection } from "@/components/SelectedConceptsSection";
import { AboutStudioSection } from "@/components/AboutStudioSection";
import { PricingPreview } from "@/components/PricingPreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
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

      <PricingPreview />

      {/* 03b · Selected Concepts (3 featured Concept builds) */}
      <SelectedConceptsSection />

      {/* 04 · About (Behind the Build + Anatomy of Craft hybrid) */}
      <AboutStudioSection />

      {/* 05 · FAQ (Soft White, full-width 12-col split) */}
      <section className="relative overflow-x-clip bg-soft-white py-6 text-midnight-teal sm:py-16">
        <div aria-hidden="true" className="section-top-accent" />

        <div className="site-container">
          <div className="editorial-index-bar">
            <span className="text-ocean-teal">Frequently asked</span>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 text-midnight-teal/70 transition-colors hover:text-ocean-teal"
            >
              <span>Ask us directly</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="min-w-0 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="editorial-kicker text-slate-muted">
                Common questions
              </p>
              <h2 className="editorial-heading mt-4 text-midnight-teal">
                A few things you{" "}
                <span className="text-coral-gradient">might want to know.</span>
              </h2>
            </Reveal>

            <div className="min-w-0 lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 06 · Final CTA (Dark Gradient, full-width asymmetric band) */}
      <section className="bg-hero-gradient relative overflow-hidden py-6 text-white sm:py-16">
        <div aria-hidden="true" className="section-top-accent opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-12 h-80 w-80 rounded-full bg-aqua-splash/15 blur-3xl"
        />
        <div className="site-container relative grid items-center gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="editorial-kicker text-aqua-splash">
              Start a project
            </p>
            <h2 className="editorial-heading mt-4 text-white">
              Have an idea?{" "}
              <span className="text-aqua-splash">Let&apos;s build it.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[17px] font-normal leading-[1.65] text-white/80 sm:text-[18px]">
              Tell us what you need. We&apos;ll help you figure out the next step.
            </p>
          </Reveal>

          <Reveal
            delay={0.08}
            className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end"
          >
            <Link href="/contact" className="btn-primary group">
              <span>Start a Conversation</span>
              <ArrowUpRight
                className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

      <FloatingWhatsApp />
    </>
  );
}
