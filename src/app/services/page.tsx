import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { FULL_SERVICES } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, web applications, custom software, AI & automation, mobile apps, and e-commerce built around your business.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-hero-gradient pt-10 pb-5 text-white sm:pt-14 sm:pb-10 lg:pt-20 lg:pb-14">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <p className="text-[15px] font-medium text-aqua-splash">Services</p>
          <h1 className="mt-4 max-w-4xl text-[40px] font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-[54px] lg:text-[68px]">
            What can we build for you?
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] font-normal leading-[1.65] text-white/80 sm:text-[18px]">
            Everything you need in one place—from focused business websites to custom
            software built for the way your team works.
          </p>
        </div>
      </section>

      {/* 6 Service Sections */}
      <section className="bg-soft-white py-20 text-midnight-teal sm:py-24">
        <div className="w-full space-y-6 px-6 sm:px-10 lg:px-16 xl:px-20">
          {FULL_SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.04}>
              <article
                id={service.id}
                className="scroll-mt-28 rounded-2xl border border-mist-border bg-white p-7 sm:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-5">
                    <span className="text-sm font-medium text-ocean-teal">
                      {service.number}
                    </span>
                    <h2 className="mt-2 text-[30px] font-semibold leading-[1.15] tracking-[-0.015em] text-midnight-teal sm:text-[36px]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-[17px] font-medium text-ocean-teal">
                      {service.summary}
                    </p>
                  </div>

                  <div className="space-y-5 lg:col-span-7">
                    <p className="text-base leading-relaxed text-dark-surface/85">
                      {service.details}
                    </p>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-midnight-teal"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-ocean-teal"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2">
                      <Link
                        href={`/contact?need=${encodeURIComponent(service.title)}`}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-teal transition-colors hover:text-midnight-teal"
                      >
                        <span>Discuss {service.title}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-midnight-teal py-20 text-white">
        <div className="flex w-full flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-10 lg:px-16 xl:px-20">
          <div>
            <h2 className="font-display text-3xl font-bold text-white">
              Not sure which fits best?
            </h2>
            <p className="mt-2 text-base text-white/75">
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
