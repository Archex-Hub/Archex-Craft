"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function SitePreloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }

    let cancelled = false;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const startTime = performance.now();

    const finish = () => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, 2050 - elapsed);
      hideTimer = setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, remaining);
    };

    const waitForFonts =
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready
        : Promise.resolve();

    const waitForWindowLoad = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve();
        return;
      }
      window.addEventListener("load", () => resolve(), { once: true });
    });

    const safetyCap = setTimeout(finish, 2600);

    Promise.all([waitForFonts, waitForWindowLoad]).then(() => {
      clearTimeout(safetyCap);
      finish();
    });

    return () => {
      cancelled = true;
      clearTimeout(safetyCap);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-preloader"
          aria-hidden="true"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.9, ease: EASE_SMOOTH },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight-teal px-6 will-change-transform"
        >
          {/* Ambient Coral glow */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-aqua-splash/10 blur-3xl" />

          <div className="relative flex flex-col items-center">
            {/* Polished Archex Craft Geometric Logo (compositor-thread animation) */}
            <svg
              viewBox="0 0 100 84"
              fill="none"
              className="h-20 w-24 sm:h-24 sm:w-28"
            >
              <defs>
                <linearGradient id="pre-main" x1="10" y1="8" x2="68" y2="74" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#EADCE4" />
                </linearGradient>
                <linearGradient id="pre-arch" x1="29" y1="42" x2="90" y2="74" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#FFD3C8" />
                  <stop offset="100%" stopColor="#FF5A3D" />
                </linearGradient>
                <linearGradient id="pre-tri" x1="59" y1="54" x2="59" y2="74" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FF7A59" />
                  <stop offset="100%" stopColor="#D93848" />
                </linearGradient>
              </defs>

              <path
                d="M10 74L50 8L68 37.7H54.5L50 30.2L23.5 74H10Z"
                fill="url(#pre-main)"
                className="animate-preloader-rise"
                style={{ animationDelay: "0ms" }}
              />

              <path
                d="M29 74L44.2 48.8C46.8 44.5 50.6 42.5 55.8 42.5H70.9L90 74H76.5L63.5 52.5H54.2C52.1 52.5 50.6 53.4 49.4 55.4L42 74H29Z"
                fill="url(#pre-arch)"
                className="animate-preloader-rise"
                style={{ animationDelay: "120ms" }}
              />

              <path
                d="M47 74L59 54.5L71 74H47Z"
                fill="url(#pre-tri)"
                className="animate-preloader-rise"
                style={{ animationDelay: "220ms" }}
              />
            </svg>

            {/* Wordmark */}
            <p
              className="animate-preloader-rise mt-5 text-[16px] font-bold tracking-[0.14em] text-white sm:text-[18px]"
              style={{ animationDelay: "260ms" }}
            >
              ARCHEX CRAFT<span className="text-aqua-splash">.</span>
            </p>

            {/* Single continuous compositor-thread progress bar */}
            <div className="mt-5 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
              <div className="animate-preloader-bar h-full w-full bg-gradient-to-r from-ocean-teal via-aqua-splash to-white" />
            </div>
          </div>

          {/* Leading Coral edge line during curtain exit */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-aqua-splash/70 to-transparent" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
