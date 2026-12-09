"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UiIcon } from "@/components/ui/Icons";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { primaryNavItems, siteProfile } from "@/data/site";
import { cn } from "@/lib/utils";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const isContactActive = pathname === "/contact";

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface/85 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          className="flex items-center gap-gutter-sm md:gap-gutter-md group min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded-sm"
        >
          <div className="w-10 h-10 shrink-0 rounded bg-gradient-to-br from-primary to-secondary flex items-center justify-center electric-glow">
            <span className="font-headline text-label-lg text-on-primary">
              {siteProfile.monogram}
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-label-lg text-on-surface truncate">
              {siteProfile.fullName}
            </span>
            <span className="font-mono text-label-mono uppercase text-primary-light truncate">
              {siteProfile.role}
            </span>
          </div>
        </Link>

        <nav
          className="hidden md:flex items-center gap-gutter-xs bg-background/70 p-gutter-xs rounded border border-outline-variant"
          aria-label="Primary"
        >
          {primaryNavItems.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-gutter-md py-gutter-xs rounded-sm font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                  active
                    ? "text-primary-light"
                    : "text-on-surface-variant hover:text-on-surface",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="desktop-nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-sm bg-surface-container -z-10"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <MagneticWrapper maxOffset={4}>
            <Link
              href="/contact"
              aria-current={isContactActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-gutter-sm px-gutter-md lg:px-gutter-lg py-gutter-sm rounded bg-secondary text-on-secondary font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                isContactActive
                  ? "ring-2 ring-primary-light"
                  : "hover:bg-primary",
              )}
            >
              <UiIcon name="mail" className="w-4 h-4 shrink-0" />
              <span>Contact Me</span>
            </Link>
          </MagneticWrapper>
        </div>
      </div>

      <nav
        className="flex md:hidden items-center justify-center flex-wrap gap-gutter-xs px-gutter-md pb-gutter-sm border-t border-outline-variant/60 pt-gutter-sm"
        aria-label="Mobile Primary"
      >
        {primaryNavItems.map((item) => {
          const active = isRouteActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "px-gutter-sm py-gutter-xs rounded-sm font-body text-body-sm transition-colors duration-state-change ease-state-change",
                active
                  ? "bg-surface-container text-primary-light"
                  : "text-on-surface-variant hover:text-on-surface",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
