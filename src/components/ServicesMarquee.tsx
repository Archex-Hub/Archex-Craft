const MARQUEE_SERVICES = [
  "Website Development",
  "Web Applications",
  "Custom Software",
  "AI & Automation",
  "Mobile App Development",
  "E-commerce Development",
  "Business Systems",
] as const;

export function ServicesMarquee() {
  return (
    <section
      aria-labelledby="services-marquee-heading"
      className="w-full overflow-hidden bg-white pt-2 pb-2 text-midnight-teal sm:pt-4 sm:pb-4"
    >
      <div className="animate-marquee-left-slow flex w-max shrink-0 items-center group-hover:[animation-play-state:paused]">
        {[0, 1].map((dupIdx) => (
          <ul
            key={dupIdx}
            aria-hidden={dupIdx === 1}
            className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10"
          >
            {MARQUEE_SERVICES.map((service) => (
              <li
                key={`${dupIdx}-${service}`}
                className="flex shrink-0 items-center gap-7 sm:gap-10"
              >
                <span className="whitespace-nowrap text-[16px] font-medium text-midnight-teal transition-all duration-200 hover:text-ocean-teal hover:drop-shadow-[0_0_12px_rgba(133,206,209,0.8)] sm:text-[22px] lg:text-[24px]">
                  {service}
                </span>
                <span
                  aria-hidden="true"
                  className="select-none text-[18px] font-semibold leading-none text-aqua-splash sm:text-[22px]"
                >
                  *
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
