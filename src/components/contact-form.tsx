"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState, type ReactNode } from "react";
import { services } from "@/data/services";
import { formEndpoint, site } from "@/lib/site";

type Fields = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

const empty: Fields = { name: "", email: "", company: "", service: "", message: "" };

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<"idle" | "copied" | "sent" | "error">("idle");

  const mailto = useMemo(() => {
    const body = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Company: ${fields.company}`,
      `Service of interest: ${fields.service}`,
      "",
      fields.message,
    ].join("\n");
    return `mailto:${site.email}?subject=${encodeURIComponent("Horizon GRC consultation request")}&body=${encodeURIComponent(body)}`;
  }, [fields]);

  function validate() {
    const next: Partial<Fields> = {};
    if (!fields.name.trim()) next.name = "Enter your full name.";
    if (!validEmail(fields.email)) next.email = "Enter a valid email address.";
    if (!fields.message.trim()) next.message = "Tell us a little about your needs.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!validate()) return;

    if (formEndpoint) {
      try {
        const response = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(fields),
        });
        if (!response.ok) throw new Error("Form endpoint rejected the request");
        setStatus("sent");
        setFields(empty);
        return;
      } catch {
        setStatus("error");
      }
    }

    window.location.href = mailto;
  }

  async function copySummary() {
    if (!validate()) return;
    const text = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Company: ${fields.company}`,
      `Service of interest: ${fields.service || "Not specified"}`,
      "",
      fields.message,
    ].join("\n");
    await navigator.clipboard.writeText(text);
    setStatus("copied");
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[2rem] border border-line bg-paper-2 p-6 md:p-8" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          <input
            value={fields.name}
            onChange={(event) => setFields({ ...fields, name: event.target.value })}
            className="w-full rounded-xl border border-line bg-paper px-3 py-2.5"
            autoComplete="name"
          />
        </Field>
        <Field label="Email address" error={errors.email}>
          <input
            type="email"
            value={fields.email}
            onChange={(event) => setFields({ ...fields, email: event.target.value })}
            className="w-full rounded-xl border border-line bg-paper px-3 py-2.5"
            autoComplete="email"
          />
        </Field>
        <Field label="Company">
          <input
            value={fields.company}
            onChange={(event) => setFields({ ...fields, company: event.target.value })}
            className="w-full rounded-xl border border-line bg-paper px-3 py-2.5"
            autoComplete="organization"
          />
        </Field>
        <Field label="Service of interest">
          <select
            value={fields.service}
            onChange={(event) => setFields({ ...fields, service: event.target.value })}
            className="w-full rounded-xl border border-line bg-paper px-3 py-2.5"
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </Field>
      </div>
      <div className="mt-5">
        <Field label="Message" error={errors.message}>
          <textarea
            value={fields.message}
            onChange={(event) => setFields({ ...fields, message: event.target.value })}
            rows={6}
            className="w-full rounded-xl border border-line bg-paper px-3 py-2.5"
            placeholder="Tell us about your privacy and compliance needs"
          />
        </Field>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">
        Submitting opens your email client addressed to {site.email}. You can also copy the summary. See our{" "}
        <Link href="/privacy-policy/" className="font-semibold text-deep hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="submit" className="rounded-full bg-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary">
          Send message
        </button>
        <button
          type="button"
          onClick={copySummary}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-deep"
        >
          Copy summary
        </button>
      </div>
      {status === "copied" ? <p className="mt-3 text-sm text-deep">Summary copied. Paste it into an email to {site.email}.</p> : null}
      {status === "sent" ? <p className="mt-3 text-sm text-deep">Thank you. We received your message.</p> : null}
      {status === "error" ? (
        <p className="mt-3 text-sm text-accent">
          The form service could not be reached. Use the email button or copy the summary and send it to {site.email}.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <span className="mt-2 block">{children}</span>
      {error ? <span className="mt-1 block text-sm text-accent">{error}</span> : null}
    </label>
  );
}
