import type { Metadata } from "next";
import { MaintenanceExperience } from "@/components/errors/MaintenanceExperience";
import { getMaintenanceConfig } from "@/lib/service-status";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Under Maintenance",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  const { message, estimatedEnd, retryAfterSeconds } = getMaintenanceConfig();

  return (
    <main className="flex-1">
      <MaintenanceExperience
        message={message}
        estimatedEnd={estimatedEnd}
        retryAfterSeconds={retryAfterSeconds}
      />
    </main>
  );
}
