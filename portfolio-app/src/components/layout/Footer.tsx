"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScrollStagger } from "@/components/motion/ScrollChoreography";
import { useSmoothScroll } from "@/components/motion/SmoothScrollContext";
import { UiIcon } from "@/components/ui/Icons";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { siteProfile } from "@/data/site";

export function Footer() {
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();

  const handleLetsBuildClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      scrollTo("#lets-build", { offset: -84 });
    }
  };

  return (
    <footer className="border-t border-outline-variant bg-[#FAF9FC] md:bg-surface/85 relative z-10 pb-24 md:pb-[env(safe-area-inset-bottom)]">
      <ScrollStagger
        variant="drop"
        stagger={0.08}
        start="top 94%"
        desktopOnlyAnimation
        className="w-full max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg"
      >
        <div
          data-stagger
          className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg"
        >
          <div className="flex items-center gap-gutter-md">
            <div className="w-9 h-9 shrink-0 rounded bg-gradient-to-br from-primary to-secondary flex items-center justify-center electric-glow">
              <span className="font-headline text-label-lg text-on-primary">
                {siteProfile.monogram}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-label-lg text-on-surface">
                {siteProfile.fullName}
              </span>
              <span className="font-body text-body-sm text-on-surface-muted">
                {siteProfile.footerSubtitle}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <Link
              href={pathname === "/" ? "#lets-build" : "/#lets-build"}
              onClick={handleLetsBuildClick}
              className="font-body text-body-sm text-primary-light hover:text-on-surface transition-colors duration-state-change ease-state-change"
            >
              Let&apos;s Build Something
            </Link>

            {siteProfile.email ? (
              <a
                href={`mailto:${siteProfile.email}`}
                className="font-body text-body-sm text-on-surface-variant hover:text-primary-light transition-colors duration-state-change ease-state-change"
              >
                {siteProfile.email}
              </a>
            ) : (
              <span className="font-body text-body-sm text-on-surface-muted">
                Direct email pending
              </span>
            )}
            {siteProfile.socialLinks.map((social) =>
              social.href ? (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-sm text-on-surface-variant hover:text-primary-light transition-colors duration-state-change ease-state-change"
                >
                  {social.label}
                </a>
              ) : (
                <span
                  key={social.label}
                  className="font-body text-body-sm text-on-surface-muted"
                >
                  {social.label} (Pending)
                </span>
              ),
            )}

            <MagneticWrapper maxOffset={4}>
              <button
                type="button"
                onClick={() => scrollTo(0)}
                aria-label="Scroll back to top"
                className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded bg-surface-container border border-outline-variant font-mono text-[11px] uppercase tracking-wider text-primary-light hover:border-primary-light active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
              >
                <span>Back to Top</span>
                <UiIcon name="arrow_upward" className="w-3.5 h-3.5" />
              </button>
            </MagneticWrapper>
          </div>
        </div>

        <div
          data-stagger
          className="pt-gutter-md border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <span className="font-body text-body-sm text-on-surface-muted">
            © {siteProfile.copyrightYear} {siteProfile.fullName}. All rights reserved.
          </span>
          <span className="font-mono text-label-mono uppercase text-on-surface-muted">
            {siteProfile.footerTagline}
          </span>
        </div>
      </ScrollStagger>
    </footer>
  );
}
