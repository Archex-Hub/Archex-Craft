import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { WHY_US_POINTS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Archex Craft is a software development team focused on building useful, reliable digital solutions with direct developer communication.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-hero-gradient pt-32 pb-20 text-white sm:pt-40 sm:pb-24">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <p className="text-[15px] font-medium text-aqua-splash">
            About Archex Craft
          </p>
          <h1 className="mt-4 max-w-4xl text-[40px] font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-[54px] lg:text-[68px]">
            Small details. Solid engineering.
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] font-normal leading-[1.65] text-white/80 sm:text-[18px]">
            We are Archex Craft, a software development team focused on building useful,
            reliable digital solutions.
          </p>
        </div>
      </section>

      <section className="bg-soft-white py-20 text-midnight-teal sm:py-24">
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-16 xl:px-20">
          <Reveal className="space-y-5 lg:col-span-6">
            <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.015em] text-midnight-teal sm:text-[38px]">
              Practical technology that works.
            </h2>
            <p className="text-[17px] font-normal leading-[1.65] text-dark-surface/85">
              Good software doesn&apos;t need complicated buzzwords or layers of account
              managers. We listen to what your business actually needs, plan a clear
              path, and build tools that feel straightforward to use.
            </p>
            <p className="text-[17px] font-normal leading-[1.65] text-dark-surface/85">
              Whether it is a website that brings in customers, an internal web app that
              saves hours of manual work, or custom software built around your workflow,
              you work directly with the people writing the code.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-2xl border border-mist-border bg-white p-7 sm:p-8">
              <h3 className="text-[22px] font-medium leading-[1.3] text-midnight-teal">
                How we work
              </h3>
              <ul className="mt-6 space-y-4">
                {WHY_US_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ice-mist text-ocean-teal">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-base font-medium text-midnight-teal">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ice-mist py-20 text-midnight-teal">
        <div className="flex w-full flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-10 lg:px-16 xl:px-20">
          <div>
            <h2 className="font-display text-3xl font-bold text-midnight-teal">
              Have an idea? Let&apos;s build it.
            </h2>
            <p className="mt-2 text-base text-dark-surface/85">
              Tell us what you need. We&apos;ll help you figure out the next step.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-cta-gradient px-5 py-2.5 text-[14px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight
              className="h-4 w-4 text-aqua-splash transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
