import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Archex Craft.",
};

export default function TermsPage() {
  return (
    <section className="w-full bg-soft-white px-6 py-24 text-midnight-teal sm:px-10 lg:px-16 xl:px-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ocean-teal">
          Legal
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.025em] sm:text-5xl">
          Terms of Use
        </h1>
        <p className="mt-6 text-base leading-relaxed text-dark-surface/80">
          All content, designs, and materials on this website are provided by
          Archex Craft for informational purposes. Project scopes, deliverables,
          and intellectual property ownership are governed by individual client
          agreements.
        </p>
        <p className="mt-4 text-base leading-relaxed text-dark-surface/80">
          For questions regarding these terms, reach out to{" "}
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
