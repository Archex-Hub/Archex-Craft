"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  CONCEPTS,
  WORK_FILTERS,
  type ConceptCategory,
} from "@/data/concepts";

export function WorkShowcase() {
  const [activeFilter, setActiveFilter] = useState<
    "All Projects" | ConceptCategory
  >("All Projects");

  const filtered =
    activeFilter === "All Projects"
      ? CONCEPTS
      : CONCEPTS.filter((c) => c.category === activeFilter);

  return (
    <>
      {/* 02 · Category Filters */}
      <div className="mt-8 flex flex-wrap gap-2">
        {WORK_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                isActive
                  ? "border-midnight-teal bg-midnight-teal text-white"
                  : "border-mist-border bg-white text-midnight-teal hover:border-aqua-splash/60 hover:text-ocean-teal"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* 03 · Project Collection */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-mist-border bg-white/80 p-8 text-center">
          <p className="text-[17px] font-semibold text-midnight-teal">
            No published concepts in {activeFilter} yet.
          </p>
          <p className="mt-2 text-[14.5px] text-slate-muted">
            We&apos;re actively exploring new builds in this area. Have a
            project in mind?
          </p>
          <Link
            href={`/contact?need=${encodeURIComponent(activeFilter)}`}
            className="btn-primary mt-5 inline-flex"
          >
            <span>Discuss a {activeFilter} project</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {filtered.map((concept) => (
            <article
              key={concept.slug}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-mist-border bg-white shadow-[0_14px_36px_rgba(20,11,28,0.04)] transition-colors duration-300 hover:border-aqua-splash/50"
            >
              <Link
                href={`/work/${concept.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-mist-border bg-ice-mist"
              >
                <Image
                  src={concept.image}
                  alt={concept.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-midnight-teal/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-aqua-splash backdrop-blur-sm">
                  {concept.status}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.15em] text-ocean-teal">
                      {concept.number} · {concept.categoryDetail}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[22px] font-bold leading-snug tracking-[-0.015em] text-midnight-teal sm:text-[24px]">
                    <Link
                      href={`/work/${concept.slug}`}
                      className="transition-colors hover:text-ocean-teal"
                    >
                      {concept.name}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.65] text-dark-surface/80">
                    {concept.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-mist-border pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {concept.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-ice-mist px-2.5 py-1 text-[11.5px] font-medium text-ocean-teal"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <Link
                      href={`/work/${concept.slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-midnight-teal transition-colors hover:text-ocean-teal"
                    >
                      <span>Explore project</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-aqua-splash transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <a
                      href={concept.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-slate-muted transition-colors hover:text-ocean-teal"
                    >
                      <span>Open live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
