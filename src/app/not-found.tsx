import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-hero-gradient site-container flex min-h-[75vh] items-center justify-center py-32 text-center text-white">
      <div className="max-w-lg">
        <p className="text-[15px] font-medium text-aqua-splash">404</p>
        <h1 className="mt-4 text-[40px] font-bold leading-[1.06] tracking-[-0.02em] sm:text-[54px] lg:text-[64px]">
          Page not found.
        </h1>
        <p className="mt-4 text-base text-white/75">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-cta-gradient px-5 py-2.5 text-[14px] font-semibold text-white"
        >
          <span>Back to Home</span>
          <ArrowUpRight className="h-4 w-4 text-aqua-splash" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
