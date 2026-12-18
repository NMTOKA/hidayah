"use client";

import { useActionState } from "react";
import { submitEnquiry, type FormState } from "@/app/actions/submit";
import { OFFERED_ENQUIRY_KINDS } from "@/lib/validation/forms";
import { TextField, TextArea, SelectField, CheckboxField, Honeypot } from "./Field";

const initial: FormState = { ok: false };

export function EnquiryForm({ defaultKind = "general" }: { defaultKind?: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const e = state.errors ?? {};

  if (state.ok) {
    return (
      <div
        role="status"
        className="rounded-card border-2 border-navy-700 bg-navy-100 p-8"
      >
        <h2 className="text-xl">Message received</h2>
        <p className="mt-3 mb-0 text-ink-900">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-6">
      {/* Errors are announced, and focus order still starts at the top
          of the form so a screen reader user hears the summary first. */}
      {(state.message || Object.keys(e).length > 0) && (
        <div
          role="alert"
          className="rounded-card border-2 border-error bg-white p-5"
        >
          <p className="m-0 font-semibold text-error">
            {state.message ?? "Please check the highlighted fields below."}
          </p>
        </div>
      )}

      <SelectField
        id="kind"
        name="kind"
        label="What is this about?"
        defaultValue={defaultKind}
        options={OFFERED_ENQUIRY_KINDS.map((k) => ({ value: k.value, label: k.label }))}
        error={e.kind}
        required
      />
      <TextField
        id="name"
        name="name"
        label="Your name"
        autoComplete="name"
        error={e.name}
        required
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          id="email"
          name="email"
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          hint="Either an email or a phone number is fine."
          error={e.email}
        />
        <TextField
          id="phone"
          name="phone"
          label="Phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          error={e.phone}
        />
      </div>
      <TextField
        id="postcode"
        name="postcode"
        label="Postcode"
        inputMode="numeric"
        autoComplete="postal-code"
        hint="So we can tell you what we can deliver in your area."
        error={e.postcode}
      />
      <TextArea
        id="message"
        name="message"
        label="How can we help?"
        hint="Tell us what is happening. You do not need to use the right words for it."
        error={e.message}
        required
      />

      {/* APP 3.3 — sensitive information requires explicit consent, and
          the collection notice must be visible at the point of collection. */}
      <div className="rounded-card bg-sand-200/60 p-5">
        <CheckboxField
          id="consent"
          name="consent"
          error={e.consent}
          label={
            <>
              I agree to Hidayah using the information I have given here to respond to my
              enquiry and, where relevant, to arrange care. This may include health
              information.{" "}
              <a
                href="/legal/privacy"
                className="font-semibold"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read our privacy policy
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </>
          }
        />
      </div>

      <Honeypot />

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-[3.5rem] w-full items-center justify-center rounded-button bg-navy-700 px-8 py-4 text-lg font-semibold text-sand-50 hover:bg-navy-900 disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
