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
  location: string;
  tagline: string;
  footerSubtitle: string;
  footerTagline: string;
  copyrightYear: number;
  email: string;
  statusLabel: string;
  availabilityLabel: string;
  techFocusLabel: string;
  resumeAvailable: boolean;
  resumeHref: string;
  resumeDownloadFilename: string;
  portraitUrl: string;
  portraitFallbackUrl: string;
  portraitAlt: string;
  socialLinks: SocialLink[];
}

export interface HeadlineWord {
  text: string;
  accent?: boolean;
  breakAfter?: boolean;
}

export interface HeroContent {
  eyebrow: string;
  headlineWords: HeadlineWord[];
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  resumeCtaLabel: string;
}

export interface StrengthItem {
  id: string;
  icon: "architecture" | "military_tech";
  title: string;
  subtitle?: string;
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
  areasOfInterestTitle: string;
  areasOfInterest: string[];
  workspaceImageUrl: string;
  workspaceImageAlt: string;
  stats: StatMetric[];
}

export type TechCategoryId =
  | "languages"
  | "backend"
  | "frontend"
  | "database"
  | "caching-search"
  | "cloud-devops"
  | "dev-tools"
  | "architecture";

export type ProficiencyTier =
  | "Advanced"
  | "Proficient"
  | "Intermediate"
  | "Familiar";

export type TechIconKey =
  | "java"
  | "spring-boot"
  | "spring-mvc"
  | "spring-jpa"
  | "hibernate"
  | "spring-security"
  | "rest-apis"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "html5"
  | "css3"
  | "gsap"
  | "sql-server"
  | "postgresql"
  | "mysql"
  | "sql"
  | "valkey"
  | "redis"
  | "elasticsearch"
  | "distributed-cache"
  | "data-processing"
  | "azure"
  | "azure-blob"
  | "sap"
  | "soap"
  | "docker"
  | "git"
  | "github"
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
  proficiency?: ProficiencyTier;
  iconKey: TechIconKey;
  fullSpan?: boolean;
  projectSlug?: string;
  projectLabel?: string;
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
  businessContext: string;
  problemDefinition: string;
  engineeringObjectives: string[];
  architectureDescription: string;
  architectureNodes: ArchitectureNode[];
  techGroups: CaseStudyTechGroup[];
  personalContributions: string[];
  teamContributions: string[];
  technicalChallenges: string;
  solutionsAndDesignDecisions: string;
  performanceAndReliability: string;
  verifiedOutcomes: string;
  keyLearnings: string;
}

export interface ProjectItem {
  slug: string;
  codeLabel: string;
  badgeLabel?: string;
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

export interface AcademicProjectItem {
  id: string;
  title: string;
  period: string;
  category: string;
  summary: string;
  highlights: string[];
}

export interface ProjectsContent {
  eyebrow: string;
  headline: string;
  description: string;
  projects: ProjectItem[];
  academicSectionTitle: string;
  academicProjects: AcademicProjectItem[];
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
  id: string;
  label: string;
  year: string;
  degree: string;
  institution: string;
  details: string;
}

export interface AchievementItem {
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
  achievementsTitle: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
}

export interface ContactContent {
  eyebrow: string;
  headline: string;
  description: string;
  emailLabel: string;
  locationLabel: string;
}
