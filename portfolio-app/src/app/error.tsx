"use client";

import { useEffect } from "react";
import { ErrorExperienceStage } from "@/components/errors/ErrorExperienceStage";

interface RouteErrorProps {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}

export default function PortfolioErrorPage({
  error,
  retry,
  reset,
}: RouteErrorProps) {
  useEffect(() => {
    // Log digest/reference safely without exposing stack traces in the rendered UI
    const refId =
      error && typeof error === "object" && "digest" in error && error.digest
        ? String(error.digest)
        : "client-boundary";
    console.error("[Portfolio ErrorBoundary]", { reference: refId });
  }, [error]);

  const handleRetry = () => {
    if (typeof retry === "function") {
      retry();
      return;
    }
    if (typeof reset === "function") {
      reset();
      return;
    }
    window.location.reload();
  };

  return (
    <main className="flex-1">
      <ErrorExperienceStage
        variant="500"
        statusCodeLabel="500"
        eyebrow="RUNTIME INTERRUPTION // HTTP 500"
        heading="500 — SOMETHING WENT WRONG"
        subtitle="An unexpected error interrupted this experience."
        description="Something went wrong while processing your request. Please try again."
        visualCaption="3D SYSTEM CORE // RECOVERY READY"
        actions={[
          {
            label: "Try Again",
            onClick: handleRetry,
            variant: "primary",
            icon: "refresh",
          },
          {
            label: "Back to Home",
            href: "/",
            variant: "secondary",
            icon: "home",
          },
        ]}
      />
    </main>
  );
}
