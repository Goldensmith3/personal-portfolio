export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  kind: "github" | "linkedin";
}

export interface SiteProfile {
  monogram: string;
  fullName: string;
  role: string;
  tagline: string;
  footerSubtitle: string;
  footerTagline: string;
  copyrightYear: number;
  email: string;
  statusLabel: string;
  techFocusLabel: string;
  resumeHref: string;
  portraitUrl: string;
  portraitAlt: string;
  socialLinks: SocialLink[];
}

export interface HeadlineWord {
  text: string;
  accent?: boolean;
}

export interface HeroContent {
  eyebrow: string;
  headlineWords: HeadlineWord[];
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface StrengthItem {
  id: string;
  icon: "architecture" | "military_tech";
  title: string;
  description: string;
}

export interface StatMetric {
  id: string;
  value: string;
  label: string;
  highlight?: boolean;
  tabular?: boolean;
}

export interface AboutContent {
  eyebrow: string;
  headline: string;
  journeyTitle: string;
  paragraphs: string[];
  philosophyTitle: string;
  strengths: StrengthItem[];
  workspaceImageUrl: string;
  workspaceImageAlt: string;
  stats: StatMetric[];
}

export type TechCategoryId =
  | "backend"
  | "frontend"
  | "database"
  | "caching-search"
  | "cloud-devops"
  | "dev-tools";

export type ProficiencyTier =
  | "[Advanced]"
  | "[Proficient]"
  | "[Intermediate]"
  | "[Familiar]";

export type TechIconKey =
  | "java"
  | "spring-boot"
  | "spring-security"
  | "rest-apis"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "sql-server"
  | "postgresql"
  | "mysql"
  | "valkey"
  | "redis"
  | "elasticsearch"
  | "azure"
  | "docker"
  | "git"
  | "cicd"
  | "intellij"
  | "vscode"
  | "postman"
  | "maven";

export interface TechItem {
  id: string;
  name: string;
  description: string;
  isCore?: boolean;
  proficiency: ProficiencyTier;
  iconKey: TechIconKey;
  fullSpan?: boolean;
}

export interface TechCategory {
  id: TechCategoryId;
  indexLabel: string;
  filterLabel: string;
  title: string;
  description: string;
  items: TechItem[];
}

export interface ExpertiseContent {
  eyebrow: string;
  headline: string;
  description: string;
  topologyEyebrow: string;
  topologyTitle: string;
  topologyDescription: string;
  topologyBadges: {
    center: string;
    topLeft: string;
    topRight: string;
    bottomLeft: string;
    bottomRight: string;
  };
  categories: TechCategory[];
}

export interface ArchitectureNode {
  id: string;
  layerLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlight?: boolean;
}

export interface CaseStudyTechGroup {
  label: string;
  itemsText: string;
}

export interface ProjectCaseStudy {
  categoryLabel: string;
  title: string;
  overview: string;
  problemStatement: string;
  architectureDescription: string;
  architectureNodes: ArchitectureNode[];
  technicalImplementation: string;
  engineeringChallenges: string;
  architecturalSolutions: string;
  verifiedOutcomes: string;
  techGroups: CaseStudyTechGroup[];
}

export interface ProjectItem {
  slug: string;
  codeLabel: string;
  title: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  techStack: string[];
  roleAndContributions: string;
  challengesAndArchitecture: string;
  liveProjectHref: string;
  caseStudy: ProjectCaseStudy;
}

export interface ProjectsContent {
  eyebrow: string;
  headline: string;
  projects: ProjectItem[];
}

export interface ExperienceItem {
  id: string;
  designation: string;
  company: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  contributions: string;
}

export interface EducationItem {
  label: string;
  year: string;
  degree: string;
  institution: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export interface ExperienceContent {
  eyebrow: string;
  headline: string;
  workTitle: string;
  educationTitle: string;
  certificationsTitle: string;
  experiences: ExperienceItem[];
  education: EducationItem;
  certifications: CertificationItem[];
}

export interface ContactContent {
  eyebrow: string;
  headline: string;
  description: string;
  emailLabel: string;
  submitLabel: string;
  statusReadyMessage: string;
}
