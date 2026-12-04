import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { FooterCraftWordmark } from "@/components/FooterCraftWordmark";
import { CONTACT_EMAIL } from "@/data/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-dark-surface bg-midnight-teal text-white">
      <div className="grid w-full gap-12 px-6 py-14 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-16 xl:px-20">
        {/* Left Brand + Positioning + Capabilities Pill */}
        <div className="lg:col-span-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[16px] font-bold tracking-[0.04em] text-white"
          >
            <BrandMark className="h-6 w-6 shrink-0" />
            <span>
              ARCHEX CRAFT<span className="text-aqua-splash">.</span>
            </span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-muted">
            Thoughtful engineering. Reliable software. Digital products built for
            real business needs.
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/12 bg-dark-surface/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.15em]">
            <span className="text-white/80">Websites</span>
            <span className="text-white/30">/</span>
            <span className="text-white/80">Applications</span>
            <span className="text-white/30">/</span>
            <span className="text-white/80">Software</span>
            <span className="text-white/30">/</span>
            <span className="text-white/80">AI</span>

          </div>
        </div>

        {/* Right 4-Column Navigation Grid */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
          {/* Explore */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-aqua-splash"
                >
                  What We Build
                </Link>
              </li>
              <li>
                <Link
                  href="/services#website-development"
                  className="transition-colors hover:text-aqua-splash"
                >
                  Selected Work
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-aqua-splash"
                >
                  How We Work
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-aqua-splash"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Archex Ecosystem */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
              Archex Ecosystem
            </h3>
            <div className="mt-4">
              <a
                href="https://archexweb.in"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-sm text-white/75 transition-colors hover:text-aqua-splash"
              >
                <span>Archex</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <p className="mt-1 text-xs text-slate-muted">
                Find your Solution
              </p>
            </div>
          </div>

          {/* Let's Talk */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
              Let&apos;s Talk
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-aqua-splash"
                >
                  Start a Conversation
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="transition-colors hover:text-aqua-splash"
                >
                  Project Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-aqua-splash"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-aqua-splash"
                >
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <FooterCraftWordmark />

      <div className="border-t border-white/10">
        <div className="flex w-full flex-col gap-2 px-6 py-5 text-xs text-slate-muted sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16 xl:px-20">
          <p>© 2026 Archex Craft. All rights reserved.</p>
          <p>You own what we build.</p>
        </div>
      </div>
    </footer>
  );
}
