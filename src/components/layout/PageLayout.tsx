import type { ReactNode } from "react";

export type SectionTone = "soft-white" | "ice-mist" | "light-gradient" | "midnight" | "hero";

const TONE_CLASSES: Record<SectionTone, string> = {
  "soft-white": "bg-soft-white text-midnight-teal",
  "ice-mist": "bg-ice-mist text-midnight-teal",
  "light-gradient": "bg-light-gradient text-midnight-teal",
  midnight: "bg-midnight-teal text-white",
  hero: "bg-hero-gradient text-white",
};

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Standard horizontal container matching the landing page alignment:
 * `w-full px-3 sm:px-5 lg:px-8 xl:px-10`.
 */
export function Container({ children, className = "" }: ContainerProps) {
  return <div className={`site-container ${className}`.trim()}>{children}</div>;
}

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  compact?: boolean;
  accent?: boolean;
  accentOpacity?: "default" | "soft";
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

/**
 * Standard full-width page section with consistent vertical rhythm,
 * optional top accent hairline, and aligned inner container.
 */
export function Section({
  id,
  tone = "soft-white",
  compact = false,
  accent = true,
  accentOpacity = "default",
  className = "",
  containerClassName = "",
  children,
}: SectionProps) {
  const padClass = compact ? "section-pad-compact" : "section-pad";
  const accentClass = accentOpacity === "soft" ? "section-top-accent opacity-50" : "section-top-accent";

  return (
    <section
      id={id}
      className={`relative w-full overflow-x-clip ${TONE_CLASSES[tone]} ${padClass} ${className}`.trim()}
    >
      {accent && <div aria-hidden="true" className={accentClass} />}
      <div className={`site-container ${containerClassName}`.trim()}>{children}</div>
    </section>
  );
}

interface PageHeroProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

/**
 * Standard subpage hero band that clears the fixed SiteHeader cleanly
 * and aligns content to `.site-container`.
 */
export function PageHero({
  children,
  className = "",
  containerClassName = "",
}: PageHeroProps) {
  return (
    <section
      className={`bg-hero-gradient relative w-full overflow-x-clip page-hero-pad text-white ${className}`.trim()}
    >
      <div className={`site-container ${containerClassName}`.trim()}>{children}</div>
    </section>
  );
}
