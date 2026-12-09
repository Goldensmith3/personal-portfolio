"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ErrorExperienceStage } from "@/components/errors/ErrorExperienceStage";

interface ConnectionErrorExperienceProps {
  onRecovered?: () => void;
  onDismiss?: () => void;
}

export function ConnectionErrorExperience({
  onRecovered,
  onDismiss,
}: ConnectionErrorExperienceProps) {
  const router = useRouter();
  const [retrying, setRetrying] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleRetryConnection = async () => {
    if (retrying) return;
    setRetrying(true);
    setFeedback(null);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setFeedback(
        "Your device still reports offline status. Reconnect to Wi-Fi or mobile data and try again.",
      );
      setRetrying(false);
      return;
    }

    try {
      const res = await fetch("/", { method: "HEAD", cache: "no-store" });
      if (res.ok) {
        if (onRecovered) {
          onRecovered();
        } else {
          router.push("/");
        }
        return;
      }
      setFeedback(
        `Server responded with HTTP ${res.status}. Network connected, awaiting service availability.`,
      );
    } catch {
      setFeedback(
        "Could not reach the network. Please verify your internet connection and retry.",
      );
    } finally {
      setRetrying(false);
    }
  };

  const handleBackHome = () => {
    if (onDismiss) {
      onDismiss();
    }
    router.push("/");
  };

  return (
    <ErrorExperienceStage
      variant="offline"
      statusCodeLabel="OFFLINE"
      eyebrow="NETWORK DIAGNOSTIC // CLIENT CONNECTION"
      heading="CONNECTION INTERRUPTED"
      subtitle="We couldn't establish a connection."
      description="Please check your internet connection and try again."
      visualCaption="3D NETWORK BRIDGE // LINK DISCONNECTED"
      statusFeedback={feedback}
      actions={[
        {
          label: retrying ? "Retrying Connection..." : "Retry Connection",
          onClick: handleRetryConnection,
          disabled: retrying,
          variant: "primary",
          icon: "refresh",
        },
        onDismiss
          ? {
              label: "Preserve & Dismiss",
              onClick: onDismiss,
              variant: "secondary",
              icon: "close",
            }
          : {
              label: "Back to Home",
              onClick: handleBackHome,
              variant: "secondary",
              icon: "home",
            },
      ]}
    />
  );
}
