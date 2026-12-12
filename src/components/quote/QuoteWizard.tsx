"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
} from "lucide-react";
import { PRICING_CONFIG, formatINR } from "@/data/pricing";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/site-content";
import {
  EMPTY_QUOTE_ANSWERS,
  type ProjectType,
  type QuoteAnswers,
  type QuoteResult,
} from "@/lib/quote-engine";

const PROJECT_OPTIONS: { id: ProjectType; name: string; description: string }[] = [
  { id: "landing-page", name: "Landing Page", description: "A focused page for one service, product, or campaign." },
  { id: "business-website", name: "Business Website", description: "A polished website for a business or professional." },
  { id: "ecommerce", name: "E-commerce Website", description: "An online store with products, checkout, and order management." },
  { id: "website-redesign", name: "Website Redesign", description: "Improve or rebuild an existing website." },
  { id: "web-application", name: "Web Application", description: "A browser-based portal, dashboard, or interactive tool." },
  { id: "custom-software", name: "Custom Software", description: "Software shaped around your business operations." },
  { id: "ai-automation", name: "AI & Automation", description: "AI tools, integrations, and automated workflows." },
  { id: "mobile-application", name: "Mobile Application", description: "An Android or iOS application." },
  { id: "not-sure", name: "Not Sure Yet", description: "Help me work out the right approach." },
];

const TIMELINES = ["As soon as possible", "Within 2 weeks", "Within 1 month", "Within 2–3 months", "Flexible"];
const BUDGETS = ["Under ₹5,000", "₹5,000–₹10,000", "₹10,000–₹15,000", "₹15,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1 lakh", "Above ₹1 lakh", "Not sure"];
const PRODUCT_RANGES = [
  { id: "1-20", label: "1–20 products" },
  { id: "21-50", label: "21–50 products" },
  { id: "51-100", label: "51–100 products" },
  { id: "over-100", label: "More than 100" },
] as const;

const ADDON_OPTIONS = [
  { id: "cms", title: "CMS or blog", description: "Publish and update content through a content management system." },
  { id: "booking", title: "Booking functionality", description: "Let customers request or schedule appointments." },
  { id: "payment-gateway", title: "Payment gateway", description: "Collect online payments for a landing page or business website." },
  { id: "analytics", title: "Google Analytics setup", description: "Set up basic website traffic measurement." },
  { id: "extra-revision", title: "One extra revision round", description: "Add one consolidated round beyond the two included." },
] as const;

function Choice<T extends string>({
  selected,
  label,
  onClick,
}: {
  selected: boolean;
  label: T;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-11 items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${selected ? "border-ocean-teal bg-midnight-teal text-white" : "border-mist-border bg-white text-midnight-teal hover:border-ocean-teal/60"}`}
    >
      <span>{label}</span>
      {selected && <Check className="h-4 w-4 shrink-0 text-aqua-splash" aria-hidden="true" />}
    </button>
  );
}

function ToggleCard({
  selected,
  title,
  description,
  price,
  onClick,
}: {
  selected: boolean;
  title: string;
  description: string;
  price?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors ${selected ? "border-ocean-teal bg-ice-mist/70" : "border-mist-border bg-white hover:border-ocean-teal/50"}`}
    >
      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${selected ? "border-ocean-teal bg-ocean-teal text-white" : "border-mist-border bg-white"}`}>
        {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-midnight-teal">
          <span>{title}</span>
          {price && <span className="whitespace-nowrap text-ocean-teal">{price}</span>}
        </span>
        <span className="mt-1 block text-xs leading-relaxed text-slate-muted">{description}</span>
      </span>
    </button>
  );
}

function formatBreakdownAmount(amount: number) {
  return formatINR(amount);
}

export function QuoteWizard() {
  const [answers, setAnswers] = useState<QuoteAnswers>(EMPTY_QUOTE_ANSWERS);
  const [step, setStep] = useState(0);
  const [estimate, setEstimate] = useState<QuoteResult | null>(null);
  const [showEstimate, setShowEstimate] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [calculating, setCalculating] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = <K extends keyof QuoteAnswers>(key: K, value: QuoteAnswers[K]) => {
    setAnswers((current) => ({ ...current, [key]: value }));
    setError("");
  };

  const toggleList = (key: "businessNeeds" | "storeNeeds" | "selectedAddons", value: string) => {
    setAnswers((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));
    setError("");
  };

  const projectType = answers.projectType;
  const isEstimateEligible = projectType === "landing-page" || projectType === "business-website" || projectType === "ecommerce";
  const pageRangeSelectsPlus = answers.businessPageRange === "6-8";
  const selectedPackageId = projectType === "landing-page"
    ? "landing-page"
    : projectType === "business-website"
      ? pageRangeSelectsPlus ? "business-website-plus" : "business-website"
      : projectType === "ecommerce" ? "starter-ecommerce" : "";
  const selectedPackage = PRICING_CONFIG.packages.find((item) => item.id === selectedPackageId);
  const includedAddons = new Set<string>(selectedPackage?.includedAddons ?? []);
  const eligibleAddonOptions = ADDON_OPTIONS.filter((addon) => {
    if (includedAddons.has(addon.id)) return false;
    if (projectType === "landing-page") return ["cms", "booking", "payment-gateway", "analytics", "extra-revision"].includes(addon.id);
    if (projectType === "business-website") return ["cms", "booking", "payment-gateway", "analytics", "extra-revision"].includes(addon.id);
    if (projectType === "ecommerce") return ["cms", "booking", "analytics", "extra-revision"].includes(addon.id);
    return false;
  });
  const quoteDetails = [
    projectType === "landing-page" ? `Sections: ${answers.landingSections === "up-to-6" ? "up to 6" : answers.landingSections === "more-than-6" ? "more than 6" : "not selected"}` : "",
    projectType === "landing-page" && answers.additionalPages > 0 ? `Additional pages: ${answers.additionalPages}` : "",
    projectType === "business-website" ? `Pages: ${answers.businessPageRange || "not selected"}` : "",
    projectType === "ecommerce" ? `Products: ${answers.productRange === "1-20" ? "up to 20" : answers.productRange === "over-100" ? "more than 100" : answers.productsExact}` : "",
    eligibleAddonOptions.some((addon) => answers.selectedAddons.includes(addon.id)) ? `Optional features: ${eligibleAddonOptions.filter((addon) => answers.selectedAddons.includes(addon.id)).map((item) => item.title).join(", ")}` : "",
    answers.timeline ? `Timeline: ${answers.timeline}` : "",
    answers.budget ? `Budget: ${answers.budget}` : "",
    answers.businessStage ? `Business stage: ${answers.businessStage}` : "",
    answers.contentReady ? `Content readiness: ${answers.contentReady}` : "",
    answers.existingWebsite ? `Current website: ${answers.existingWebsite}` : "",
  ].filter(Boolean);
  function validateCurrentStep() {
    if (step === 0 && !answers.projectType) return "Choose the project type that best fits your idea.";
    if (step === 1) {
      if (projectType === "landing-page" && !answers.landingSections) return "Choose the number of landing page sections.";
      if (projectType === "business-website" && !answers.businessPageRange) return "Choose the number of website pages.";
      if (projectType === "ecommerce" && !answers.productRange) return "Choose the catalogue size.";
    }
    if (step === 3 && (!answers.timeline || !answers.budget || !answers.businessStage)) {
      return "Choose a timeline, budget range, and business stage.";
    }
    return "";
  }

  async function continueFromStep() {
    const validationError = validateCurrentStep();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");

    if (step < 3) {
      setStep((current) => current + 1);
      return;
    }

    setCalculating(true);
    try {
      const response = await fetch("/api/quotes/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not calculate the estimate.");
      setEstimate(result.estimate as QuoteResult);
      setShowEstimate(true);
      setShowContact(false);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not calculate the estimate. Please try again.");
    } finally {
      setCalculating(false);
    }
  }

  async function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!answers.consent) {
      setError("Please agree to be contacted about this enquiry.");
      return;
    }
    if (!answers.name.trim() || !answers.description.trim() || !answers.email.trim() || !answers.phone.replace(/\D/g, "")) {
      setError("Complete your name, email, phone number, and project description.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not submit your enquiry.");
      if (result.estimate) setEstimate(result.estimate as QuoteResult);
      setReference(result.reference);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not submit your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) {
    return (
      <div role="status" className="glass-light rounded-2xl p-6 text-midnight-teal sm:p-9">
        <CheckCircle2 className="h-10 w-10 text-ocean-teal" aria-hidden="true" />
        <p className="mt-5 editorial-kicker text-ocean-teal">Enquiry received · {reference}</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight">Thanks, {answers.name}.</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-dark-surface/80">
          Your project details have been sent to Archex Craft for review. This preliminary estimate is not a final quotation; we&apos;ll confirm the scope and price with you.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi, I just submitted Instant Quote enquiry ${reference} for ${PROJECT_OPTIONS.find((item) => item.id === projectType)?.name ?? "a project"}.`)}`} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Follow up on WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Instant Quote ${reference}`)}`} className="inline-flex items-center rounded-xl border border-mist-border bg-white px-4 py-2.5 text-sm font-semibold">Email Archex Craft</a>
        </div>
      </div>
    );
  }

  if (showEstimate && estimate) {
    return (
      <div className="space-y-4">
        <div className="glass-light rounded-2xl p-5 text-midnight-teal sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-mist-border pb-5">
            <div>
              <p className="editorial-kicker text-ocean-teal">Archex Craft · preliminary estimate</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{estimate.status === "estimate" ? "Your estimate is ready." : "Your project needs a custom quote."}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">{estimate.projectName}{estimate.packageName ? ` · ${estimate.packageName}` : ""}</p>
            </div>
          </div>

          {quoteDetails.length > 0 && <ul className="mt-5 grid gap-2 text-sm text-dark-surface/80 sm:grid-cols-2">{quoteDetails.map((detail) => <li key={detail} className="rounded-lg bg-white/70 px-3 py-2">{detail}</li>)}</ul>}

          {estimate.status === "estimate" ? (
            <>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-slate-muted">Estimated project fee</p>
              <p className="mt-1 text-5xl font-bold tracking-[-0.04em] text-midnight-teal">{formatINR(estimate.total ?? 0)}</p>
              <div className="mt-6 divide-y divide-mist-border border-y border-mist-border">
                {estimate.lineItems.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-4 py-3 text-sm">
                    <span className="font-medium">{item.label}</span>
                    <span className="shrink-0 font-semibold">{formatBreakdownAmount(item.amount)}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4 py-4 text-base font-bold">
                  <span>Indicative estimate</span><span>{formatINR(estimate.total ?? 0)}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="mt-6 rounded-xl border border-aqua-splash/25 bg-ice-mist/60 p-4 text-sm leading-relaxed text-dark-surface">
              {estimate.manualReason} We won&apos;t show a low placeholder price. Submit your details and Archex Craft will review the requirements before confirming an amount.
            </div>
          )}

          <div className="mt-6 rounded-xl bg-white/75 p-4 text-xs leading-relaxed text-slate-muted">
            Budget and timeline help us understand your needs; they do not change this estimate. No GST is added. Domain, hosting, third-party services, and transaction fees are separate unless stated in the agreed scope. Final price is subject to technical review and scope confirmation.
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => setShowContact(true)} className="btn-primary group">
              <span>Continue to contact details</span><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => { setShowEstimate(false); setShowContact(false); setError(""); setStep(0); }} className="rounded-xl border border-mist-border bg-white px-4 py-2.5 text-sm font-semibold">Edit project details</button>
            <button type="button" onClick={() => { setAnswers(EMPTY_QUOTE_ANSWERS); setEstimate(null); setShowEstimate(false); setShowContact(false); setStep(0); setError(""); }} className="rounded-xl border border-mist-border bg-white px-4 py-2.5 text-sm font-semibold">Start over</button>
          </div>
        </div>

        {showContact && (
          <section className="glass-light rounded-2xl p-5 text-midnight-teal sm:p-8">
            <p className="editorial-kicker text-ocean-teal">Step 5 of 5 · project enquiry</p>
            <h2 className="mt-2 text-2xl font-bold">Send your requirements.</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-muted">We&apos;ll review this estimate and contact you using your preferred method.</p>
            <form onSubmit={submitEnquiry} className="mt-6 space-y-4" noValidate>
              <label className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                Leave this field empty
                <input tabIndex={-1} autoComplete="off" value={answers.honeypot} onChange={(event) => update("honeypot", event.target.value)} />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold">Full name *
                  <input autoComplete="name" value={answers.name} onChange={(event) => update("name", event.target.value)} maxLength={120} className="mt-1.5 w-full rounded-xl border border-mist-border bg-white px-3.5 py-3 font-normal outline-none focus:border-ocean-teal" />
                </label>
                <label className="text-sm font-semibold">Business name <span className="font-normal text-slate-muted">(optional)</span>
                  <input autoComplete="organization" value={answers.businessName} onChange={(event) => update("businessName", event.target.value)} maxLength={160} className="mt-1.5 w-full rounded-xl border border-mist-border bg-white px-3.5 py-3 font-normal outline-none focus:border-ocean-teal" />
                </label>
                <label className="text-sm font-semibold">Email address *
                  <input type="email" autoComplete="email" value={answers.email} onChange={(event) => update("email", event.target.value)} maxLength={254} className="mt-1.5 w-full rounded-xl border border-mist-border bg-white px-3.5 py-3 font-normal outline-none focus:border-ocean-teal" />
                </label>
                <label className="text-sm font-semibold">WhatsApp / mobile *
                  <input type="tel" autoComplete="tel" value={answers.phone} onChange={(event) => update("phone", event.target.value)} maxLength={40} placeholder="+91 98765 43210" className="mt-1.5 w-full rounded-xl border border-mist-border bg-white px-3.5 py-3 font-normal outline-none focus:border-ocean-teal" />
                </label>
                <label className="text-sm font-semibold sm:col-span-2">Existing website URL <span className="font-normal text-slate-muted">(optional)</span>
                  <input type="url" value={answers.existingWebsite} onChange={(event) => update("existingWebsite", event.target.value)} maxLength={2_000} placeholder="https://example.com" className="mt-1.5 w-full rounded-xl border border-mist-border bg-white px-3.5 py-3 font-normal outline-none focus:border-ocean-teal" />
                </label>
              </div>

              <label className="block text-sm font-semibold">Describe your project *
                <textarea value={answers.description} onChange={(event) => update("description", event.target.value)} rows={4} maxLength={2_000} placeholder="What are you trying to build or improve?" className="mt-1.5 w-full resize-y rounded-xl border border-mist-border bg-white px-3.5 py-3 font-normal outline-none focus:border-ocean-teal" />
              </label>
              <fieldset>
                <legend className="text-sm font-semibold">How should we contact you? *</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {(["email", "whatsapp", "phone"] as const).map((method) => (
                    <Choice key={method} selected={answers.contactMethod === method} label={method === "whatsapp" ? "WhatsApp" : method === "phone" ? "Phone call" : "Email"} onClick={() => update("contactMethod", method)} />
                  ))}
                </div>
              </fieldset>
              <label className="flex items-start gap-3 text-sm leading-relaxed text-dark-surface/85">
                <input type="checkbox" checked={answers.consent} onChange={(event) => update("consent", event.target.checked)} className="mt-1 h-4 w-4 accent-ocean-teal" />
                <span>I agree that Archex Craft may use these details to review and respond to this project enquiry. See the <Link href="/privacy" className="font-semibold text-ocean-teal underline underline-offset-2">Privacy Policy</Link>. *</span>
              </label>
              {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-mist-border pt-4">
                <button type="button" onClick={() => setShowContact(false)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-midnight-teal/75"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to estimate</button>
                <button type="submit" disabled={submitting} className="btn-primary disabled:cursor-wait disabled:opacity-60">
                  {submitting ? "Sending…" : "Send project enquiry"}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </section>
        )}
      </div>
    );
  }

  const progress = ((step + 1) / 5) * 100;
  const activeProject = PROJECT_OPTIONS.find((item) => item.id === projectType);

  return (
    <section className="glass-light rounded-2xl p-4 text-midnight-teal sm:p-7 lg:p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em]">
          <span className="text-ocean-teal">Step 0{step + 1} of 05</span>
          <span className="text-slate-muted">{["Project type", "Requirements", "Features", "Timeline & budget", "Contact"][step]}</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-mist-border">
          <div className="h-full rounded-full bg-cta-gradient transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {step === 0 && (
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">What are you looking to build?</h2>
          <p className="mt-2 text-sm text-slate-muted">Choose the closest fit. The listed website packages get an instant preliminary estimate; other projects are reviewed manually.</p>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {PROJECT_OPTIONS.map((option) => (
              <button key={option.id} type="button" onClick={() => { setAnswers((current) => ({ ...current, projectType: option.id, selectedAddons: [], additionalPages: 0, businessNeeds: [], storeNeeds: [] })); setError(""); }} aria-pressed={projectType === option.id} className={`flex min-h-[94px] items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${projectType === option.id ? "border-ocean-teal bg-ice-mist/70" : "border-mist-border bg-white hover:border-ocean-teal/50"}`}>
                <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${projectType === option.id ? "border-ocean-teal bg-ocean-teal text-white" : "border-mist-border bg-white"}`}>{projectType === option.id && <Check className="h-3.5 w-3.5" aria-hidden="true" />}</span>
                <span><span className="block text-sm font-bold">{option.name}</span><span className="mt-1 block text-xs leading-relaxed text-slate-muted">{option.description}</span></span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">A little more about the scope.</h2>
          {projectType === "landing-page" && (
            <div className="mt-5 space-y-5">
              <fieldset><legend className="text-sm font-semibold">How many sections do you need?</legend><div className="mt-2 grid gap-2 sm:grid-cols-2"><Choice selected={answers.landingSections === "up-to-6"} label="Up to 6 sections · included" onClick={() => update("landingSections", "up-to-6")} /><Choice selected={answers.landingSections === "more-than-6"} label="More than 6 · scope review" onClick={() => update("landingSections", "more-than-6")} /></div></fieldset>
              <label className="block text-sm font-semibold">Additional pages <span className="font-normal text-slate-muted">(₹1,000 each, up to 5)</span><input type="number" min={0} max={5} step={1} value={answers.additionalPages} onChange={(event) => update("additionalPages", Math.max(0, Math.min(5, Number(event.target.value))))} className="mt-2 block w-32 rounded-xl border border-mist-border bg-white px-3 py-2.5 font-normal" /></label>
              <fieldset><legend className="text-sm font-semibold">Is your content ready?</legend><div className="mt-2 grid gap-2 sm:grid-cols-3">{(["yes", "partly", "no"] as const).map((value) => <Choice key={value} selected={answers.contentReady === value} label={value === "yes" ? "Yes, it's ready" : value === "partly" ? "Partly" : "Not yet"} onClick={() => update("contentReady", value)} />)}</div></fieldset>
              <p className="rounded-xl bg-white/70 p-3 text-xs leading-relaxed text-slate-muted">A contact form and WhatsApp click-to-chat are included. Payment collection can be added for {formatINR(2_500)}.</p>
            </div>
          )}
          {projectType === "business-website" && (
            <div className="mt-5 space-y-5">
              <fieldset><legend className="text-sm font-semibold">How many pages do you need?</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{([
                ["2-4", "2–4 pages · Business Website"], ["up-to-5", "Up to 5 pages · Business Website"], ["6-8", "6–8 pages · Business Plus"], ["over-8", "More than 8 · custom quote"],
              ] as const).map(([value, label]) => <Choice key={value} selected={answers.businessPageRange === value} label={label} onClick={() => update("businessPageRange", value)} />)}</div></fieldset>
              <fieldset><legend className="text-sm font-semibold">Any other requirements?</legend><div className="mt-2 space-y-2">{[
                ["admin-panel", "Admin panel", "Custom scope review required."], ["multilingual", "Multiple languages", "Custom scope review required."],
              ].map(([id, title, description]) => <ToggleCard key={id} selected={answers.businessNeeds.includes(id)} title={title} description={description} onClick={() => toggleList("businessNeeds", id)} />)}</div></fieldset>
              <fieldset><legend className="text-sm font-semibold">Is your content ready?</legend><div className="mt-2 grid gap-2 sm:grid-cols-3">{(["yes", "partly", "no"] as const).map((value) => <Choice key={value} selected={answers.contentReady === value} label={value === "yes" ? "Yes, it's ready" : value === "partly" ? "Partly" : "Not yet"} onClick={() => update("contentReady", value)} />)}</div></fieldset>
            </div>
          )}
          {projectType === "ecommerce" && (
            <div className="mt-5 space-y-5">
              <fieldset><legend className="text-sm font-semibold">How many products will you start with?</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{PRODUCT_RANGES.map((range) => <Choice key={range.id} selected={answers.productRange === range.id} label={range.label} onClick={() => { setAnswers((current) => ({ ...current, productRange: range.id, productsExact: range.id === "1-20" ? 20 : range.id === "51-100" ? 75 : range.id === "over-100" ? 101 : 30 })); setError(""); }} />)}</div></fieldset>
              {(answers.productRange === "21-50" || answers.productRange === "51-100") && <label className="block text-sm font-semibold">Exact starting product count<input type="number" min={answers.productRange === "21-50" ? 21 : 51} max={answers.productRange === "21-50" ? 50 : 100} step={1} value={answers.productsExact} onChange={(event) => update("productsExact", Number(event.target.value))} className="mt-2 block w-40 rounded-xl border border-mist-border bg-white px-3 py-2.5 font-normal" /></label>}
              <p className="rounded-xl bg-white/70 p-3 text-xs leading-relaxed text-slate-muted">The Starter E-commerce package includes payment gateway integration and the first 20 product uploads. Further uploads are {formatINR(40)} per product.</p>
              <fieldset><legend className="text-sm font-semibold">Are product descriptions and images ready?</legend><div className="mt-2 grid gap-2 sm:grid-cols-3">{(["yes", "partly", "no"] as const).map((value) => <Choice key={value} selected={answers.contentReady === value} label={value === "yes" ? "Yes, they're ready" : value === "partly" ? "Partly" : "Not yet"} onClick={() => update("contentReady", value)} />)}</div></fieldset>
              <fieldset><legend className="text-sm font-semibold">Do you need any of these advanced store features?</legend><p className="mt-1 text-xs text-slate-muted">Selecting one sends the project for a manual scope review.</p><div className="mt-2 space-y-2">{[
                ["customer-login", "Customer accounts and login"], ["inventory", "Advanced inventory management"], ["coupons", "Custom coupons and promotions"], ["shipping", "Third-party shipping carrier integration"],
              ].map(([id, title]) => <ToggleCard key={id} selected={answers.storeNeeds.includes(id)} title={title} description="Needs a technical review before the price can be confirmed." onClick={() => toggleList("storeNeeds", id)} />)}</div></fieldset>
            </div>
          )}
          {!isEstimateEligible && (
            <div className="mt-5 rounded-xl border border-mist-border bg-white p-4 text-sm leading-relaxed text-dark-surface/80">This project type is reviewed manually so we can understand the technical scope before suggesting an investment. You can add context in the final project description. {projectType === "website-redesign" && <>Website speed optimisation is available from {formatINR(2_500)} after we review the current site.</>}</div>
          )}
          {isEstimateEligible && projectType !== "ecommerce" && !answers.contentReady && <p className="mt-4 text-xs text-slate-muted">Content readiness is optional context; it does not change the package estimate.</p>}
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Configure additional functionality.</h2>
          <p className="mt-2 text-sm text-slate-muted">Only options not already included in your selected package are shown. Included features will not be charged again.</p>
          {eligibleAddonOptions.length > 0 ? (
            <div className="mt-5 space-y-2.5">
              {eligibleAddonOptions.map((addon) => {
                const config = PRICING_CONFIG.addons.find((item) => item.id === addon.id);
                return <ToggleCard key={addon.id} selected={answers.selectedAddons.includes(addon.id)} title={addon.title} description={addon.description} price={config ? config.unit === "from" ? `From ${formatINR(config.price)}` : formatINR(config.price) : undefined} onClick={() => toggleList("selectedAddons", addon.id)} />;
              })}
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-mist-border bg-white p-4 text-sm leading-relaxed text-slate-muted">No fixed-price add-ons are offered for this project type. We&apos;ll review requested functionality as part of the custom scope. Complex integrations and WhatsApp API automation are quoted separately.</div>
          )}
          {projectType === "ecommerce" && <p className="mt-4 rounded-xl bg-ice-mist/70 p-3 text-xs leading-relaxed text-dark-surface/80">Payment integration is included in Starter E-commerce, so it is not listed as an extra charge.</p>}
          {isEstimateEligible && <p className="mt-4 rounded-xl bg-ice-mist/70 p-3 text-xs leading-relaxed text-dark-surface/80">Standard WhatsApp click-to-chat is included at no extra charge. WhatsApp Business API automation requires a custom quotation.</p>}
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">When would you like to start?</h2>
          <p className="mt-2 text-sm text-slate-muted">Timeline and budget help us understand the project. They do not increase or reduce the calculated amount.</p>
          <div className="mt-5 space-y-5">
            <fieldset><legend className="text-sm font-semibold">Preferred timeline *</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{TIMELINES.map((value) => <Choice key={value} selected={answers.timeline === value} label={value} onClick={() => update("timeline", value)} />)}</div></fieldset>
            <fieldset><legend className="text-sm font-semibold">Approximate budget *</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{BUDGETS.map((value) => <Choice key={value} selected={answers.budget === value} label={value} onClick={() => update("budget", value)} />)}</div></fieldset>
            <fieldset><legend className="text-sm font-semibold">Business stage *</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{["New business or idea", "Existing business"].map((value) => <Choice key={value} selected={answers.businessStage === value} label={value} onClick={() => update("businessStage", value)} />)}</div></fieldset>
            {projectType === "website-redesign" && <label className="block text-sm font-semibold">Current website URL <span className="font-normal text-slate-muted">(optional)</span><input type="url" value={answers.existingWebsite} onChange={(event) => update("existingWebsite", event.target.value)} placeholder="https://example.com" className="mt-2 w-full rounded-xl border border-mist-border bg-white px-3.5 py-3 font-normal" /></label>}
          </div>
        </div>
      )}

      {error && <p role="alert" className="mt-5 text-sm font-medium text-red-700">{error}</p>}

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-mist-border pt-4">
        {step > 0 ? <button type="button" onClick={() => { setStep((current) => current - 1); setError(""); }} className="inline-flex items-center gap-1.5 text-sm font-semibold text-midnight-teal/75"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back</button> : <span className="text-xs text-slate-muted">No payment required</span>}
        <button type="button" onClick={continueFromStep} disabled={calculating} className="btn-primary group disabled:cursor-wait disabled:opacity-60">
          <span>{calculating ? "Calculating…" : step === 3 ? "See my estimate" : "Continue"}</span><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>
      {activeProject && <p className="mt-3 text-right text-xs text-slate-muted">Project: {activeProject.name}</p>}
    </section>
  );
}
