"use client";

import { useState, type FormEvent } from "react";
import { contactMailto } from "@/lib/mailto";

const fields = [
  { name: "firstName", label: "First name", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", autoComplete: "family-name" },
  { name: "email", label: "Email", autoComplete: "email" },
] as const;

const fieldClass =
  "mt-1 block w-full rounded-sm border border-steel bg-paper px-3 py-2 text-base text-ink aria-invalid:border-fire";

type Status =
  | { kind: "idle" | "sending" | "sent" | "invalid" }
  | { kind: "draft"; href: string };
type ContactField = (typeof fields)[number]["name"] | "message";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      firstName: String(data.get("firstName") ?? "").trim(),
      lastName: String(data.get("lastName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      website: String(data.get("website") ?? ""),
    };
    const nextErrors = {
      firstName: payload.firstName ? undefined : "Enter your first name.",
      lastName: payload.lastName ? undefined : "Enter your last name.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)
        ? undefined
        : "Enter a valid email address.",
      message:
        payload.message.length >= 10 && payload.message.length <= 5000
          ? undefined
          : "Enter a message between 10 and 5,000 characters.",
    };
    setErrors(nextErrors);
    const invalidField = Object.entries(nextErrors).find(
      ([, error]) => error,
    )?.[0];
    if (invalidField) {
      setStatus({ kind: "invalid" });
      (form.elements.namedItem(invalidField) as HTMLElement | null)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    let draft = contactMailto(payload);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        delivered?: boolean;
        mailto?: string;
      };
      if (response.ok && result.delivered) {
        form.reset();
        setStatus({ kind: "sent" });
        return;
      }
      if (response.status === 422) {
        setStatus({ kind: "invalid" });
        return;
      }
      draft = result.mailto ?? draft;
    } catch {
      // The visitor can still finish sending through their email app.
    }
    setStatus({ kind: "draft", href: draft });
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.name}
            className={field.name === "email" ? "sm:col-span-2" : undefined}
          >
            <label htmlFor={field.name} className="font-semibold">
              {field.label}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.name === "email" ? "email" : "text"}
              autoComplete={field.autoComplete}
              className={fieldClass}
              required
              aria-invalid={!!errors[field.name]}
              aria-describedby={
                errors[field.name] ? field.name + "-error" : undefined
              }
            />
            {errors[field.name] && (
              <p id={field.name + "-error"} className="mt-1 text-sm text-fire">
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="message" className="font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={5000}
          className={fieldClass}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-fire">
            {errors.message}
          </p>
        )}
      </div>
      <button
        className="action primary disabled:opacity-60"
        type="submit"
        disabled={status.kind === "sending"}
      >
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </button>
      <div role="status" className="text-sm text-steel">
        {status.kind === "sent" && (
          <p>Your message was sent to Fremont High Robotics.</p>
        )}
        {status.kind === "invalid" && (
          <p>Check your contact details and message.</p>
        )}
        {status.kind === "draft" && (
          <p>
            Email delivery is unavailable. Open the draft and send it through
            your email app.
          </p>
        )}
      </div>
      {status.kind === "draft" && (
        <a href={status.href} className="action secondary">
          Open email draft
        </a>
      )}
    </form>
  );
}
