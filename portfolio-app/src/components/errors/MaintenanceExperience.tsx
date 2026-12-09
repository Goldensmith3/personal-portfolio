"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ErrorExperienceStage,
  type ErrorMetadataChip,
} from "@/components/errors/ErrorExperienceStage";

interface MaintenanceExperienceProps {
  message: string | null;
  estimatedEnd: string | null;
  retryAfterSeconds: number | null;
}

export function MaintenanceExperience({
  message,
  estimatedEnd,
  retryAfterSeconds,
}: MaintenanceExperienceProps) {
  const router = useRouter();
  const [checking, setChecking] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  const handleCheckAgain = async () => {
    if (checking) return;
    setChecking(true);
    setStatusFeedback(null);

    try {
      const res = await fetch("/", { method: "HEAD", cache: "no-store" });
      if (res.ok) {
        router.push("/");
        router.refresh();
        return;
      }
      setStatusFeedback(
        `Maintenance is still in progress (HTTP ${res.status}).`,
      );
    } catch {
      setStatusFeedback(
        "Unable to verify status right now. Please try again shortly.",
      );
    } finally {
      setChecking(false);
    }
  };

  const metadata: ErrorMetadataChip[] = [];
  if (message) {
    metadata.push({ label: "Maintenance Notice", value: message });
  }
  if (estimatedEnd) {
    metadata.push({ label: "Estimated Completion", value: estimatedEnd });
  }
  if (retryAfterSeconds && !estimatedEnd) {
    metadata.push({
      label: "Retry-After Window",
      value: `${retryAfterSeconds} seconds`,
    });
  }

  return (
    <ErrorExperienceStage
      variant="maintenance"
      statusCodeLabel="MAINTENANCE"
      eyebrow="SCHEDULED UPGRADE // HTTP 503"
      heading="UNDER MAINTENANCE"
      subtitle="We're upgrading the engineering universe."
      description="We're working behind the scenes to improve your experience. We'll be back soon."
      visualCaption="3D SYSTEM UPGRADE // ACTIVE DEPLOYMENT"
      metadata={metadata}
      statusFeedback={statusFeedback}
      actions={[
        {
          label: checking ? "Checking Status..." : "Check Again",
          onClick: handleCheckAgain,
          disabled: checking,
          variant: "primary",
          icon: "refresh",
        },
      ]}
    />
  );
}
