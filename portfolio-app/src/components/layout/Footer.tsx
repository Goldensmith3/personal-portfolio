import { siteProfile } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface/85">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <div className="w-9 h-9 rounded bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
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
          </div>
        </div>

        <div className="pt-gutter-md border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-on-surface-muted">
            © {siteProfile.copyrightYear} {siteProfile.fullName}. All rights reserved.
          </span>
          <span className="font-mono text-label-mono uppercase text-on-surface-muted">
            {siteProfile.footerTagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
