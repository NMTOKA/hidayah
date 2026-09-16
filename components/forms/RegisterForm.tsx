"use client";

import { useActionState } from "react";
import { submitApplication, type FormState } from "@/app/actions/submit";
import { AU_STATES } from "@/lib/content/types";
import { TextField, TextArea, SelectField, CheckboxField, Honeypot } from "./Field";

const initial: FormState = { ok: false };

const PROFESSIONS = [
  "Domestic assistance / cleaning",
  "Registered Nurse",
  "Enrolled Nurse",
  "Assistant in Nursing",
  "Aged care / support worker",
  "Disability support worker",
  "Allied health professional",
  "Allied health assistant",
  "Corporate / administration",
  "Other",
];

export function RegisterForm({
  jobSlug,
  jobTitle,
}: {
  jobSlug?: string;
  jobTitle?: string;
}) {
  const [state, action, pending] = useActionState(submitApplication, initial);
  const e = state.errors ?? {};

  if (state.ok) {
    return (
      <div role="status" className="rounded-card border-2 border-jade-700 bg-jade-100 p-8">
        <h2 className="text-xl">Registration received</h2>
        <p className="mt-3 mb-0 text-ink-900">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-6">
      {(state.message || Object.keys(e).length > 0) && (
        <div role="alert" className="rounded-card border-2 border-error bg-white p-5">
          <p className="m-0 font-semibold text-error">
            {state.message ?? "Please check the highlighted fields below."}
          </p>
        </div>
      )}

      {jobSlug && (
        <>
          <input type="hidden" name="jobSlug" value={jobSlug} />
          <div className="rounded-card bg-jade-100 p-5">
            <p className="m-0">
              Applying for: <strong>{jobTitle ?? jobSlug}</strong>
            </p>
          </div>
        </>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField id="firstName" name="firstName" label="First name" autoComplete="given-name" error={e.firstName} required />
        <TextField id="lastName" name="lastName" label="Last name" autoComplete="family-name" error={e.lastName} required />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField id="email" name="email" label="Email" type="email" inputMode="email" autoComplete="email" error={e.email} required />
        <TextField id="phone" name="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" error={e.phone} required />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField id="postcode" name="postcode" label="Postcode" inputMode="numeric" autoComplete="postal-code" error={e.postcode} />
        <SelectField
          id="state"
          name="state"
          label="State"
          options={[{ value: "", label: "Select…" }, ...AU_STATES.map((s) => ({ value: s, label: s }))]}
          error={e.state}
        />
      </div>
      <SelectField
        id="profession"
        name="profession"
        label="Your profession"
        options={[{ value: "", label: "Select…" }, ...PROFESSIONS.map((p) => ({ value: p, label: p }))]}
        error={e.profession}
      />
      <TextField
        id="languages"
        name="languages"
        label="Languages you speak"
        hint="Besides English. This is a genuine skill for us, not a diversity question — it affects who we can match you with."
        error={e.languages}
      />
      <TextArea
        id="message"
        name="message"
        label="Anything you want us to know"
        hint="Availability, the kind of work you are after, or anything else. Optional."
        rows={5}
        error={e.message}
      />

      <div className="rounded-card bg-gold-100 p-5">
        <p className="m-0 font-semibold">You do not need your CV right now.</p>
        <p className="mt-2 mb-0 text-ink-600">
          Register first — we will ask for your CV and compliance documents when we contact
          you.
        </p>
      </div>

      <div className="rounded-card bg-sand-200/60 p-5 space-y-4">
        <CheckboxField
          id="rightToWork"
          name="rightToWork"
          error={e.rightToWork}
          label="I have the right to work in Australia."
        />
        <CheckboxField
          id="consent"
          name="consent"
          error={e.consent}
          label={
            <>
              I agree to Hidayah storing and using this information to consider me for work.{" "}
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
        className="inline-flex min-h-[3.5rem] w-full items-center justify-center rounded-button bg-jade-700 px-8 py-4 text-lg font-semibold text-sand-50 hover:bg-jade-900 disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Register with us"}
      </button>
    </form>
  );
}
