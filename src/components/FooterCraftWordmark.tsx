export function FooterCraftWordmark() {
  return (
    <div className="group relative w-full overflow-x-clip pt-6 pb-3 select-none">
      {/* Subtle static centered ambient glow, feathered vertically */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 50% 55%, rgba(255, 90, 61, 0.06), transparent 70%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 25%, black 82%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 25%, black 82%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Muted gradient wordmark with minimal glow */}
      <div className="relative flex w-full items-center justify-center px-4 sm:px-8">
        <p
          aria-label="Craft"
          className="bg-gradient-to-b from-white/26 via-white/12 to-transparent bg-clip-text text-center text-[clamp(4.5rem,20vw,18rem)] font-bold leading-[0.84] tracking-[-0.04em] text-transparent drop-shadow-[0_0_10px_rgba(255,90,61,0.12)] transition-all duration-500 group-hover:from-white/42 group-hover:via-[#FFD3C8]/25"
        >
          CRAF<span className="inline-block pl-[0.07em]">T</span>
        </p>
      </div>
    </div>
  );
}
