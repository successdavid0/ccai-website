"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import Script from "next/script";
import { Button } from "@/components/ui/Button";
import {
  submitContact,
  type ContactState,
} from "@/app/(site)/contact/actions";

const initialState: ContactState = { status: "idle" };

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/**
 * Contact form (PRD 3.3, 6.12). A client component over the `submitContact`
 * server action via `useActionState`. Turnstile renders itself from the
 * Cloudflare script against the `cf-turnstile` div and injects the
 * `cf-turnstile-response` token the action verifies; when no site key is set
 * (local dev) the widget is simply absent and the server action allows it.
 *
 * On a successful send we reset the native form; on failure the action echoes
 * the values back so nothing the person typed is lost, and the error summary is
 * focused for screen-reader users.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const messageId = useId();

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
    if (state.status === "error" && state.message) errorRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-control)] border border-[color:var(--color-line)] bg-[color:var(--color-chapel)] p-6"
      >
        <p className="font-bold text-[color:var(--color-navy)]">
          Message sent
        </p>
        <p className="mt-2 text-[color:var(--color-slate)]">{state.message}</p>
      </div>
    );
  }

  const v = state.values;
  const err = state.errors ?? {};

  return (
    <form ref={formRef} action={formAction} className="max-w-[40rem] space-y-5">
      {SITE_KEY ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="lazyOnload"
        />
      ) : null}

      {state.status === "error" && state.message ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="rounded-[var(--radius-control)] border border-[color:var(--color-altar)] bg-[color:var(--color-altar)]/5 p-4 text-[color:var(--color-altar)]"
        >
          {state.message}
        </div>
      ) : null}

      <Field
        id={nameId}
        name="name"
        label="Your name"
        defaultValue={v?.name}
        error={err.name}
        autoComplete="name"
        required
      />
      <Field
        id={emailId}
        name="email"
        type="email"
        label="Email"
        defaultValue={v?.email}
        error={err.email}
        autoComplete="email"
        required
      />
      <Field
        id={phoneId}
        name="phone"
        type="tel"
        label="Phone (optional)"
        defaultValue={v?.phone}
        error={err.phone}
        autoComplete="tel"
      />

      <div>
        <label htmlFor={messageId} className="block font-bold">
          Message
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={6}
          required
          defaultValue={v?.message}
          aria-invalid={err.message ? true : undefined}
          aria-describedby={err.message ? `${messageId}-err` : undefined}
          className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[color:var(--color-line)] bg-white px-3 py-2.5 text-[length:var(--text-base)]"
        />
        {err.message ? (
          <p
            id={`${messageId}-err`}
            className="mt-1.5 text-[0.95rem] text-[color:var(--color-altar)]"
          >
            {err.message}
          </p>
        ) : null}
      </div>

      {SITE_KEY ? (
        <div className="cf-turnstile" data-sitekey={SITE_KEY} />
      ) : null}

      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  defaultValue,
  error,
  required,
  autoComplete,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  defaultValue?: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[color:var(--color-line)] bg-white px-3 py-2.5 text-[length:var(--text-base)]"
      />
      {error ? (
        <p
          id={`${id}-err`}
          className="mt-1.5 text-[0.95rem] text-[color:var(--color-altar)]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
