import type { Metadata } from "next";
import { QuoteWizard } from "@/components/quote/QuoteWizard";

export const metadata: Metadata = {
  title: "Instant Project Quote",
  description:
    "Configure a website project and get a preliminary estimate from Archex Craft. Custom software projects receive a manual scope review.",
};

export default function QuotePage() {
  return (
    <section className="bg-hero-gradient relative min-h-[calc(100vh-1px)] py-24 text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-24 h-80 w-80 rounded-full bg-aqua-splash/12 blur-3xl" />
      <div className="site-container relative">
        <div className="grid w-full gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <p className="editorial-kicker text-aqua-splash">Instant project estimate</p>
            <h1 className="mt-4 text-[40px] font-bold leading-[1.04] tracking-[-0.03em] sm:text-[52px] lg:text-[58px]">
              A clearer idea of what your project could cost.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-[17px]">
              Tell us what you&apos;re planning. We&apos;ll calculate a preliminary website estimate or route custom requirements for a manual review.
            </p>
            <ol className="mt-7 space-y-3 text-sm text-white/75">
              {[
                "Choose a project type",
                "Describe the scope and features",
                "See the estimate before sharing contact details",
              ].map((item, index) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-aqua-splash/40 text-xs font-bold text-aqua-splash">0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <p className="mt-7 border-t border-white/15 pt-5 text-xs leading-relaxed text-white/55">
              This is an indicative estimate, not a final quotation. We&apos;ll confirm the scope and price before work begins. No payment is collected here.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <QuoteWizard />
          </div>
        </div>
      </div>
    </section>
  );
}
