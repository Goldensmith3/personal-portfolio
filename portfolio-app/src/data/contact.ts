import { siteProfile } from "@/data/site";
import type { ContactContent } from "@/types/portfolio";

export const contactContent: ContactContent = {
  eyebrow: "06 // CONTACT",
  headline: "Let's build resilient software together.",
  description:
    "Open to software engineering opportunities, backend and full-stack engineering roles, and collaborative technical builds.",
  emailLabel: "Direct Email",
  locationLabel: "Location",
  submitLabel: "Send Message",
  statusReadyMessage: `Message validated. For immediate direct correspondence, email ${siteProfile.email}.`,
};
