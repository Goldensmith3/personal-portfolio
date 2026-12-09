import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  headline,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-gutter-sm mb-gutter-xl max-w-3xl", className)}>
      <span className="font-mono text-label-mono uppercase text-primary-light">
        {eyebrow}
      </span>
      <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
        {headline}
      </h1>
      {description ? (
        <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
          {description}
        </p>
      ) : null}
    </div>
  );
}
