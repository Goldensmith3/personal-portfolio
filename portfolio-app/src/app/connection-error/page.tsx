import type { Metadata } from "next";
import { ConnectionErrorExperience } from "@/components/errors/ConnectionErrorExperience";

export const metadata: Metadata = {
  title: "Connection Interrupted",
  robots: { index: false, follow: false },
};

export default function ConnectionErrorPage() {
  return (
    <main className="flex-1">
      <ConnectionErrorExperience />
    </main>
  );
}
