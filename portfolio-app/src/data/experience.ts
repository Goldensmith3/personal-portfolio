import type { ExperienceContent } from "@/types/portfolio";

export const experienceContent: ExperienceContent = {
  eyebrow: "05 // EXPERIENCE & EDUCATION",
  headline: "Training, academic foundation, and engineering milestones.",
  workTitle: "Training & Engineering Experience",
  educationTitle: "Education",
  achievementsTitle: "Achievements & Recognition",
  experiences: [
    {
      id: "exp-enterprise-price-engine",
      designation: "Software Engineer — Enterprise Price Engine",
      company: "Professional Engineering Project",
      period: "Professional Project",
      isCurrent: true,
      summary:
        "Contributed to an enterprise-oriented pricing platform focused on dynamic price determination, promotion processing, data integration, and distributed caching.",
      contributions:
        "Individual contributions included Java and Spring Boot backend component development, structured data integration connecting SQL Server with Valkey and Elasticsearch, and API verification, alongside team collaboration on architecture and schema conventions.",
    },
    {
      id: "exp-kalphoenix",
      designation: "Frontend & UI Engineer — Kalphoenix Technology",
      company: "Independent Web Engineering Concept",
      period: "Web Concept",
      isCurrent: false,
      summary:
        "Designed and built a modern digital experience concept for an IT solutions provider, focused on brand identity, service presentation, and interactive user experience.",
      contributions:
        "Architected the Next.js, React, TypeScript, and Tailwind CSS component system, responsive layout hierarchy, and accessible motion interactions.",
    },
    {
      id: "exp-feather-softwares",
      designation: "Java Development Intern (Training)",
      company: "Feather Softwares",
      period: "Internship Training",
      isCurrent: false,
      summary:
        "Completed Java Development Internship Training focused on Core Java programming fundamentals and practical software development workflows.",
      contributions:
        "Built foundational fluency in Core Java—including control flow, exception handling, object-oriented principles, and introductory Java application development.",
    },
  ],
  education: [
    {
      id: "edu-be-cse",
      label: "BACHELOR OF ENGINEERING",
      year: "2022 – 2026",
      degree: "B.E. in Computer Science and Engineering",
      institution: "Rohini College of Engineering & Technology",
      details:
        "CGPA: 7.5 · Coursework and applied practice in Core Java, SQL & relational database normalization, software engineering, and deep learning.",
    },
    {
      id: "edu-hsc",
      label: "HIGHER SECONDARY (HSC)",
      year: "2021 – 2022",
      degree: "Higher Secondary Certificate",
      institution: "Govt. Hr. Sec. School, Chettikulam",
      details: "Percentage: 68%",
    },
    {
      id: "edu-sslc",
      label: "SECONDARY (SSLC)",
      year: "2019 – 2020",
      degree: "Secondary School Leaving Certificate",
      institution: "Govt. Hr. Sec. School, Chettikulam",
      details: "Percentage: 75%",
    },
  ],
  achievements: [
    {
      id: "ach-hackathon-2023",
      title: "Rohini Hackathon 2023 — Runners",
      issuer: "Rohini College of Engineering & Technology",
      year: "2023",
    },
  ],
};
