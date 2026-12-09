import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MagneticWrapperProps {
  children: ReactNode;
  className?: string;
  maxOffset?: number;
}

export function MagneticWrapper({
  children,
  className,
}: MagneticWrapperProps) {
  return <div className={cn("inline-block", className)}>{children}</div>;
}
