"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

gsap.registerPlugin(ScrollTrigger);

const ORIGIN_STORAGE_KEY = "gs_case_study_origin";
const RESTORE_STORAGE_KEY = "gs_case_study_restore";
const SELECTED_TECH_RESTORE_KEY = "gs_selected_tech_restore";

let hasClientNavigationHistory = false;

export function canUseInAppHistoryBack(): boolean {
  return hasClientNavigationHistory;
}

export interface CaseStudyReturnContext {
  fromPath: string;
  scrollY: number;
  selectedTechId?: string;
}

export function releaseDocumentScrollLocks() {
  if (typeof document === "undefined") return;
  const htmlStyle = document.documentElement.style;
  const bodyStyle = document.body.style;
  htmlStyle.overflow = "";
  htmlStyle.overflowY = "";
  htmlStyle.height = "";
  bodyStyle.overflow = "";
  bodyStyle.overflowY = "";
  bodyStyle.position = "";
  bodyStyle.top = "";
  bodyStyle.touchAction = "";
  bodyStyle.cursor = "auto";
}

export function saveCaseStudyReturnContext(
  fromPath: string,
  scrollY: number,
  selectedTechId?: string,
) {
  if (typeof window === "undefined") return;
  hasClientNavigationHistory = true;
  try {
    const normalizedPath = fromPath === "/projects" ? "/projects" : "/";
    const payload: CaseStudyReturnContext = {
      fromPath: normalizedPath,
      scrollY: Math.max(0, Math.round(scrollY)),
      selectedTechId,
    };
    window.sessionStorage.setItem(ORIGIN_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage restriction failures
  }
}

export function readCaseStudyReturnContext(): CaseStudyReturnContext | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(ORIGIN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CaseStudyReturnContext>;
    if (
      typeof parsed.fromPath === "string" &&
      typeof parsed.scrollY === "number"
    ) {
      return {
        fromPath: parsed.fromPath,
        scrollY: parsed.scrollY,
        selectedTechId:
          typeof parsed.selectedTechId === "string"
            ? parsed.selectedTechId
            : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function queueCaseStudyReturnRestore(ctx: CaseStudyReturnContext) {
  if (typeof window === "undefined") return;
  hasClientNavigationHistory = true;
  try {
    window.sessionStorage.setItem(RESTORE_STORAGE_KEY, JSON.stringify(ctx));
    if (ctx.selectedTechId) {
      window.sessionStorage.setItem(
        SELECTED_TECH_RESTORE_KEY,
        ctx.selectedTechId,
      );
    }
  } catch {
    // Ignore storage restriction failures
  }
}

export function consumeSelectedTechRestoral(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.sessionStorage.getItem(SELECTED_TECH_RESTORE_KEY);
    if (val) {
      window.sessionStorage.removeItem(SELECTED_TECH_RESTORE_KEY);
      return val;
    }
    return null;
  } catch {
    return null;
  }
}

export type SectionId =
  | "hero"
  | "about"
  | "expertise"
  | "architecture-lab"
  | "projects"
  | "experience"
  | "lets-build";

export const HOME_SECTIONS: { id: SectionId; index: string; label: string }[] = [
  { id: "hero", index: "01", label: "Home" },
  { id: "about", index: "02", label: "About" },
  { id: "expertise", index: "03", label: "Arsenal" },
  { id: "architecture-lab", index: "04", label: "Arch Lab" },
  { id: "projects", index: "05", label: "Projects" },
  { id: "experience", index: "06", label: "Journey" },
  { id: "lets-build", index: "07", label: "Contact" },
];

interface SmoothScrollContextValue {
  activeSection: SectionId;
  highlightedProjectSlug: string | null;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; immediate?: boolean },
  ) => void;
  setActiveSection: (id: SectionId) => void;
  focusProject: (slug: string) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  activeSection: "hero",
  highlightedProjectSlug: null,
  scrollTo: () => {},
  setActiveSection: () => {},
  focusProject: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const activeSectionRef = useRef<SectionId>("hero");
  const [highlightedProjectSlug, setHighlightedProjectSlug] = useState<
    string | null
  >(null);

  const commitActiveSection = useCallback((nextId: SectionId) => {
    if (activeSectionRef.current !== nextId) {
      activeSectionRef.current = nextId;
      setActiveSection(nextId);
    }
  }, []);

  // Instant scroll lock release & scroll restoration on route change / Back navigation
  useEffect(() => {
    if (!pathname.startsWith("/projects/")) {
      hasClientNavigationHistory = true;
    }
    releaseDocumentScrollLocks();
    ScrollTrigger.config({ ignoreMobileResize: true });
    ScrollTrigger.clearScrollMemory();

    try {
      const raw = window.sessionStorage.getItem(RESTORE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CaseStudyReturnContext>;
        if (
          parsed.fromPath === pathname &&
          typeof parsed.scrollY === "number"
        ) {
          window.sessionStorage.removeItem(RESTORE_STORAGE_KEY);
          window.scrollTo({ top: parsed.scrollY, behavior: "auto" });
        }
      }
    } catch {
      // Ignore storage restriction
    }

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    const onPopState = () => {
      releaseDocumentScrollLocks();
      window.requestAnimationFrame(() => {
        releaseDocumentScrollLocks();
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener("popstate", onPopState);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("popstate", onPopState);
    };
  }, [pathname]);

  // Coalesced rAF + IntersectionObserver scroll-spy for active section indicator (zero layout thrashing)
  useEffect(() => {
    if (pathname !== "/") return;

    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const targetEl = document.getElementById(hash);
      if (targetEl) {
        releaseDocumentScrollLocks();
        const top =
          targetEl.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
        ScrollTrigger.refresh();
      }
    }

    const sectionElements = HOME_SECTIONS.map((s) =>
      document.getElementById(s.id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0) return;

    const latestEntries = new Map<string, IntersectionObserverEntry>();
    let rafId = 0;

    const evaluateActive = () => {
      rafId = 0;
      if (window.scrollY < 80) {
        commitActiveSection("hero");
        return;
      }

      let bestId: SectionId = activeSectionRef.current;
      let bestScore = -1;
      const viewportMid = window.innerHeight * 0.38;

      for (const section of HOME_SECTIONS) {
        const entry = latestEntries.get(section.id);
        if (!entry || !entry.isIntersecting) continue;
        const rect = entry.boundingClientRect;
        const containsMid = rect.top <= viewportMid && rect.bottom >= viewportMid;
        const score = (containsMid ? 2 : 0) + entry.intersectionRatio;
        if (score > bestScore) {
          bestScore = score;
          bestId = section.id;
        }
      }

      if (bestScore > 0) {
        commitActiveSection(bestId);
      }
    };

    const scheduleEvaluate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluateActive);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          latestEntries.set(entry.target.id, entry);
        }
        scheduleEvaluate();
      },
      {
        rootMargin: "-15% 0px -35% 0px",
        threshold: [0, 0.2, 0.45],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    window.addEventListener("scroll", scheduleEvaluate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleEvaluate);
    };
  }, [pathname, commitActiveSection]);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; immediate?: boolean },
    ) => {
      releaseDocumentScrollLocks();
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const behavior: ScrollBehavior =
        options?.immediate || reduced ? "auto" : "smooth";
      const offset = options?.offset ?? -84;

      if (typeof target === "number") {
        window.scrollTo({ top: Math.max(0, target), behavior });
        return;
      }

      const el =
        typeof target === "string" ? document.querySelector(target) : target;
      if (!el) return;

      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: Math.max(0, top), behavior });
    },
    [],
  );

  const focusProject = useCallback((slug: string) => {
    releaseDocumentScrollLocks();
    setHighlightedProjectSlug(slug);
    const targetEl = document.getElementById(`project-${slug}`);
    if (targetEl) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const top =
        targetEl.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reduced ? "auto" : "smooth",
      });
    }
    window.setTimeout(() => {
      setHighlightedProjectSlug((prev) => (prev === slug ? null : prev));
    }, 2400);
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        activeSection,
        highlightedProjectSlug,
        scrollTo,
        setActiveSection,
        focusProject,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
