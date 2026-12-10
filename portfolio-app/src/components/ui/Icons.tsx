import {
  siApachemaven,
  siCss,
  siDocker,
  siElasticsearch,
  siGit,
  siGithub,
  siGsap,
  siHibernate,
  siHtml5,
  siIntellijidea,
  siJavascript,
  siMysql,
  siNextdotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siReact,
  siRedis,
  siSap,
  siSpring,
  siSpringboot,
  siSpringsecurity,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import type { TechIconKey } from "@/types/portfolio";

interface IconProps {
  className?: string;
}

export type UiIconName =
  | "mail"
  | "arrow_forward"
  | "download"
  | "person"
  | "architecture"
  | "military_tech"
  | "open_in_new"
  | "arrow_back"
  | "work_history"
  | "school"
  | "verified"
  | "alternate_email"
  | "send"
  | "menu"
  | "close"
  | "arrow_upward"
  | "expand_more"
  | "content_copy"
  | "check"
  | "chevron_left"
  | "chevron_right"
  | "refresh"
  | "home"
  | "warning"
  | "wifi_off";

export function UiIcon({
  name,
  className = "w-5 h-5 shrink-0",
}: {
  name: UiIconName;
  className?: string;
}) {
  switch (name) {
    case "mail":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "arrow_forward":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "arrow_back":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "download":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "person":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" strokeLinecap="round" />
        </svg>
      );
    case "architecture":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="6" r="2.2" />
          <path d="M10.8 8L6 20M13.2 8L18 20M8 14.5h8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "military_tech":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="14" r="5" />
          <path d="M8.5 3h7l-1.5 6.5M8.5 3l1.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "open_in_new":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M14 4h6v6M10 14L20 4M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "work_history":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M12 11v3l2 1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "school":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M3 9l9-4 9 4-9 4-9-4z" strokeLinejoin="round" />
          <path d="M6 11v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5M21 9v6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "verified":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3l2.4 1.8 3-.3 1 2.8 2.6 1.5-.8 3 .8 3-2.6 1.5-1 2.8-3-.3L12 21l-2.4-1.8-3 .3-1-2.8L3 15.2l.8-3-.8-3 2.6-1.5 1-2.8 3 .3L12 3z" strokeLinejoin="round" />
          <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "alternate_email":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M15.5 12v1.2a2.3 2.3 0 0 0 4.5.7V12a8 8 0 1 0-3.2 6.4" strokeLinecap="round" />
        </svg>
      );
    case "send":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M21 3L10 14M21 3l-6 18-4-7-7-4 17-7z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "menu":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h12" strokeLinecap="round" />
        </svg>
      );
    case "close":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      );
    case "arrow_upward":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "expand_more":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "content_copy":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" strokeLinecap="round" />
        </svg>
      );
    case "check":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "chevron_left":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "chevron_right":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "refresh":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M20 12a8 8 0 1 1-2.34-5.66" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 4v5h-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "home":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "warning":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "wifi_off":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.17-2.66M19 13a10 10 0 0 0-2.08-1.56M12 20h.01" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function GitHubIcon({ className = "w-4 h-4 fill-current" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d={siGithub.path} />
    </svg>
  );
}

export function LinkedInIcon({ className = "w-4 h-4 fill-current" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function BrandPathIcon({
  path,
  color,
  className,
}: {
  path: string;
  color: string;
  className: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export function TechIcon({
  iconKey,
  className = "w-5 h-5 shrink-0",
}: {
  iconKey: TechIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "java":
      return <BrandPathIcon path={siOpenjdk.path} color="#0369A1" className={className} />;
    case "spring-boot":
      return <BrandPathIcon path={siSpringboot.path} color="#047857" className={className} />;
    case "spring-mvc":
      return <BrandPathIcon path={siSpring.path} color="#2563EB" className={className} />;
    case "spring-jpa":
      return <BrandPathIcon path={siSpring.path} color="#7C3AED" className={className} />;
    case "spring-security":
      return <BrandPathIcon path={siSpringsecurity.path} color="#7C3AED" className={className} />;
    case "hibernate":
      return <BrandPathIcon path={siHibernate.path} color="currentColor" className={className} />;
    case "maven":
      return <BrandPathIcon path={siApachemaven.path} color="#0369A1" className={className} />;
    case "rest-apis":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="7" r="2.5" />
          <circle cx="18" cy="17" r="2.5" />
          <path d="M8.3 11l7.4-3M8.3 13l7.4 3" />
        </svg>
      );
    case "javascript":
      return <BrandPathIcon path={siJavascript.path} color="#0369A1" className={className} />;
    case "typescript":
      return <BrandPathIcon path={siTypescript.path} color="#1D4ED8" className={className} />;
    case "react":
      return <BrandPathIcon path={siReact.path} color="#0284C7" className={className} />;
    case "nextjs":
      return <BrandPathIcon path={siNextdotjs.path} color="currentColor" className={className} />;
    case "tailwind":
      return <BrandPathIcon path={siTailwindcss.path} color="#0284C7" className={className} />;
    case "html5":
      return <BrandPathIcon path={siHtml5.path} color="#0369A1" className={className} />;
    case "css3":
      return <BrandPathIcon path={siCss.path} color="#7C3AED" className={className} />;
    case "gsap":
      return <BrandPathIcon path={siGsap.path} color="#047857" className={className} />;
    case "sql-server":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
          <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
        </svg>
      );
    case "postgresql":
      return <BrandPathIcon path={siPostgresql.path} color="#1D4ED8" className={className} />;
    case "mysql":
      return <BrandPathIcon path={siMysql.path} color="#0369A1" className={className} />;
    case "sql":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="M3.5 9.5h17M9.5 9.5v10" strokeLinecap="round" />
        </svg>
      );
    case "elasticsearch":
      return <BrandPathIcon path={siElasticsearch.path} color="#0369A1" className={className} />;
    case "valkey":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" strokeLinejoin="round" />
          <path d="M8.5 9l3.5 7 3.5-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "redis":
      return <BrandPathIcon path={siRedis.path} color="#7C3AED" className={className} />;
    case "distributed-cache":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.2" />
          <circle cx="5.5" cy="17.5" r="2.2" />
          <circle cx="18.5" cy="17.5" r="2.2" />
          <path d="M10.8 7.5L6.8 15.5M13.2 7.5l4 8M7.7 17.5h8.6" strokeLinecap="round" />
        </svg>
      );
    case "data-processing":
      return (
        <svg className={`${className} text-secondary`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3.5" y="5" width="6" height="5" rx="1.2" />
          <rect x="14.5" y="5" width="6" height="5" rx="1.2" />
          <rect x="9" y="14.5" width="6" height="5" rx="1.2" />
          <path d="M9.5 7.5h5M6.5 10v4.5h2.5M17.5 10v4.5H15" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "azure":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M13.2 3L6.4 17.6h4.2l5.1-11.2L13.2 3z" fill="#0284C7" />
          <path d="M14.3 9.2l-3.4 8.4h8.6l-2.6-6.2-2.6-2.2z" fill="#2563EB" />
        </svg>
      );
    case "azure-blob":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7L12 3.5z" strokeLinejoin="round" />
          <path d="M4.5 7.7L12 12l7.5-4.3M12 12v8.5" strokeLinejoin="round" />
        </svg>
      );
    case "sap":
      return <BrandPathIcon path={siSap.path} color="#0369A1" className={className} />;
    case "soap":
      return (
        <svg className={`${className} text-secondary`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M8 7l-4 5 4 5M16 7l4 5-4 5M13.5 5l-3 14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "docker":
      return <BrandPathIcon path={siDocker.path} color="#0284C7" className={className} />;
    case "git":
      return <BrandPathIcon path={siGit.path} color="#7C3AED" className={className} />;
    case "github":
      return <BrandPathIcon path={siGithub.path} color="currentColor" className={className} />;
    case "cicd":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M7 8a5 5 0 0 1 8.5-2.5L17 7M17 16a5 5 0 0 1-8.5 2.5L7 17" strokeLinecap="round" />
          <path d="M17 4v3h-3M7 20v-3h3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "intellij":
      return <BrandPathIcon path={siIntellijidea.path} color="currentColor" className={className} />;
    case "vscode":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M17.5 3L21 4.7v14.6L17.5 21 8.2 13.7 4.4 16.6 3 15.5V8.5l1.4-1.1 3.8 2.9L17.5 3zm0 3.7L11 12l6.5 5.3V6.7z" fill="#0284C7" />
        </svg>
      );
    case "postman":
      return <BrandPathIcon path={siPostman.path} color="#0369A1" className={className} />;
  }
}
