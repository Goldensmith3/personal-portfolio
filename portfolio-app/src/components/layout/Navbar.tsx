"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

const MOBILE_NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
] as const;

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

  const isHome = pathname === "/";
  const isContactActive = isHome
    ? activeSection === "lets-build"
    : pathname === "/contact";

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const targetSection = ROUTE_TO_SECTION[href];
    if (isHome && targetSection) {
      e.preventDefault();
      scrollTo(targetSection === "hero" ? 0 : `#${targetSection}`, {
        offset: -84,
      });
    }
  };

  const resolveHref = (href: string) => {
    if (isHome) return href;
    const targetSection = ROUTE_TO_SECTION[href];
    if (!targetSection || targetSection === "hero") return "/";
    return `/#${targetSection}`;
  };

  return (
    <header className="sticky top-0 z-40 w-full pointer-events-none pt-[max(8px,env(safe-area-inset-top))] pb-2 px-[max(12px,env(safe-area-inset-left))] pr-[max(12px,env(safe-area-inset-right))] md:pointer-events-auto md:px-0 md:pb-0 md:pt-[env(safe-area-inset-top)] md:border-b md:border-outline-variant/80 md:bg-surface/95 md:backdrop-blur-sm">
      {/* Mobile Floating Glass Navigation Bar (< 768px) */}
      <div className="pointer-events-auto md:hidden mx-auto w-full max-w-lg rounded-2xl border border-[#CEC3E2]/90 bg-[#FAF9FC]/85 backdrop-blur-md shadow-[0_8px_24px_-12px_rgba(20,17,38,0.16),0_2px_6px_-2px_rgba(124,58,237,0.08)] px-2.5 min-[390px]:px-3 py-1.5 flex items-center justify-between gap-2">
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          aria-label={`${siteProfile.fullName} — Home`}
          className="flex items-center gap-2 shrink-0 min-w-0 rounded-xl py-1 pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
        >
          <div className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_4px_12px_-4px_rgba(37,99,235,0.4)]">
            <span className="font-headline text-xs font-bold text-on-primary">
              {siteProfile.monogram}
            </span>
          </div>
          <span className="hidden min-[375px]:block font-headline text-[12px] min-[400px]:text-[13px] font-semibold leading-tight text-on-surface whitespace-nowrap">
            {siteProfile.fullName}
          </span>
        </Link>

        <nav
          aria-label="Mobile Primary"
          className="flex items-center gap-0.5 min-[390px]:gap-1 rounded-xl bg-[#E4DDF1]/80 border border-[#D8CDE9]/90 p-0.5 shrink-0"
        >
          {MOBILE_NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.href, activeSection);
            return (
              <Link
                key={item.href}
                href={resolveHref(item.href)}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex items-center justify-center min-h-[40px] px-2 min-[390px]:px-2.5 rounded-[10px] font-body text-[12px] min-[390px]:text-[13px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light motion-reduce:transition-none",
                  active
                    ? "bg-[#FAF9FC] text-[#1D4ED8] font-semibold shadow-[0_1px_4px_-1px_rgba(20,17,38,0.12)]"
                    : "text-on-surface-variant hover:text-on-surface active:bg-[#D8CDE9]/60",
                )}
              >
                <span>{item.label}</span>
                {active ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2 right-2 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Desktop Sticky Header Container (>= 768px — visually & functionally preserved) */}
      <div className="hidden md:flex max-w-6xl mx-auto md:px-gutter-xl lg:px-page-margin py-3.5 items-center justify-between gap-gutter-md">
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
          <div className="sr-only lg:not-sr-only lg:flex lg:flex-col min-w-0">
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
          className="relative isolate flex items-center gap-gutter-xs bg-background/75 p-gutter-xs rounded border border-outline-variant"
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

        {/* Right Controls: Contact CTA */}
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
            <span>Contact Me</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
