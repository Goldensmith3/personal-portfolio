"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { UiIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

interface PortfolioImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
}

export function PortfolioImage({
  src,
  alt,
  className,
  fallbackLabel = "VISUAL PREVIEW",
  ...rest
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "w-full h-full flex flex-col items-center justify-center gap-gutter-sm bg-surface-container text-on-surface-variant p-gutter-md text-center",
          className,
        )}
      >
        <UiIcon name="architecture" className="w-8 h-8 text-primary-light" />
        <span className="font-mono text-label-mono uppercase text-primary-light">
          {fallbackLabel}
        </span>
        <span className="font-body text-body-sm text-on-surface-muted max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  const isSvg = typeof src === "string" && src.endsWith(".svg");

  return (
    <Image
      src={src}
      alt={alt}
      unoptimized={isSvg}
      className={className}
      onError={() => setHasError(true)}
      {...rest}
    />
  );
}
