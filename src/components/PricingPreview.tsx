import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PRICING_CONFIG, STARTING_PRICE, formatINR } from "@/data/pricing";
import { Reveal } from "@/components/motion/Reveal";

const WEBSITE_PACKAGES = PRICING_CONFIG.packages.filter(
  (item) => item.price !== null
);

export function PricingPreview() {
  return (
    <section className="relative overflow-x-clip bg-ice-mist py-12 text-midnight-teal sm:py-16 lg:py-20">
      <div aria-hidden="true" className="section-top-accent" />
      <div className="site-container">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <Reveal>
            <p className="editorial-kicker text-ocean-teal">Introductory pricing</p>
            <h2 className="editorial-heading mt-3">Websites from {formatINR(STARTING_PRICE)}.</h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-muted">
              Straightforward starting prices for the essentials. We confirm the scope and any extra costs before work begins.
            </p>
          </Reveal>
          <Link href="/pricing" className="group inline-flex items-center gap-2 text-sm font-semibold text-midnight-teal transition-colors hover:text-ocean-teal">
            <span>See packages and inclusions</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {WEBSITE_PACKAGES.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04}>
              <Link href="/pricing" className={`group block h-full rounded-2xl border p-5 transition-transform hover:-translate-y-1 ${item.featured ? "border-ocean-teal bg-white shadow-[0_16px_42px_rgba(20,11,28,0.09)]" : "border-mist-border bg-white/75 hover:bg-white"}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ocean-teal">{item.shortName}</span>
                <span className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  {item.previousPrice !== null && <del className="text-sm font-medium text-slate-muted">{formatINR(item.previousPrice)}</del>}
                  <span className="text-[32px] font-bold leading-none tracking-[-0.04em]">{formatINR(item.price as number)}</span>
                </span>
                <span className="mt-2 block text-xs text-slate-muted">One-time project fee</span>
                <span className="mt-5 flex items-start gap-2 border-t border-mist-border pt-4 text-sm leading-relaxed text-dark-surface/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ocean-teal" aria-hidden="true" />
                  <span>{item.pages}</span>
                </span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-midnight-teal group-hover:text-ocean-teal">
                  <span>Explore package</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-slate-muted">Domain, hosting, paid plugins, and third-party services are separate. Package inclusions and exclusions are listed on the pricing page.</p>
      </div>
    </section>
  );
}
