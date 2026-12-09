import { ContactForm } from "@/components/sections/ContactForm";
import { GitHubIcon, LinkedInIcon, UiIcon } from "@/components/ui/Icons";
import { contactContent } from "@/data/contact";
import { siteProfile } from "@/data/site";

export function ContactSection() {
  return (
    <section className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl lg:py-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Headline, Email & Social Links */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-mono uppercase text-primary-light">
              {contactContent.eyebrow}
            </span>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {contactContent.headline}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              {contactContent.description}
            </p>
          </div>

          <div className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <UiIcon name="alternate_email" className="w-5 h-5 text-primary-light" />
              <div className="flex flex-col">
                <span className="font-mono text-label-mono uppercase text-on-surface-muted">
                  {contactContent.emailLabel}
                </span>
                <a
                  href={`mailto:${siteProfile.email}`}
                  className="font-body text-label-lg text-on-surface hover:text-primary-light transition-colors duration-state-change ease-state-change"
                >
                  {siteProfile.email}
                </a>
              </div>
            </div>

            <div className="pt-gutter-md border-t border-outline-variant flex flex-wrap gap-gutter-md">
              {siteProfile.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-surface border border-outline-variant text-on-surface-variant hover:text-primary-light hover:border-primary-light transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                >
                  {social.kind === "github" ? <GitHubIcon /> : <LinkedInIcon />}
                  <span className="font-body text-label-lg">{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
