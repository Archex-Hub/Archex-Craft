"use client";

import { motion, useReducedMotion } from "motion/react";
import { PROCESS_STEPS } from "@/data/site-content";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProcessTimeline() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mt-14">
      {/* Desktop horizontal connector */}
      <div
        aria-hidden="true"
        className="absolute top-6 right-12 left-12 hidden h-px bg-white/10 md:block"
      >
        <motion.div
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{ originX: 0 }}
          className="h-full w-full bg-gradient-to-r from-aqua-splash via-ocean-teal to-aqua-splash/40"
        />
      </div>

      <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
        {PROCESS_STEPS.map((item, idx) => (
          <motion.li
            key={item.step}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE }}
            className="relative flex flex-col gap-3 rounded-2xl border border-dark-surface bg-white/[0.03] p-6 md:border-0 md:bg-transparent md:p-0"
          >
            <div className="flex items-center gap-3">
              <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-aqua-splash/35 bg-midnight-teal text-base font-bold text-aqua-splash shadow-[0_0_24px_rgba(133,206,209,0.12)]">
                {item.step}
              </span>
            </div>
            <h3 className="mt-2 text-[22px] font-medium leading-[1.3] text-white">
              {item.title}
            </h3>
            <p className="text-[16px] font-normal leading-[1.6] text-white/75">
              {item.note}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
