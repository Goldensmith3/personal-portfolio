"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  useSmoothScroll,
  type SectionId,
} from "@/components/motion/SmoothScrollContext";
import { UiIcon } from "@/components/ui/Icons";
import { primaryNavItems, siteProfile } from "@/data/site";
import { cn } from "@/lib/utils";

const ROUTE_TO_SECTION: Record<string, SectionId> = {
  "/": "hero",
  "/about": "about",
  "/expertise": "expertise",
  "/projects": "projects",
  "/experience": "experience",
  "/contact": "lets-build",
};

function isRouteActive(
  pathname: string,
  href: string,
  activeSection: SectionId,
): boolean {
  if (pathname === "/") {
    if (activeSection === "architecture-lab" && href === "/expertise") {
      return true;
    }
    return ROUTE_TO_SECTION[href] === activeSection;
  }
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const { activeSection, scrollTo } = useSmoothScroll();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileMenuOpen = openPathname === pathname;

  const isHome = pathname === "/";
  const isContactActive = isHome
    ? activeSection === "lets-build"
    : pathname === "/contact";

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPathname(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const targetSection = ROUTE_TO_SECTION[href];
    if (isHome && targetSection) {
      e.preventDefault();
      setOpenPathname(null);
      window.setTimeout(() => {
        scrollTo(targetSection === "hero" ? 0 : `#${targetSection}`, {
          offset: -84,
        });
      }, 40);
    } else {
      setOpenPathname(null);
    }
  };

  const resolveHref = (href: string) => {
    if (isHome) return href;
    const targetSection = ROUTE_TO_SECTION[href];
    if (!targetSection || targetSection === "hero") return "/";
    return `/#${targetSection}`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant/80 bg-surface/95 backdrop-blur-sm pt-[env(safe-area-inset-top)]">
      <div className="max-w-6xl mx-auto px-[max(16px,env(safe-area-inset-left))] pr-[max(16px,env(safe-area-inset-right))] md:px-gutter-xl lg:px-page-margin py-3.5 flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          className="flex items-center gap-gutter-sm md:gap-gutter-md group min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded-sm"
        >
          <div className="w-10 h-10 shrink-0 rounded bg-gradient-to-br from-primary to-secondary flex items-center justify-center electric-glow transition-transform duration-200 group-hover:scale-105">
            <span className="font-headline text-label-lg text-on-primary">
              {siteProfile.monogram}
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-label-lg text-on-surface truncate transition-colors duration-200 group-hover:text-primary-light">
              {siteProfile.fullName}
            </span>
            <span className="font-mono text-label-mono uppercase text-primary-light truncate">
              {siteProfile.role}
            </span>
          </div>
        </Link>

        {/* Desktop Pill Nav */}
        <nav
          className="relative isolate hidden md:flex items-center gap-gutter-xs bg-background/75 p-gutter-xs rounded border border-outline-variant"
          aria-label="Primary"
        >
          {primaryNavItems.map((item) => {
            const active = isRouteActive(pathname, item.href, activeSection);
            return (
              <Link
                key={item.href}
                href={resolveHref(item.href)}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative px-gutter-md py-gutter-xs rounded-sm font-body text-label-lg transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                  active
                    ? "text-primary-light"
                    : "text-on-surface-variant hover:text-primary-light hover:bg-surface-container/60",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="desktop-nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-sm bg-surface-container border border-primary-light/30 shadow-[0_0_16px_-6px_rgba(56,189,248,0.4)]"
                    aria-hidden="true"
                  />
                ) : null}

                <span className="relative z-10 inline-block transition-transform duration-200 ease-out group-hover:-translate-y-[1px]">
                  {item.label}
                </span>

                {/* Smooth Animated Hover / Active Underline */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute left-2.5 right-2.5 bottom-0.5 z-10 h-[2px] rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#7C3AED] transition-transform duration-200 ease-out origin-left",
                    active
                      ? "scale-x-100 opacity-90"
                      : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100 group-focus-visible:scale-x-100 group-focus-visible:opacity-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Contact CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            href={resolveHref("/contact")}
            onClick={(e) => handleNavClick(e, "/contact")}
            aria-current={isContactActive ? "page" : undefined}
            className={cn(
              "group inline-flex items-center gap-gutter-sm px-gutter-md lg:px-gutter-lg py-gutter-sm rounded bg-secondary text-on-secondary font-body text-label-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-primary hover:shadow-[0_10px_24px_-8px_rgba(56,189,248,0.45)] active:translate-y-0 active:scale-[0.97] focus-visible:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
              isContactActive && "ring-2 ring-primary-light",
            )}
          >
            <UiIcon
              name="mail"
              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
            />
            <span className="hidden sm:inline">Contact Me</span>
            <span className="sm:hidden">Contact</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden w-10 h-10 rounded bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary-light active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
          >
            <UiIcon
              name={mobileMenuOpen ? "close" : "menu"}
              className="w-5 h-5 text-primary-light"
            />
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile Primary"
            className="md:hidden overflow-hidden border-t border-outline-variant/70 bg-surface/95 backdrop-blur-xl"
          >
            <div className="px-gutter-md py-gutter-md flex flex-col gap-gutter-xs">
              {[...primaryNavItems, { label: "Contact Me", href: "/contact" }].map(
                (item, idx) => {
                  const active = isRouteActive(
                    pathname,
                    item.href,
                    activeSection,
                  );
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                    >
                      <Link
                        href={resolveHref(item.href)}
                        onClick={(e) => handleNavClick(e, item.href)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between px-gutter-md py-gutter-sm rounded-lg font-body text-label-lg border transition-colors active:scale-[0.99]",
                          active
                            ? "bg-primary/15 border-primary-light/40 text-primary-light"
                            : "bg-surface-container/60 border-outline-variant/60 text-on-surface-variant hover:text-on-surface",
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-label-mono text-primary-light/80">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                },
              )}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
