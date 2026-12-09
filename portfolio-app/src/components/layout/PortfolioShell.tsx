import type { ReactNode } from "react";
import { CursorSpotlight } from "@/components/layout/CursorSpotlight";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { PageTransition } from "@/components/ui/PageTransition";

export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <ScrollProgress />
      <CursorSpotlight />
      <div className="relative z-10 min-h-screen flex flex-col futuristic-grid-stage">
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </div>
    </MotionProvider>
  );
}
