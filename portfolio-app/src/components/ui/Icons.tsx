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
  | "send";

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
  }
}

export function GitHubIcon({ className = "w-4 h-4 fill-current" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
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

export function TechIcon({
  iconKey,
  className = "w-5 h-5 shrink-0",
}: {
  iconKey: TechIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "java":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M5 10h10v5a5 5 0 0 1-10 0v-5z" />
          <path d="M15 11h2.5a2 2 0 0 1 0 4H15" />
          <path d="M8 6c0-1.2 1.2-1.8 1.2-3M12 6c0-1.2 1.2-1.8 1.2-3" strokeLinecap="round" />
        </svg>
      );
    case "spring-boot":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M9 13c1.5-2.5 4.5-3.5 6-3-1 2.5-2.5 4.5-5 5" strokeLinecap="round" />
        </svg>
      );
    case "spring-security":
      return (
        <svg className={`${className} text-secondary`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
          <path d="M9.5 12l1.8 1.8L15 10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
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
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
          <text x="7" y="16" fill="currentColor" stroke="none" fontSize="9" fontFamily="monospace" fontWeight="700">
            JS
          </text>
        </svg>
      );
    case "typescript":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
          <text x="7" y="16" fill="currentColor" stroke="none" fontSize="9" fontFamily="monospace" fontWeight="700">
            TS
          </text>
        </svg>
      );
    case "react":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg className={`${className} text-on-surface`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15.5V8.5l7.5 9.5M15 8.5v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path
            d="M6 10c1-2.5 2.8-3.5 5-2.5 1.5.7 2.2 2 3.8 2.2 1.5.2 2.7-.5 3.2-1.7-1 2.5-2.8 3.5-5 2.5-1.5-.7-2.2-2-3.8-2.2-1.5-.2-2.7.5-3.2 1.7zM4 15.5c1-2.5 2.8-3.5 5-2.5 1.5.7 2.2 2 3.8 2.2 1.5.2 2.7-.5 3.2-1.7-1 2.5-2.8 3.5-5 2.5-1.5-.7-2.2-2-3.8-2.2-1.5-.2-2.7.5-3.2 1.7z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "sql-server":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
          <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
        </svg>
      );
    case "postgresql":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 4c-4 0-6.5 2.5-6.5 6 0 2.8 1.5 4.5 2 7.5.3 1.5 1.8 2 2.5.5l.8-2.5h2.4l.8 2.5c.7 1.5 2.2 1 2.5-.5.5-3 2-4.7 2-7.5 0-3.5-2.5-6-6.5-6z" />
          <circle cx="9.5" cy="9.5" r="0.8" fill="currentColor" />
          <circle cx="14.5" cy="9.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "mysql":
      return (
        <svg className={`${className} text-secondary`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 15c3-5 7-8 12-7 2 .4 3.5 1.8 4 3.5-2.5 0-4.5 1-6 3-1.5 2-4 3-7 2.5" strokeLinecap="round" />
          <circle cx="15" cy="10.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "valkey":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
          <path d="M9.5 10l2.5 5 2.5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "redis":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 4l8 4-8 4-8-4 8-4z" />
          <path d="M4 12l8 4 8-4M4 16l8 4 8-4" />
        </svg>
      );
    case "elasticsearch":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4 4M8.5 9h5M8.5 12h4" strokeLinecap="round" />
        </svg>
      );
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
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M5 17h13.5a3.5 3.5 0 0 0 .5-6.95A5.5 5.5 0 0 0 8.2 8.6 4 4 0 0 0 5 17z" />
        </svg>
      );
    case "azure-blob":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7L12 3.5z" strokeLinejoin="round" />
          <path d="M4.5 7.7L12 12l7.5-4.3M12 12v8.5" strokeLinejoin="round" />
        </svg>
      );
    case "docker":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 13h14c-.5 4-3.5 6-7.5 6S4.5 17 4 13z" />
          <rect x="6.5" y="9.5" width="3" height="2.5" />
          <rect x="10.5" y="9.5" width="3" height="2.5" />
          <rect x="10.5" y="6" width="3" height="2.5" />
          <rect x="14.5" y="9.5" width="3" height="2.5" />
        </svg>
      );
    case "git":
      return (
        <svg className={`${className} text-secondary`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="7" cy="6" r="2" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="12" r="2" />
          <path d="M7 8v8M9 6.8l6 3.8" />
        </svg>
      );
    case "cicd":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M7 8a5 5 0 0 1 8.5-2.5L17 7M17 16a5 5 0 0 1-8.5 2.5L7 17" strokeLinecap="round" />
          <path d="M17 4v3h-3M7 20v-3h3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "intellij":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
          <text x="7.5" y="14.5" fill="currentColor" stroke="none" fontSize="8.5" fontFamily="monospace" fontWeight="700">
            IJ
          </text>
          <path d="M7.5 17.5h5" strokeLinecap="round" />
        </svg>
      );
    case "vscode":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M16.5 4L20 5.8v12.4L16.5 20 7.5 12l9-8zM4 8.5l4.5 3.5L4 15.5" strokeLinejoin="round" />
        </svg>
      );
    case "postman":
      return (
        <svg className={`${className} text-secondary`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M9 14l6-6M15 8h-3.5M15 8v3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "maven":
      return (
        <svg className={`${className} text-primary-light`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M5 19l4-14 3 7 3-7 4 14" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
