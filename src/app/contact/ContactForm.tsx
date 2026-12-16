"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendMessage } from "./actions";
import { type ContactField, initialContactState } from "./state";

const label = "block text-sm font-medium";
const input =
  "mt-2 block w-full rounded-xl border border-card-border bg-background/60 px-4 py-3 text-base text-foreground placeholder:text-muted/60 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-accent";

export function ContactForm({ enabled }: { enabled: boolean }) {
  const [state, formAction, pending] = useActionState(sendMessage, initialContactState);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-[2rem] border border-card-border bg-card px-6 py-12 text-center backdrop-blur-sm sm:px-10"
      >
        <p className="font-cjk text-4xl text-accent" aria-hidden>
          謝
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold">Thank you</h2>
        <p className="mx-auto mt-3 max-w-sm leading-7 text-muted">{state.message}</p>
        <Link href="/" className="mt-8 inline-block text-sm font-medium text-accent hover:underline">
          Back to today’s quote
        </Link>
      </div>
    );
  }

  const error = (field: ContactField) => state.errors?.[field];
  const describedBy = (field: ContactField) => (error(field) ? `${field}-error` : undefined);

  return (
    <form
      action={formAction}
      className="rounded-[2rem] border border-card-border bg-card px-6 py-8 shadow-xl shadow-black/[0.04] backdrop-blur-sm sm:px-10 sm:py-10"
    >
      {!enabled ? (
        <p className="mb-6 rounded-xl border border-accent/30 bg-accent/[0.07] px-4 py-3 text-sm leading-6">
          The contact form isn’t switched on yet, so messages can’t be sent. Please check back soon.
        </p>
      ) : null}

      <fieldset disabled={!enabled || pending} className="space-y-5">
        <legend className="sr-only">Send us a message</legend>
        <div>
          <label htmlFor="name" className={label}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            defaultValue={state.values?.name}
            aria-invalid={error("name") ? true : undefined}
            aria-describedby={describedBy("name")}
            className={input}
          />
          <FieldError id="name-error" message={error("name")} />
        </div>

        <div>
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            defaultValue={state.values?.email}
            aria-invalid={error("email") ? true : undefined}
            aria-describedby={describedBy("email")}
            className={input}
          />
          <FieldError id="email-error" message={error("email")} />
        </div>

        <div>
          <label htmlFor="message" className={label}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            maxLength={5000}
            rows={6}
            defaultValue={state.values?.message}
            aria-invalid={error("message") ? true : undefined}
            aria-describedby={describedBy("message")}
            className={`${input} resize-y`}
          />
          <FieldError id="message-error" message={error("message")} />
        </div>

        {/* Honeypot: hidden from people, tempting to bots. */}
        <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:brightness-100"
          >
            {pending ? "Sending…" : "Send message"}
          </button>
          <p aria-live="polite" className="text-sm text-accent">
            {state.status === "error" ? state.message : ""}
          </p>
        </div>
      </fieldset>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-accent">
      {message}
    </p>
  );
}
