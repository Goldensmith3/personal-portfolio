"use client";

import { useState } from "react";
import { UiIcon } from "@/components/ui/Icons";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        setStatus("error");
        window.setTimeout(() => setStatus("idle"), 2400);
        return;
      }
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 2400);
    }
  };

  return (
    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={status === "copied" ? "Email copied" : "Copy email address"}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-surface border border-outline-variant font-mono text-[10px] uppercase tracking-wider text-on-surface-variant hover:text-primary-light hover:border-primary-light active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
      >
        <UiIcon
          name={status === "copied" ? "check" : "content_copy"}
          className="w-3.5 h-3.5 text-primary-light"
        />
        <span>
          {status === "copied"
            ? "Email copied"
            : status === "error"
              ? "Copy blocked"
              : "Copy Email"}
        </span>
      </button>

      {status === "error" ? (
        <a
          href={`mailto:${email}`}
          className="font-mono text-[10px] uppercase tracking-wider text-primary-light underline"
        >
          Mailto
        </a>
      ) : null}
    </div>
  );
}
