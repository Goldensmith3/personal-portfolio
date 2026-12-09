import type { ExperienceContent } from "@/types/portfolio";

export const experienceContent: ExperienceContent = {
  eyebrow: "05 // EXPERIENCE & EDUCATION",
  headline: "Professional timeline, education, and certifications.",
  workTitle: "Work Experience",
  educationTitle: "Education",
  certificationsTitle: "Certifications",
  experiences: [
    {
      id: "exp-1",
      designation: "[Professional Designation]",
      company: "[Company Name]",
      period: "[Start Date – End Date]",
      isCurrent: true,
      summary:
        "[Editable Placeholder: Core responsibilities, system ownership, and cross-team engineering scope.]",
      contributions:
        "[Editable Placeholder: Key technologies, architectures, and measurable achievements.]",
    },
    {
      id: "exp-2",
      designation: "[Previous Designation]",
      company: "[Previous Company Name]",
      period: "[Start Date – End Date]",
      isCurrent: false,
      summary:
        "[Editable Placeholder: Core responsibilities, feature delivery, and backend/frontend engineering work.]",
      contributions:
        "[Editable Placeholder: Key technical deliverables and team achievements.]",
    },
  ],
  education: {
    label: "DEGREE",
    year: "[Year]",
    degree: "[Degree / Qualification]",
    institution: "[University / Institution Name]",
    details:
      "[Editable Placeholder: Relevant coursework, honors, or thesis focus.]",
  },
  certifications: [
    {
      id: "cert-1",
      title: "[Certification Title 01]",
      issuer: "[Issuing Organization]",
      year: "[Year]",
    },
    {
      id: "cert-2",
      title: "[Certification Title 02]",
      issuer: "[Issuing Organization]",
      year: "[Year]",
    },
  ],
};
