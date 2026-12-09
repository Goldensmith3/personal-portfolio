"use client";

import { useEffect } from "react";
import { ErrorExperienceStage } from "@/components/errors/ErrorExperienceStage";
import "./globals.css";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  retry?: () => void;
  reset?: () => void;
}

export default function GlobalErrorPage({
  error,
  retry,
  reset,
}: GlobalErrorProps) {
  useEffect(() => {
    const refId =
      error && typeof error === "object" && "digest" in error && error.digest
        ? String(error.digest)
        : "global-boundary";
    console.error("[Portfolio GlobalError]", { reference: refId });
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
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
        <title>500 — Something Went Wrong | Golden Smith</title>
        <main className="flex-1">
          <ErrorExperienceStage
            variant="500"
            disableWebGL
            statusCodeLabel="500"
            eyebrow="APPLICATION RECOVERY // HTTP 500"
            heading="500 — SOMETHING WENT WRONG"
            subtitle="An unexpected error interrupted this experience."
            description="Something went wrong while processing your request. Please try again."
            visualCaption="SYSTEM RECOVERY // SAFE FALLBACK"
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
                externalHardLink: true,
                variant: "secondary",
                icon: "home",
              },
            ]}
          />
        </main>
      </body>
    </html>
  );
}
