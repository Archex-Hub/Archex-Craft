import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Archex Craft.",
};

export default function PrivacyPage() {
  return (
    <section className="w-full bg-soft-white px-6 py-24 text-midnight-teal sm:px-10 lg:px-16 xl:px-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ocean-teal">
          Legal
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.025em] sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-6 text-base leading-relaxed text-dark-surface/80">
          Archex Craft collects only the information you choose to share when
          contacting us for project enquiries or studio discussions. We do not
          sell or rent your personal information to third parties.
        </p>
        <p className="mt-4 text-base leading-relaxed text-dark-surface/80">
          If you have any questions about how your information is handled or
          would like us to remove your contact details, email{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-ocean-teal underline underline-offset-4 hover:text-aqua-splash"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <div className="mt-10">
          <Link
            href="/"
            className="text-sm font-semibold text-midnight-teal underline underline-offset-4 hover:text-ocean-teal"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
