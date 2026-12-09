"use client";

import { useState } from "react";
import { UiIcon } from "@/components/ui/Icons";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { contactContent } from "@/data/contact";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialFormState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const inputBaseClass =
  "w-full px-gutter-md py-gutter-sm rounded bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-muted focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-colors duration-state-change ease-state-change";

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<{
    kind: "idle" | "submitting" | "success" | "error";
    message: string;
  }>({ kind: "idle", message: "" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      setStatus({
        kind: "error",
        message: "Please enter a name between 2 and 100 characters.",
      });
      return;
    }

    if (
      trimmedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      setStatus({
        kind: "error",
        message: "Please provide a valid email address.",
      });
      return;
    }

    if (trimmedSubject.length > 160) {
      setStatus({
        kind: "error",
        message: "Subject must be 160 characters or fewer.",
      });
      return;
    }

    if (trimmedMessage.length < 10 || trimmedMessage.length > 5000) {
      setStatus({
        kind: "error",
        message: "Message must be between 10 and 5000 characters.",
      });
      return;
    }

    setStatus({ kind: "submitting", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      const payload = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !payload.ok) {
        setStatus({
          kind: "error",
          message: payload.message ?? "Unable to process message right now.",
        });
        return;
      }

      setStatus({
        kind: "success",
        message: payload.message ?? contactContent.statusReadyMessage,
      });
      setForm(initialFormState);
    } catch {
      setStatus({
        kind: "error",
        message: "Network error while validating contact payload.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-body text-label-lg text-on-surface">
            Name <span className="text-primary-light">*</span>
          </span>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Your name"
            className={inputBaseClass}
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-body text-label-lg text-on-surface">
            Email <span className="text-primary-light">*</span>
          </span>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="you@company.com"
            className={inputBaseClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-body text-label-lg text-on-surface">Subject</span>
        <input
          type="text"
          name="subject"
          value={form.subject}
          onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
          placeholder="Project inquiry or engineering role"
          className={inputBaseClass}
        />
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-body text-label-lg text-on-surface">
          Message <span className="text-primary-light">*</span>
        </span>
        <textarea
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          placeholder="Share details about your system, team, or timeline..."
          className={inputBaseClass}
        />
      </label>

      <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
        <MagneticWrapper maxOffset={5}>
          <button
            type="submit"
            disabled={status.kind === "submitting"}
            className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded bg-gradient-to-r from-primary to-secondary text-on-primary font-body text-label-lg electric-glow hover:opacity-95 transition-all duration-state-change ease-state-change disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
          >
            <span>
              {status.kind === "submitting" ? "Sending..." : contactContent.submitLabel}
            </span>
            <UiIcon name="send" className="w-4 h-4 text-on-primary" />
          </button>
        </MagneticWrapper>

        {status.message ? (
          <span
            role="status"
            className={cn(
              "font-body text-body-sm",
              status.kind === "error" ? "text-error" : "text-success",
            )}
          >
            {status.message}
          </span>
        ) : null}
      </div>
    </form>
  );
}
