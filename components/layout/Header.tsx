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

  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "top-0 z-30 w-full transition-colors duration-300",
        isHome ? "fixed left-0 right-0" : "sticky",
        scrolled
          ? "border-b border-hairline bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-18 w-full items-center justify-between px-[clamp(20px,4vw,64px)]">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 font-display text-2xl uppercase tracking-wide text-bone transition-opacity hover:opacity-85 sm:text-3xl"
        >
          <span>{SITE.name}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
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
                  <Link
                    href={item.href}
                    onClick={closeMenus}
                    className={cn(
                      "inline-flex min-h-[44px] items-center rounded-full pl-4 pr-1 py-2 text-sm font-medium transition-colors",
                      isActive ? "text-coral" : "text-bone/80 hover:text-bone"
                    )}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle services menu"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={cn(
                      "inline-flex min-h-[44px] items-center justify-center rounded-full px-2 py-2 transition-colors",
                      isActive ? "text-coral" : "text-bone/80 hover:text-bone"
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        servicesOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 top-full pt-2"
                      >
                        <div className="w-64 rounded-2xl border border-hairline bg-surface p-2 shadow-2xl">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={closeMenus}
                              className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-bone transition-colors hover:bg-surface-subtle"
                            >
                              <span>{sub.label}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-coral" />
                            </Link>
                          ))}
                          <div className="mt-1 border-t border-hairline pt-1">
                            <Link
                              href="/services"
                              className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-wider text-coral hover:bg-surface-subtle"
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
                  "inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive ? "text-coral" : "text-bone/80 hover:text-bone"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-bone transition-colors hover:border-bone/40 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
            className="fixed inset-0 top-18 z-40 flex flex-col justify-between bg-ink px-6 pb-8 pt-6 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {SITE.nav.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: prefersReduced ? 0 : idx * 0.05, duration: 0.35 }}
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
                    <div className="mt-1 flex flex-col gap-1 pl-3 pb-2">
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
