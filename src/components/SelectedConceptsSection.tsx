import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CONCEPTS } from "@/data/concepts";
import { Reveal } from "@/components/motion/Reveal";

export function SelectedConceptsSection() {
  const featured = CONCEPTS.filter((c) => c.featuredOnHome).slice(0, 3);

  return (
    <section className="relative w-full overflow-x-clip bg-midnight-teal section-pad text-white">
      <div aria-hidden="true" className="section-top-accent opacity-50" />

      <div className="site-container">
        {/* Top Editorial Index Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5 text-[12px] font-semibold uppercase tracking-[0.16em]">
          <span className="text-aqua-splash">Selected concepts</span>
          <Link
            href="/work"
            className="group inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-aqua-splash"
          >
            <span>Explore all concepts</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Header */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <p className="editorial-kicker text-aqua-splash">
              Concept builds
            </p>
            <h2 className="editorial-heading mt-3 text-white">
              Ideas explored.{" "}
              <span className="text-aqua-splash">
                Products brought to life.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.06} className="min-w-0 lg:col-span-5">
            <p className="text-[16px] leading-[1.65] text-white/75">
              A collection of independent concepts and Concept builds
              exploring digital products, software systems, and modern
              technology.
            </p>
          </Reveal>
        </div>

        {/* 3 Featured Concept Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((concept) => (
            <article
              key={concept.slug}
              className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/12 bg-dark-surface/75 transition-colors duration-300 hover:border-aqua-splash/45"
            >
              {/* Screenshot */}
              <Link
                href={`/work/${concept.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-midnight-teal"
              >
                <Image
                  src={concept.image}
                  alt={concept.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-midnight-teal/85 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-aqua-splash backdrop-blur-sm">
                  {concept.status}
                </span>
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/55">
                    {concept.category}
                  </p>
                  <h3 className="mt-2 text-[20px] font-bold leading-snug tracking-[-0.015em] text-white">
                    <Link
                      href={`/work/${concept.slug}`}
                      className="transition-colors hover:text-aqua-splash"
                    >
                      {concept.name}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-white/75">
                    {concept.shortDescription}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-[12px] font-medium text-white/55">
                    {concept.technologies.slice(0, 3).join(" · ")}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <Link
                      href={`/work/${concept.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-aqua-splash transition-colors hover:text-white"
                    >
                      <span>View Concept</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <a
                      href={concept.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${concept.name} live site`}
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-white/60 transition-colors hover:text-white"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Explore All Concepts CTA */}
        <div className="mt-10 flex justify-center sm:justify-start">
          <Link href="/work" className="btn-primary group">
            <span>Explore all concepts</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
