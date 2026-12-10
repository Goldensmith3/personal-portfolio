import type { ReactNode } from "react";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { ConnectionMonitor } from "@/components/errors/ConnectionMonitor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SectionRail } from "@/components/layout/SectionRail";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollContext";
import { GlobalLavender3DBackground } from "@/components/three/GlobalLavender3DBackground";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { PageTransition } from "@/components/ui/PageTransition";
import { Preloader } from "@/components/ui/Preloader";

export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <MotionProvider>
      <SmoothScrollProvider>
        <Preloader />
        <ConnectionMonitor />
        <ScrollProgress />
        <CustomCursor />
        <div className="relative z-10 min-h-screen flex flex-col futuristic-grid-stage overflow-x-clip">
          <GlobalLavender3DBackground />
          <div className="relative z-10 flex-1 flex flex-col">
            <Navbar />
            <SectionRail />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </div>
        </div>
      </SmoothScrollProvider>
    </MotionProvider>
  );
}
