"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";

export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const syncVisibility = () => {
      if (document.hidden) {
        document.documentElement.setAttribute("data-tab-hidden", "true");
      } else {
        document.documentElement.removeAttribute("data-tab-hidden");
      }
    };

    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      document.documentElement.removeAttribute("data-tab-hidden");
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
