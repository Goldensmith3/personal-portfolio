import type { Metadata } from "next";
import { NotFoundExperience } from "@/components/errors/NotFoundExperience";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return (
    <main className="flex-1">
      <NotFoundExperience />
    </main>
  );
}
