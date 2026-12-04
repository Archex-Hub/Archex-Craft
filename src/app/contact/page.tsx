import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { EnquiryForm, EnquiryFormFromQuery } from "@/components/EnquiryForm";
import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from "@/data/site-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Archex Craft. Share your idea in four quick questions or email hello@archexweb.in.",
};

export default function ContactPage() {
  return (
    <section className="bg-hero-gradient relative w-full pt-22 pb-10 text-white sm:pt-32 sm:pb-14 lg:pt-36 lg:pb-16">
      {/* Ambient glow hidden on mobile to keep rendering lightweight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-12 hidden h-80 w-80 rounded-full bg-aqua-splash/12 blur-3xl sm:block"
      />
      <div className="site-container relative grid items-start gap-5 sm:gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left: Compact Headline on Mobile; Full Context + Email on Desktop */}
        <div className="space-y-3 sm:space-y-5 lg:col-span-5">
          <p className="editorial-kicker hidden text-aqua-splash sm:block">
            Contact
          </p>
          <h1 className="text-[32px] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-[50px] lg:text-[58px]">
            Have an idea?{" "}
            <span className="text-aqua-splash">Let&apos;s build it.</span>
          </h1>
          <p className="hidden max-w-md text-[16.5px] font-normal leading-[1.65] text-white/80 sm:block sm:text-[17.5px]">
            No lengthy project brief needed. Answer four quick questions and
            we&apos;ll reply with clear next steps within one business day.
          </p>

          {/* Desktop email & WhatsApp block (shown below form on mobile to keep form first) */}
          <div className="hidden space-y-4 border-t border-white/12 pt-5 lg:block">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60">
                Prefer email directly?
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-1.5 inline-flex items-center gap-2 text-[17px] font-medium text-aqua-splash transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60">
                Or message on WhatsApp
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-2 text-[17px] font-medium text-[#25D366] transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{WHATSAPP_NUMBER}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Immediate Above-the-Fold 4-Step Enquiry Form */}
        <div className="lg:col-span-7">
          <Suspense fallback={<EnquiryForm />}>
            <EnquiryFormFromQuery />
          </Suspense>

          {/* Compact mobile-only direct email & WhatsApp links below the form */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] text-white/70 lg:hidden">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 font-medium text-aqua-splash underline underline-offset-4 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <span aria-hidden="true" className="text-white/30">·</span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#25D366] underline underline-offset-4 hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp {WHATSAPP_NUMBER}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
