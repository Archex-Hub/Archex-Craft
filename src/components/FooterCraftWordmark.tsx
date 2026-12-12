export function FooterCraftWordmark() {
  return (
    <div className="relative w-full overflow-x-clip pt-6 pb-3 select-none">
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

      {/* The hover target matches the wordmark; its highlight is clipped to the letters. */}
      <div className="site-container relative flex items-center justify-center">
        <div className="relative grid place-items-center">
          <p
            aria-label="Craft"
            className="col-start-1 row-start-1 bg-gradient-to-b from-white/26 via-white/12 to-transparent bg-clip-text text-center text-[clamp(4.5rem,20vw,18rem)] font-bold leading-[0.84] tracking-[-0.04em] text-transparent drop-shadow-[0_0_10px_rgba(255,90,61,0.12)]"
          >
            CRAF<span className="inline-block pl-[0.07em]">T</span>
          </p>

          <p
            aria-hidden="true"
            className="footer-craft-highlight pointer-events-none col-start-1 row-start-1 bg-clip-text text-center text-[clamp(4.5rem,20vw,18rem)] font-bold leading-[0.84] tracking-[-0.04em] text-transparent opacity-0"
          >
            CRAF<span className="inline-block pl-[0.07em]">T</span>
          </p>
        </div>
      </div>
    </div>
  );
}
