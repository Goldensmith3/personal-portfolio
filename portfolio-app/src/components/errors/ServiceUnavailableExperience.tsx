"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ErrorExperienceStage,
  type ErrorMetadataChip,
} from "@/components/errors/ErrorExperienceStage";

interface ServiceUnavailableExperienceProps {
  retryAfterSeconds: number | null;
}

export function ServiceUnavailableExperience({
  retryAfterSeconds,
}: ServiceUnavailableExperienceProps) {
  const router = useRouter();
  const [checking, setChecking] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleRetryConnection = async () => {
    if (checking) return;
    setChecking(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/", { method: "HEAD", cache: "no-store" });
      if (res.ok) {
        router.push("/");
        router.refresh();
        return;
      }
      setStatusMessage(
        `Service returned HTTP ${res.status}. Please try again shortly.`,
      );
    } catch {
      setStatusMessage(
        "Unable to reach the server right now. Check your connection and try again.",
      );
    } finally {
      setChecking(false);
    }
  };

  const metadata: ErrorMetadataChip[] = [];
  if (retryAfterSeconds) {
    metadata.push({
      label: "Suggested Retry Window",
      value: `Retry-After: ${retryAfterSeconds}s`,
    });
  }

  return (
    <ErrorExperienceStage
      variant="503"
      statusCodeLabel="503"
      eyebrow="SERVICE INTERRUPTION // HTTP 503"
      heading="503 — SERVICE TEMPORARILY UNAVAILABLE"
      subtitle="Our engineering universe is temporarily offline."
      description="We're experiencing a temporary service interruption. Please try again shortly."
      visualCaption="3D SERVER TOPOLOGY // SERVICE OFFLINE"
      metadata={metadata}
      statusFeedback={statusMessage}
      actions={[
        {
          label: checking ? "Checking Service..." : "Retry Connection",
          onClick: handleRetryConnection,
          disabled: checking,
          variant: "primary",
          icon: "refresh",
        },
        {
          label: "Back to Home",
          href: "/",
          externalHardLink: true,
          variant: "secondary",
          icon: "home",
        },
      ]}
    />
  );
}
