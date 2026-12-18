"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-4 z-40 flex justify-center px-4">
      {/* Desktop Pill Dropdown Nav */}
      <nav
        aria-label="Primary"
        className={cn(
          "pointer-events-auto hidden items-center gap-1 rounded-full border p-1.5 backdrop-blur-md transition-all duration-300 md:flex",
          scrolled
            ? "border-hairline bg-surface/95 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
            : "border-hairline/80 bg-surface/75 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
        )}
      >
        {SITE.nav.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          if (item.children) {
            return (
              <div
                key={item.href}
                className="relative flex items-center"
                onMouseLeave={() => setServicesOpen(false)}
              >
                <div
                  className={cn(
                    "relative inline-flex items-center rounded-full transition-colors",
                    isActive
                      ? "bg-coral text-bone"
                      : "text-bone/80 hover:bg-surface-subtle hover:text-bone"
                  )}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenus}
                    className="inline-flex min-h-[38px] items-center rounded-l-full pl-4 pr-1 py-1.5 text-sm font-medium"
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle services menu"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className="inline-flex min-h-[38px] items-center justify-center rounded-r-full pl-1 pr-3 py-1.5"
                  >
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        servicesOpen && "rotate-180"
                      )}
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={
                        prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }
                      }
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full -translate-x-1/2 pt-2.5"
                    >
                      <div className="w-60 rounded-2xl border border-hairline bg-surface/95 p-1.5 shadow-2xl backdrop-blur-md">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={closeMenus}
                            className="flex min-h-[42px] items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium text-bone transition-colors hover:bg-surface-subtle"
                          >
                            <span>{sub.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-coral" />
                          </Link>
                        ))}
                        <div className="mt-1 border-t border-hairline pt-1">
                          <Link
                            href="/services"
                            onClick={closeMenus}
                            className="flex min-h-[40px] items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-coral transition-colors hover:bg-surface-subtle"
                          >
                            <span>All services</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative inline-flex min-h-[38px] items-center rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-coral text-bone"
                  : "text-bone/80 hover:bg-surface-subtle hover:text-bone"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Mobile Pill Trigger */}
      <div className="pointer-events-auto flex w-full justify-end md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-hairline bg-surface/85 px-4 text-xs font-semibold uppercase tracking-wider text-bone shadow-lg backdrop-blur-md transition-colors hover:border-coral/60"
        >
          <span>{mobileOpen ? "Close" : "Menu"}</span>
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto fixed inset-0 z-30 flex flex-col justify-between bg-ink px-6 pb-8 pt-24 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {SITE.nav.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReduced ? 0 : idx * 0.05,
                    duration: 0.35,
                  }}
                  className="border-b border-hairline py-2"
                >
                  <Link
                    href={item.href}
                    onClick={closeMenus}
                    className={cn(
                      "flex min-h-[44px] items-center justify-between font-display text-4xl uppercase tracking-tight",
                      (item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href))
                        ? "text-coral"
                        : "text-bone"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-coral" />
                  </Link>
                  {item.children && (
                    <div className="mt-1 flex flex-col gap-1 pb-2 pl-3">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={closeMenus}
                          className="inline-flex min-h-[44px] items-center text-sm text-muted hover:text-bone"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-6">
              <a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-hairline px-6 text-sm font-semibold text-bone"
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
