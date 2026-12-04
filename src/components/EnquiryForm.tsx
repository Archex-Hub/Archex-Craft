"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { CONTACT_EMAIL, ENQUIRY_NEEDS } from "@/data/site-content";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/moedkeal";
const FORM_NAME = "Archex Craft — Project Enquiry";
const TOTAL_STEPS = 4;
const MAX_DETAILS_CHARS = 500;

interface FormState {
  need: string;
  name: string;
  email: string;
  details: string;
}

export function EnquiryForm({ defaultNeed = "" }: { defaultNeed?: string }) {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [form, setForm] = useState<FormState>({
    need: defaultNeed,
    name: "",
    email: "",
    details: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validateStep(targetStep: number): string | null {
    if (targetStep === 0 && !form.need) {
      return "Please choose what you need.";
    }
    if (targetStep === 1 && !form.name.trim()) {
      return "Please enter your name.";
    }
    if (targetStep === 2) {
      if (!form.email.trim()) {
        return "Please enter your email address.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        return "Please enter a valid email address.";
      }
    }
    if (targetStep === 3 && form.details.length > MAX_DETAILS_CHARS) {
      return `Please keep your message within ${MAX_DETAILS_CHARS} characters.`;
    }
    return null;
  }

  function handleNext() {
    const err = validateStep(step);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setDirection(1);
    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS - 1));
  }

  function handleBack() {
    setError(null);
    setDirection(-1);
    setStep((prev) => Math.max(prev - 1, 0));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < TOTAL_STEPS - 1) {
      handleNext();
      return;
    }
    const err = validateStep(step);
    if (err) {
      setError(err);
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          formName: FORM_NAME,
          _subject: `${FORM_NAME}: ${form.need} — ${form.name}`,
          need: form.need,
          name: form.name.trim(),
          email: form.email.trim(),
          details: form.details.trim() || "(Not provided)",
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as
          | { errors?: { message?: string }[] }
          | null;
        const message =
          data?.errors?.map((item) => item.message).filter(Boolean).join(", ") ||
          "Could not send enquiry. Please try again or email us directly.";
        setError(message);
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Network error while sending. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="glass-light rounded-2xl p-6 text-midnight-teal sm:p-8"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-ocean-teal"
            aria-hidden="true"
          />
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-midnight-teal">
              Thanks, {form.name}.
            </h2>
            <p className="text-[15.5px] leading-relaxed text-dark-surface/85">
              We&apos;ve received your enquiry for{" "}
              <span className="font-semibold">{form.need}</span> and will reply
              within one business day. If you&apos;d like to add anything else,
              you can also email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-ocean-teal underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(0);
                  setForm({ need: defaultNeed, name: "", email: "", details: "" });
                }}
                className="cursor-pointer text-sm font-semibold text-ocean-teal underline underline-offset-4 hover:text-midnight-teal"
              >
                Send another enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progressPercent = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-light rounded-2xl p-4 text-midnight-teal sm:p-8"
    >
      {/* Progress Header */}
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] sm:text-[12px]">
          <span className="text-ocean-teal">
            Question 0{step + 1} / 0{TOTAL_STEPS}
          </span>
          <span className="hidden text-slate-muted sm:inline">
            {step === TOTAL_STEPS - 1 ? "Final step" : "Quick enquiry"}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-mist-border/80 sm:mt-2.5">
          <div
            className="h-full rounded-full bg-cta-gradient transition-[width] duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* One-by-One Question Stage */}
      <div className="min-h-[168px] sm:min-h-[210px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: direction * 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 0 && (
              <div>
                <p className="text-[18px] font-bold leading-snug tracking-[-0.015em] text-midnight-teal sm:text-[22px]">
                  What are you looking to build?
                </p>
                <p className="mt-1 hidden text-[14px] text-slate-muted sm:block">
                  Pick the closest fit—we can refine details later.
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2 sm:mt-4 sm:grid sm:grid-cols-2">
                  {ENQUIRY_NEEDS.map((option) => {
                    const selected = form.need === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, need: option }));
                          setError(null);
                        }}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[13.5px] font-medium transition-all sm:px-3.5 sm:py-2.5 sm:text-[14px] ${
                          selected
                            ? "border-ocean-teal bg-midnight-teal text-white shadow-sm"
                            : "border-mist-border bg-white/90 text-midnight-teal hover:border-aqua-splash/60 hover:bg-white"
                        }`}
                      >
                        <span>{option}</span>
                        {selected && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-aqua-splash sm:h-4 sm:w-4" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-[18px] font-bold leading-snug tracking-[-0.015em] text-midnight-teal sm:text-[22px]"
                >
                  What&apos;s your name?
                </label>
                <p className="mt-1 hidden text-[14px] text-slate-muted sm:block">
                  So we know who we&apos;re speaking with.
                </p>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (error) setError(null);
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(error)}
                  className="mt-3.5 w-full rounded-xl border border-mist-border bg-white px-4 py-3 text-base text-midnight-teal placeholder:text-slate-muted/75 focus:border-ocean-teal focus:outline-none sm:mt-4"
                />
              </div>
            )}

            {step === 2 && (
              <div>
                <label
                  htmlFor="enquiry-email"
                  className="block text-[18px] font-bold leading-snug tracking-[-0.015em] text-midnight-teal sm:text-[22px]"
                >
                  Where should we reply?
                </label>
                <p className="mt-1 hidden text-[14px] text-slate-muted sm:block">
                  We&apos;ll respond within one business day—no spam.
                </p>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (error) setError(null);
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(error)}
                  className="mt-3.5 w-full rounded-xl border border-mist-border bg-white px-4 py-3 text-base text-midnight-teal placeholder:text-slate-muted/75 focus:border-ocean-teal focus:outline-none sm:mt-4"
                />
              </div>
            )}

            {step === 3 && (
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="enquiry-details"
                    className="block text-[18px] font-bold leading-snug tracking-[-0.015em] text-midnight-teal sm:text-[22px]"
                  >
                    Tell us briefly about your idea
                  </label>
                  <span className="shrink-0 text-[12px] font-medium text-slate-muted">
                    Optional
                  </span>
                </div>
                <p className="mt-1 hidden text-[14px] text-slate-muted sm:block">
                  A short summary of your goal, problem, or timeline.
                </p>
                <textarea
                  id="enquiry-details"
                  name="details"
                  rows={4}
                  maxLength={MAX_DETAILS_CHARS}
                  value={form.details}
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      details: e.target.value.slice(0, MAX_DETAILS_CHARS),
                    }));
                    if (error) setError(null);
                  }}
                  placeholder="What are you looking to achieve?"
                  className="mt-3.5 w-full resize-none rounded-xl border border-mist-border bg-white px-4 py-3 text-base text-midnight-teal placeholder:text-slate-muted/75 focus:border-ocean-teal focus:outline-none sm:mt-4"
                />
                <div className="mt-1.5 flex justify-end text-[12px] font-medium text-slate-muted">
                  <span
                    className={
                      form.details.length >= MAX_DETAILS_CHARS
                        ? "text-ocean-teal"
                        : ""
                    }
                  >
                    {form.details.length} / {MAX_DETAILS_CHARS}
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {/* Navigation Footer */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-mist-border/80 pt-4 sm:mt-6 sm:gap-4 sm:pt-5">
        {step > 0 ? (
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-midnight-teal/75 transition-colors hover:text-ocean-teal"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>
        ) : (
          <span className="hidden text-[13px] text-slate-muted sm:inline">4 quick questions</span>
        )}

        {step < TOTAL_STEPS - 1 ? (
          <button
            type="submit"
            className={`btn-primary group cursor-pointer justify-center ${
              step === 0 ? "w-full sm:w-auto" : "ml-auto"
            }`}
          >
            <span>Continue</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary group ml-auto cursor-pointer justify-center disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{submitting ? "Sending..." : "Send Enquiry"}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    </form>
  );
}

export function EnquiryFormFromQuery() {
  const searchParams = useSearchParams();
  const requestedNeed = searchParams.get("need") ?? "";
  const matchedNeed =
    ENQUIRY_NEEDS.find(
      (item) => item.toLowerCase() === requestedNeed.toLowerCase()
    ) ?? "";

  return <EnquiryForm key={matchedNeed} defaultNeed={matchedNeed} />;
}
