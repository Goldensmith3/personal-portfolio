import {
  ScrollReveal,
  ScrollStagger,
} from "@/components/motion/ScrollChoreography";
import { CopyEmailButton } from "@/components/sections/CopyEmailButton";
import { GitHubIcon, LinkedInIcon, UiIcon } from "@/components/ui/Icons";
import { contactContent } from "@/data/contact";
import { siteProfile } from "@/data/site";
import { isResumeDownloadEnabled } from "@/lib/assets";

interface ContactSectionProps {
  headingAs?: "h1" | "h2";
}

export function ContactSection({ headingAs = "h1" }: ContactSectionProps) {
  const showResumeDownload = isResumeDownloadEnabled();
  const HeadingTag = headingAs;
  const letsTalkHref = `mailto:${siteProfile.email}?subject=Let's%20Build%20Something`;

  return (
    <section
      id="lets-build"
      className="w-full min-w-0 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-20 md:py-28 lg:py-32 scroll-mt-24 relative z-10"
    >
      {/* Premium GS-Inspired Closing Card — No Form Fields */}
      <ScrollReveal
        variant="drop"
        className="rounded-xl animated-gradient-border relative overflow-hidden"
      >
        <div className="rounded-xl bg-surface-container p-5 sm:p-gutter-xl md:p-12 lg:p-14 relative overflow-hidden">
          {/* Ambient Soft Radial Glows (zero-blur-filter GPU-friendly) */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(closest-side, rgba(37, 99, 235, 0.22), rgba(124, 58, 237, 0.14) 55%, transparent 100%)",
            }}
            className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full"
          />
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(closest-side, rgba(124, 58, 237, 0.18), rgba(37, 99, 235, 0.08) 55%, transparent 100%)",
            }}
            className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left 7 Cols: Editorial Display Headline + LET'S TALK Mailto CTA */}
            <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg min-w-0">
              <div className="flex items-center gap-gutter-md">
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center border border-[#38BDF8]/40 electric-glow shrink-0">
                  <span className="font-headline text-label-lg text-on-primary">
                    {siteProfile.monogram}
                  </span>
                </div>
                <span className="font-mono text-label-mono uppercase text-primary-light">
                  {contactContent.eyebrow}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-md">
                <HeadingTag className="font-headline text-headline-lg-mobile md:text-headline-lg lg:text-display-lg text-on-surface text-balance tracking-tight">
                  {contactContent.headline}
                </HeadingTag>
                <p className="font-body text-body-lg text-on-surface-variant max-w-xl">
                  {contactContent.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <a
                  href={letsTalkHref}
                  className="group relative overflow-hidden inline-flex items-center gap-gutter-sm px-8 py-4 rounded bg-gradient-to-r from-[#2563EB] to-[#7C3AED] border border-[#38BDF8]/45 text-on-primary font-headline text-label-lg uppercase tracking-wider electric-glow transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/90 hover:shadow-[0_14px_30px_-8px_rgba(56,189,248,0.55)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                >
                  <span>LET&apos;S TALK</span>
                  <UiIcon
                    name="arrow_forward"
                    className="w-4 h-4 text-on-primary transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>

                <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface/90 border border-outline-variant">
                  <span
                    className="w-2 h-2 rounded-full bg-success animate-pulse motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-label-mono text-on-surface-variant">
                    {siteProfile.availabilityLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Direct Email Fallback, Copy & Verified Profiles */}
            <ScrollStagger
              variant="drop"
              stagger={0.08}
              className="lg:col-span-5 min-w-0 rounded-xl bg-surface/96 border border-outline-variant p-4 sm:p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div
                data-stagger
                className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline-variant/70"
              >
                <div className="flex items-center gap-2.5 sm:gap-gutter-md min-w-0">
                  <UiIcon
                    name="alternate_email"
                    className="w-5 h-5 text-primary-light shrink-0"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-mono text-label-mono uppercase text-on-surface-muted">
                      {contactContent.emailLabel}
                    </span>
                    <a
                      href={`mailto:${siteProfile.email}`}
                      className="font-body text-[13px] min-[360px]:text-label-lg text-on-surface hover:text-primary-light transition-colors duration-state-change ease-state-change select-all break-words sm:break-normal"
                    >
                      {siteProfile.email}
                    </a>
                  </div>
                </div>
                <CopyEmailButton email={siteProfile.email} />
              </div>

              <div
                data-stagger
                className="flex items-center gap-gutter-md pb-gutter-md border-b border-outline-variant/70"
              >
                <UiIcon
                  name="person"
                  className="w-5 h-5 text-primary-light shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-mono text-label-mono uppercase text-on-surface-muted">
                    {contactContent.locationLabel}
                  </span>
                  <span className="font-body text-label-lg text-on-surface">
                    {siteProfile.location}
                  </span>
                </div>
              </div>

              <div data-stagger className="flex flex-wrap gap-gutter-sm pt-1">
                {siteProfile.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary-light hover:border-primary-light transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                  >
                    {social.kind === "github" ? (
                      <GitHubIcon />
                    ) : (
                      <LinkedInIcon />
                    )}
                    <span className="font-body text-label-lg">
                      {social.label}
                    </span>
                  </a>
                ))}

                {showResumeDownload ? (
                  <a
                    href={siteProfile.resumeHref}
                    download={siteProfile.resumeDownloadFilename}
                    className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary-light hover:border-primary-light transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                  >
                    <UiIcon
                      name="download"
                      className="w-4 h-4 text-primary-light"
                    />
                    <span className="font-body text-label-lg">Resume PDF</span>
                  </a>
                ) : null}
              </div>
            </ScrollStagger>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
