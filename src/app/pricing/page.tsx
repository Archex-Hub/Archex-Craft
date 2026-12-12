import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { PRICING_CONFIG, STARTING_PRICE, formatINR } from "@/data/pricing";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Website Pricing",
  description:
    `Affordable introductory website packages from ${formatINR(STARTING_PRICE)}, with clear inclusions, add-ons, and custom project quotations.`,
};

const PRICE_FAQS = [
  {
    question: "How do payments work?",
    answer: `A ${PRICING_CONFIG.terms.advancePercent}% advance is due after we agree on the scope. The remaining amount is due before final deployment and handover.`,
  },
  {
    question: "Are domain and hosting included?",
    answer:
      "No. Domain registration, hosting, premium plugins, and third-party services are billed separately at their applicable costs.",
  },
  {
    question: "What if I need something beyond a package?",
    answer:
      "We will confirm the scope and price before work begins. Additional features and complex integrations are separately quoted.",
  },
  {
    question: "How many revisions are included?",
    answer: `Each website package includes ${PRICING_CONFIG.terms.revisionRounds} consolidated revision rounds. Further rounds are available at the published add-on rate.`,
  },
  {
    question: "Do you provide support after launch?",
    answer: `Website packages include ${PRICING_CONFIG.terms.supportDays} days of post-launch bug-fix support for the agreed scope. Ongoing maintenance can be discussed separately.`,
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. Share the current website and what you want to improve. We will review the requirements and recommend a suitable scope.",
  },
  {
    question: "Who owns the website and source code?",
    answer:
      "Ownership and handover terms are confirmed in the project agreement. Custom deliverables are handed over after full payment and remain subject to third-party licences.",
  },
  {
    question: "Will I receive an invoice?",
    answer:
      "Yes. You will receive an invoice for the agreed project amount, with tax treatment handled as applicable.",
  },
];

export default function PricingPage() {
  const websitePackages = PRICING_CONFIG.packages.filter(
    (item) => item.id !== "custom-software"
  );
  const customPackage = PRICING_CONFIG.packages.find(
    (item) => item.id === "custom-software"
  );

  return (
    <>
      <section className="bg-hero-gradient relative overflow-hidden text-white page-hero-pad">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-12 h-72 w-72 rounded-full bg-aqua-splash/15 blur-3xl" />
        <div className="site-container relative">
          <div className="max-w-4xl">
            <h1 className="mt-4 text-[42px] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[62px] lg:text-[76px]">
              Thoughtful websites, starting at{" "}
              <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 text-aqua-splash">
                <span>{formatINR(STARTING_PRICE)}.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-white/80 sm:text-[19px]">
              Professional website development at accessible prices for startups,
              individuals, and growing businesses. Clear scope, useful essentials,
              and no hidden charges.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#packages" className="btn-primary group">
                <span>Explore packages</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
              <Link href="/quote" className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                Get a custom quote
              </Link>
            </div>
            <p className="mt-5 text-sm text-white/55">One-time project fees · Introductory rates subject to project scope and availability</p>
          </div>
        </div>
      </section>

      <section id="packages" className="relative scroll-mt-24 bg-soft-white py-12 text-midnight-teal sm:py-16 lg:py-20">
        <div aria-hidden="true" className="section-top-accent" />
        <div className="site-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div>
              <p className="editorial-kicker text-ocean-teal">Website development</p>
              <h2 className="editorial-heading mt-3">Choose a starting point.</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-muted sm:text-base">
              Every project starts with an agreed scope. If your requirements go
              beyond a package, we will confirm any additional cost first.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {websitePackages.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05}>
                <article className={`flex h-full flex-col rounded-2xl border p-5 sm:p-6 ${item.featured ? "border-ocean-teal bg-white shadow-[0_18px_44px_rgba(20,11,28,0.10)]" : "border-mist-border bg-white/75"}`}>
                  {item.featured && <span className="mb-4 inline-flex w-fit rounded-full bg-ocean-teal px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">Popular starting point</span>}
                  {!item.featured && <span className="mb-4 inline-flex w-fit rounded-full bg-ice-mist px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ocean-teal">One-time project</span>}
                  <h3 className="text-xl font-bold leading-tight">{item.name}</h3>
                  <p className="mt-2 min-h-[48px] text-sm leading-relaxed text-slate-muted">{item.description}</p>
                  <div className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    {item.previousPrice !== null && (
                      <del className="text-sm font-medium text-slate-muted">{formatINR(item.previousPrice)}</del>
                    )}
                    <p className="text-[34px] font-bold leading-none tracking-[-0.04em] text-midnight-teal">{item.price === null ? "Custom" : formatINR(item.price)}</p>
                  </div>
                  <p className="mt-2 text-xs font-medium text-slate-muted">{item.billingType}</p>
                  <p className="mt-4 rounded-lg bg-ice-mist/70 px-3 py-2 text-xs font-semibold text-dark-surface">{item.pages} · {item.delivery}</p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-[13px] leading-relaxed text-dark-surface/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-ocean-teal" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 border-t border-mist-border pt-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-muted">Not included</p>
                    <ul className="mt-2 space-y-1.5">
                      {item.notIncluded.map((exclusion) => (
                        <li key={exclusion} className="flex items-start gap-2 text-xs leading-relaxed text-slate-muted">
                          <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ocean-teal" aria-hidden="true" />
                          <span>{exclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="/quote" className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${item.featured ? "bg-cta-gradient text-white" : "border border-mist-border bg-white text-midnight-teal hover:border-ocean-teal"}`}>
                    <span>{item.price === null ? "Discuss your project" : "Discuss this package"}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          {customPackage && (
            <div className="mt-5 grid gap-5 rounded-2xl bg-midnight-teal p-6 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
              <div>
                <p className="editorial-kicker text-aqua-splash">Custom development</p>
                <h3 className="mt-2 text-2xl font-bold">{customPackage.name} · custom quotation</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/70">{customPackage.description} CRM, ERP, dashboards, booking platforms, client portals, AI applications, APIs, and workflow automation.</p>
              </div>
              <Link href="/quote" className="btn-primary group w-fit">
                <span>Talk through your requirements</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-12 text-midnight-teal sm:py-16">
        <div className="site-container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="editorial-kicker text-ocean-teal">Optional add-ons</p>
            <h2 className="editorial-heading mt-3">Add what you need.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-slate-muted">Add-on prices apply when the feature is not already included in your selected package. Third-party and provider charges are separate.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-mist-border">
            <div className="hidden grid-cols-[1fr_auto] gap-4 bg-ice-mist px-5 py-3 text-[11px] font-bold uppercase tracking-[0.13em] text-slate-muted sm:grid">
              <span>Additional service</span><span>Price</span>
            </div>
            {PRICING_CONFIG.addons.map((addon, index) => (
              <div key={addon.id} className={`grid grid-cols-[1fr_auto] items-start gap-3 px-4 py-4 sm:px-5 ${index > 0 ? "border-t border-mist-border" : ""}`}>
                <div>
                  <h3 className="text-sm font-semibold sm:text-base">{addon.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-muted">{addon.note}</p>
                </div>
                <p className="whitespace-nowrap text-right text-sm font-bold text-midnight-teal">{addon.price === 0 ? "Free" : `${addon.unit === "from" ? "From " : ""}${formatINR(addon.price)}${addon.unit.startsWith("per ") ? ` ${addon.unit}` : ""}`}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ice-mist py-12 text-midnight-teal sm:py-16">
        <div className="site-container grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="editorial-kicker text-ocean-teal">Clear from day one</p>
            <h2 className="editorial-heading mt-3">What to expect.</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-slate-muted">We agree on the deliverables and price before development begins. No package feature is charged again as an add-on.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Payment", `${PRICING_CONFIG.terms.advancePercent}% to start, balance before handover`],
              ["Revisions", `${PRICING_CONFIG.terms.revisionRounds} consolidated rounds included`],
              ["Launch support", `${PRICING_CONFIG.terms.supportDays} days of in-scope bug-fix support`],
              ["Separate costs", "Domain, hosting, paid plugins, and third-party services"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-mist-border bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-ocean-teal">{label}</p>
                <p className="mt-2 text-sm font-medium leading-relaxed">{value}</p>
              </div>
            ))}
            <div className="rounded-xl border border-mist-border bg-white p-4 sm:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-ocean-teal">Package exclusions</p>
              <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-dark-surface/85"><Minus className="mt-0.5 h-4 w-4 shrink-0 text-ocean-teal" aria-hidden="true" />Domain registration, hosting, paid plugins, third-party subscriptions, payment provider fees, and content writing are separate unless a written project scope says otherwise.</p>
            </div>
            <p className="text-xs leading-relaxed text-slate-muted sm:col-span-2">The displayed package amount is the project fee charged by Archex Craft. No extra GST is added to these displayed prices. Any separate third-party costs will be discussed before purchase.</p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-12 text-midnight-teal sm:py-16">
        <div className="site-container grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="editorial-kicker text-ocean-teal">Frequently asked questions</p>
            <h2 className="editorial-heading mt-3">A few useful details.</h2>
          </div>
          <div className="divide-y divide-mist-border border-y border-mist-border">
            {PRICE_FAQS.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="group flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold marker:hidden sm:text-lg">
                  <span>{item.question}</span>
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-mist-border text-lg leading-none text-ocean-teal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-hero-gradient py-12 text-white sm:py-16">
        <div className="site-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="editorial-kicker text-aqua-splash">Have a different brief?</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s scope it together.</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">Tell us what you want to build. We&apos;ll help find the right scope and confirm the price before we begin.</p>
          </div>
          <Link href="/quote" className="btn-primary group shrink-0">
            <span>Start a project enquiry</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
