"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  canUseInAppHistoryBack,
  queueCaseStudyReturnRestore,
  readCaseStudyReturnContext,
  releaseDocumentScrollLocks,
} from "@/components/motion/SmoothScrollContext";
import { UiIcon } from "@/components/ui/Icons";

interface CaseStudyBackLinkProps {
  projectSlug: string;
}

export function CaseStudyBackLink({ projectSlug }: CaseStudyBackLinkProps) {
  const router = useRouter();

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    releaseDocumentScrollLocks();

    const saved = readCaseStudyReturnContext();
    if (saved) {
      queueCaseStudyReturnRestore(saved);
      if (canUseInAppHistoryBack() && window.history.length > 1) {
        router.back();
        return;
      }
      router.push(saved.fromPath === "/projects" ? "/projects" : "/");
      return;
    }

    router.push(`/#project-${projectSlug}`);
  };

  return (
    <Link
      href={`/#project-${projectSlug}`}
      onClick={handleBack}
      className="inline-flex items-center gap-gutter-xs self-start px-3 py-1.5 -ml-3 rounded-md font-body text-label-lg text-primary-light hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light active:scale-[0.98]"
    >
      <UiIcon name="arrow_back" className="w-4 h-4" />
      <span>Back to Featured Projects</span>
    </Link>
  );
}
