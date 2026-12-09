"use client";

import { useRouter } from "next/navigation";
import { ErrorExperienceStage } from "@/components/errors/ErrorExperienceStage";

export function NotFoundExperience() {
  const router = useRouter();

  const handleGoBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push("/");
  };

  return (
    <ErrorExperienceStage
      variant="404"
      statusCodeLabel="404"
      eyebrow="ROUTE DISCONNECTED // HTTP 404"
      heading="404 — PAGE NOT FOUND"
      subtitle="Looks like this route has moved beyond the engineering universe."
      description="The page you're looking for doesn't exist or may have been moved."
      visualCaption="3D NODE TOPOLOGY // UNRESOLVED ROUTE"
      actions={[
        {
          label: "Back to Home",
          href: "/",
          variant: "primary",
          icon: "home",
        },
        {
          label: "Go Back",
          onClick: handleGoBack,
          variant: "secondary",
          icon: "arrow_back",
        },
        {
          label: "Explore Projects",
          href: "/projects",
          variant: "ghost",
          icon: "arrow_forward",
        },
      ]}
    />
  );
}
