"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { NAV_LINKS } from "@/data/site-content";

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 80;
    if (next !== scrolled) {
      setScrolled(next);
    }
  });

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8 lg:px-12">
      <div
        className={`mx-auto flex w-full items-center justify-between transition-[max-width,padding,background-color,border-color,box-shadow] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${scrolled
          ? "glass-nav max-w-[48rem] rounded-2xl px-5 py-2.5"
          : "max-w-[120rem] rounded-2xl border border-transparent px-2 py-3 sm:px-2 lg:px-4"
          }`}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[15px] font-bold tracking-[0.04em] text-white transition-opacity hover:opacity-85 sm:text-base"
        >
          <BrandMark className="h-6 w-6 shrink-0" />
          <span>
            ARCHEX CRAFT<span className="text-aqua-splash">.</span>
          </span>
        </Link>

        {/* Desktop navigation: strictly 4 links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[15px] font-medium transition-colors ${isActive ? "text-aqua-splash" : "text-white/80 hover:text-white"
                  }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-aqua-splash"
                  />
                )}
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 rounded-xl bg-cta-gradient px-3.5 py-1.5 text-[14px] font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              className="h-4 w-4 text-aqua-splash transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`glass-nav mx-auto mt-2 rounded-2xl p-5 md:hidden ${scrolled ? "max-w-3xl" : "w-full"
              }`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${isActive
                      ? "bg-white/10 text-aqua-splash"
                      : "text-white/90 hover:bg-white/5 hover:text-white"
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-cta-gradient px-4 py-2.5 text-[14px] font-semibold text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 text-aqua-splash" aria-hidden="true" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header >
  );
}
