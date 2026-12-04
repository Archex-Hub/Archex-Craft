import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail } from "lucide-react";
import { EnquiryForm, EnquiryFormFromQuery } from "@/components/EnquiryForm";
import { CONTACT_EMAIL } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Archex Craft. Share your idea in four quick fields or email hello@archexweb.in.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-hero-gradient pt-32 pb-20 text-white sm:pt-40 sm:pb-24">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20">
          <p className="text-[15px] font-medium text-aqua-splash">Contact</p>
          <h1 className="mt-4 max-w-4xl text-[40px] font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-[54px] lg:text-[68px]">
            Have an idea? Let&apos;s build it.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] font-normal leading-[1.65] text-white/80 sm:text-[18px]">
            Tell us what you need. We&apos;ll help you figure out the next step.
          </p>
        </div>
      </section>

      <section className="bg-light-gradient py-20 text-midnight-teal sm:py-24">
        <div className="grid w-full gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-16 xl:px-20">
          <div className="space-y-6 lg:col-span-5">
            <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.015em] text-midnight-teal sm:text-[38px]">
              Quick enquiry
            </h2>
            <p className="text-[17px] font-normal leading-[1.65] text-dark-surface/85">
              No lengthy project brief needed. Share the basics and we&apos;ll reply with
              clear next steps.
            </p>

            <div className="rounded-2xl border border-mist-border bg-white/75 p-6">
              <p className="text-sm font-medium text-ocean-teal">
                Direct email
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-2 inline-flex items-center gap-2 text-lg font-medium text-midnight-teal transition-colors hover:text-ocean-teal"
              >
                <Mail className="h-4 w-4 text-ocean-teal" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<EnquiryForm />}>
              <EnquiryFormFromQuery />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
