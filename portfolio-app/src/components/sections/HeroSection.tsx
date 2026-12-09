import { HeroPortraitStage } from "@/components/three/HeroPortraitStage";
import { HeroThreeBackdrop } from "@/components/three/HeroThreeBackdrop";
import { ActionLink } from "@/components/ui/ActionLink";
import { GitHubIcon, LinkedInIcon, UiIcon } from "@/components/ui/Icons";
import { KineticHeadline } from "@/components/ui/KineticHeadline";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { heroContent } from "@/data/hero";
import { siteProfile } from "@/data/site";
import { hasPublicAsset, isResumeDownloadEnabled } from "@/lib/assets";

export function HeroSection() {
  const hasProfilePhoto = hasPublicAsset(siteProfile.portraitUrl);
  const showResumeDownload = isResumeDownloadEnabled();

  return (
    <>
      <HeroThreeBackdrop />
      <section className="relative z-10 w-full max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Column: Introduction, Headline, CTAs & Social Links */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant">
                <span className="w-2 h-2 rounded-full bg-primary-light" aria-hidden="true" />
                <span className="font-mono text-label-mono uppercase text-primary-light">
                  {heroContent.eyebrow}
                </span>
              </div>

              <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface border border-outline-variant">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-success animate-pulse motion-reduce:animate-none"
                  aria-hidden="true"
                />
                <span className="font-mono text-label-mono text-on-surface-variant">
                  {siteProfile.availabilityLabel}
                </span>
              </div>
            </div>

            <KineticHeadline
              words={heroContent.headlineWords}
              className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance"
            />

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {heroContent.description}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <MagneticWrapper>
                <ActionLink href={heroContent.primaryCtaHref} variant="primary">
                  <span>{heroContent.primaryCtaLabel}</span>
                  <UiIcon name="arrow_forward" className="w-4 h-4 text-on-primary" />
                </ActionLink>
              </MagneticWrapper>

              <MagneticWrapper>
                <ActionLink href={heroContent.secondaryCtaHref} variant="secondary">
                  <span>{heroContent.secondaryCtaLabel}</span>
                  <UiIcon name="mail" className="w-4 h-4 text-primary-light" />
                </ActionLink>
              </MagneticWrapper>

              {showResumeDownload ? (
                <MagneticWrapper maxOffset={4}>
                  <a
                    href={siteProfile.resumeHref}
                    download={siteProfile.resumeDownloadFilename}
                    className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md rounded bg-surface-container border border-outline-variant text-on-surface-variant font-body text-label-lg hover:text-primary-light hover:border-primary-light transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                  >
                    <span>{heroContent.resumeCtaLabel}</span>
                    <UiIcon name="download" className="w-4 h-4 text-primary-light" />
                  </a>
                </MagneticWrapper>
              ) : null}
            </div>

            <div className="pt-gutter-lg border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                {siteProfile.socialLinks.map((social) =>
                  social.href ? (
                    <MagneticWrapper key={social.label} maxOffset={5}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.label} Profile`}
                        className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-surface border border-outline-variant text-on-surface-variant hover:text-primary-light hover:border-primary-light transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                      >
                        {social.kind === "github" ? <GitHubIcon /> : <LinkedInIcon />}
                        <span className="font-body text-label-lg">{social.label}</span>
                      </a>
                    </MagneticWrapper>
                  ) : null,
                )}
              </div>

              <span className="font-mono text-label-mono uppercase text-on-surface-variant">
                {siteProfile.techFocusLabel}
              </span>
            </div>
          </div>

          {/* Right Column: 3D Perspective Portrait & Floating Geometric Rings */}
          <HeroPortraitStage
            portraitUrl={
              hasProfilePhoto
                ? siteProfile.portraitUrl
                : siteProfile.portraitFallbackUrl
            }
            portraitAlt={siteProfile.portraitAlt}
            role={siteProfile.role}
            fullName={siteProfile.fullName}
            statusLabel={siteProfile.statusLabel}
            fallbackLabel="PORTRAIT UNAVAILABLE"
          />
        </div>
      </section>
    </>
  );
}
