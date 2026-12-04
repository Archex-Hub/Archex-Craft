"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CONTACT_EMAIL, ENQUIRY_NEEDS } from "@/data/site-content";

interface FormState {
  name: string;
  email: string;
  need: string;
  details: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  need?: string;
}

export function EnquiryForm({ defaultNeed = "" }: { defaultNeed?: string }) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    need: defaultNeed,
    details: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = "Please enter your name.";
    }
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.need) {
      next.need = "Please choose what you need.";
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmitted(true);
  }

  const mailtoSubject = encodeURIComponent(
    `Project Enquiry: ${form.need || "General"} — ${form.name}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nNeed: ${form.need}\n\nDetails:\n${
      form.details || "(Not provided)"
    }`
  );

  if (submitted) {
    return (
      <div
        role="status"
        className="glass-light rounded-2xl p-8 text-midnight-teal sm:p-10"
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
            <p className="text-base leading-relaxed text-dark-surface/85">
              Your enquiry for <span className="font-semibold">{form.need}</span> is ready.
              Since this frontend is not yet connected to an email backend, click below to
              open your email client directly or write to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-ocean-teal underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="inline-flex items-center gap-2 rounded-xl bg-cta-gradient px-5 py-2.5 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <span>Send via Email App</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-sm font-medium text-ocean-teal underline underline-offset-4 hover:text-midnight-teal"
              >
                Edit details
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-light space-y-5 rounded-2xl p-6 text-midnight-teal sm:p-8"
    >
      <div>
        <label htmlFor="enquiry-name" className="block text-sm font-semibold text-midnight-teal">
          Name
        </label>
        <input
          id="enquiry-name"
          name="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, name: e.target.value }));
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder="Your name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "enquiry-name-error" : undefined}
          className="mt-2 w-full rounded-xl border border-mist-border bg-white px-4 py-3 text-base text-midnight-teal placeholder:text-slate-muted/75 focus:border-ocean-teal focus:outline-none"
        />
        {errors.name && (
          <p id="enquiry-name-error" className="mt-1.5 text-sm text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enquiry-email" className="block text-sm font-semibold text-midnight-teal">
          Email
        </label>
        <input
          id="enquiry-email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, email: e.target.value }));
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          placeholder="you@company.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "enquiry-email-error" : undefined}
          className="mt-2 w-full rounded-xl border border-mist-border bg-white px-4 py-3 text-base text-midnight-teal placeholder:text-slate-muted/75 focus:border-ocean-teal focus:outline-none"
        />
        {errors.email && (
          <p id="enquiry-email-error" className="mt-1.5 text-sm text-red-700">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enquiry-need" className="block text-sm font-semibold text-midnight-teal">
          What do you need?
        </label>
        <select
          id="enquiry-need"
          name="need"
          value={form.need}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, need: e.target.value }));
            if (errors.need) setErrors((prev) => ({ ...prev, need: undefined }));
          }}
          aria-invalid={Boolean(errors.need)}
          aria-describedby={errors.need ? "enquiry-need-error" : undefined}
          className="mt-2 w-full rounded-xl border border-mist-border bg-white px-4 py-3 text-base text-midnight-teal focus:border-ocean-teal focus:outline-none"
        >
          <option value="">Select an option</option>
          {ENQUIRY_NEEDS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.need && (
          <p id="enquiry-need-error" className="mt-1.5 text-sm text-red-700">
            {errors.need}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="enquiry-details" className="block text-sm font-semibold text-midnight-teal">
          Tell us a little about it{" "}
          <span className="font-normal text-slate-muted">(Optional)</span>
        </label>
        <textarea
          id="enquiry-details"
          name="details"
          rows={4}
          value={form.details}
          onChange={(e) => setForm((prev) => ({ ...prev, details: e.target.value }))}
          placeholder="A few lines about your idea, problem, or timeline."
          className="mt-2 w-full rounded-xl border border-mist-border bg-white px-4 py-3 text-base text-midnight-teal placeholder:text-slate-muted/75 focus:border-ocean-teal focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cta-gradient px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
      >
        <span>Let&apos;s Talk</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </button>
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
