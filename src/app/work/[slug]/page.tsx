import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageHero, Section } from "@/components/layout/PageLayout";
import { CONCEPTS, getConceptBySlug } from "@/data/concepts";

export function generateStaticParams() {
  return CONCEPTS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);
  if (!concept) {
    return { title: "Concept Not Found" };
  }
  return {
    title: `${concept.name} — Concept`,
    description: concept.shortDescription,
  };
}

export default async function ConceptDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);

  if (!concept) {
    notFound();
  }

  return (
    <>
      {/* Project Overview Hero */}
      <PageHero>
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/75 transition-colors hover:text-aqua-splash"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to all concepts</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-aqua-splash/40 bg-aqua-splash/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-aqua-splash">
            {concept.status}
          </span>
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/65">
            {concept.number} · {concept.categoryDetail}
          </span>
        </div>

        <h1 className="mt-4 max-w-4xl text-[36px] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-[50px] lg:text-[60px]">
          {concept.name}
        </h1>

        <p className="mt-5 max-w-2xl text-[17px] leading-[1.68] text-white/80 sm:text-[18px]">
          {concept.shortDescription}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={concept.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group"
          >
            <span>Open Live Concept</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <Link
            href={`/contact?need=${encodeURIComponent(concept.enquiryNeed)}`}
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-midnight-teal/70 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-aqua-splash/60 hover:bg-midnight-teal"
          >
            <span>Discuss a similar project</span>
          </Link>
        </div>
      </PageHero>

      {/* Visual Showcase */}
      <Section tone="soft-white" compact>
        <div className="overflow-hidden rounded-2xl border border-mist-border bg-white shadow-[0_18px_48px_rgba(20,11,28,0.08)]">
          <div className="relative aspect-[16/10] w-full bg-ice-mist">
            <Image
              src={concept.image}
              alt={concept.imageAlt}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1280px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </Section>

      {/* Introduction, The Idea & The Approach */}
      <Section tone="soft-white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <p className="editorial-kicker text-ocean-teal">Introduction</p>
              <p className="mt-3 text-[16.5px] leading-[1.72] text-dark-surface/85">
                {concept.introduction}
              </p>
            </div>

            <div className="border-t border-mist-border pt-7">
              <p className="editorial-kicker text-ocean-teal">
                The Idea (Concept Brief)
              </p>
              <p className="mt-3 text-[16px] leading-[1.72] text-dark-surface/85">
                {concept.theIdea}
              </p>
            </div>

            <div className="border-t border-mist-border pt-7">
              <p className="editorial-kicker text-ocean-teal">The Approach</p>
              <ul className="mt-4 space-y-3 text-[15.5px] leading-[1.68] text-dark-surface/85">
                {concept.theApproach.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-mist-border pt-7">
              <p className="editorial-kicker text-ocean-teal">Learnings</p>
              <ul className="mt-4 space-y-3 text-[15.5px] leading-[1.68] text-dark-surface/85">
                {concept.learnings.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ocean-teal"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Features, Tech & Current Status */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-mist-border bg-white p-6 shadow-[0_12px_32px_rgba(20,11,28,0.04)]">
              <p className="editorial-overline text-ocean-teal">
                Current status
              </p>
              <p className="mt-2 text-[18px] font-bold text-midnight-teal">
                {concept.status}
              </p>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-dark-surface/80">
                {concept.statusNote}
              </p>
            </div>

            <div className="rounded-2xl border border-mist-border bg-white p-6 shadow-[0_12px_32px_rgba(20,11,28,0.04)]">
              <p className="editorial-overline text-ocean-teal">
                Features implemented
              </p>
              <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.6] text-dark-surface/85">
                {concept.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-ocean-teal"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-mist-border bg-white p-6 shadow-[0_12px_32px_rgba(20,11,28,0.04)]">
              <p className="editorial-overline text-ocean-teal">
                Technical implementation
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {concept.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-ice-mist px-2.5 py-1 text-[12px] font-medium text-ocean-teal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.6] text-dark-surface/85">
                {concept.technicalImplementation.map((techNote) => (
                  <li key={techNote} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua-splash"
                    />
                    <span>{techNote}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      {/* Next Step CTA */}
      <Section
        tone="hero"
        accentOpacity="soft"
        containerClassName="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
      >
        <div className="max-w-2xl">
          <p className="editorial-kicker text-aqua-splash">Next step</p>
          <h2 className="editorial-heading mt-3 text-white">
            Want something similar{" "}
            <span className="text-aqua-splash">built for your business?</span>
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-white/80">
            Tell us what you&apos;re working on and we&apos;ll map out a clear
            scope and timeline.
          </p>
        </div>

        <Link
          href={`/contact?need=${encodeURIComponent(concept.enquiryNeed)}`}
          className="btn-primary group shrink-0"
        >
          <span>Discuss a similar project</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </Section>
    </>
  );
}
