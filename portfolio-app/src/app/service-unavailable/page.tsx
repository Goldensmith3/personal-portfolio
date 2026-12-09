import type { Metadata } from "next";
import { ServiceUnavailableExperience } from "@/components/errors/ServiceUnavailableExperience";
import { getServiceUnavailableConfig } from "@/lib/service-status";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "503 — Service Temporarily Unavailable",
  robots: { index: false, follow: false },
};

export default function ServiceUnavailablePage() {
  const { retryAfterSeconds } = getServiceUnavailableConfig();

  return (
    <main className="flex-1">
      <ServiceUnavailableExperience retryAfterSeconds={retryAfterSeconds} />
    </main>
  );
}
