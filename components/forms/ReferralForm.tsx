"use client";

import { useActionState } from "react";
import { submitReferral, type FormState } from "@/app/actions/submit";
import { TextField, TextArea, SelectField, CheckboxField, Honeypot } from "./Field";

const initial: FormState = { ok: false };

export function ReferralForm() {
  const [state, action, pending] = useActionState(submitReferral, initial);
  const e = state.errors ?? {};

  if (state.ok) {
    return (
      <div role="status" className="rounded-card border-2 border-navy-700 bg-navy-100 p-8">
        <h2 className="text-xl">Referral received</h2>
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

      <fieldset className="space-y-6 border-0 p-0">
        <legend className="text-xl font-semibold">About you</legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField id="referrerName" name="referrerName" label="Your name" autoComplete="name" error={e.referrerName} required />
          <TextField id="referrerOrg" name="referrerOrg" label="Your organisation" error={e.referrerOrg} />
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField id="referrerEmail" name="referrerEmail" label="Email" type="email" inputMode="email" autoComplete="email" error={e.referrerEmail} required />
          <TextField id="referrerPhone" name="referrerPhone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" error={e.referrerPhone} />
        </div>
      </fieldset>

      <fieldset className="space-y-6 border-0 p-0">
        <legend className="text-xl font-semibold">About the person you are referring</legend>
        {/* Initials and postcode only. We do not collect a full identity
            from a third party before the person is our client. */}
        <div className="rounded-card bg-gold-100 p-5">
          <p className="m-0 text-ink-900">
            Please give initials and postcode only at this stage — not a full name or address.
            We will collect the rest directly from the person once they have agreed.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField id="clientInitials" name="clientInitials" label="Their initials" error={e.clientInitials} />
          <TextField id="clientPostcode" name="clientPostcode" label="Their postcode" inputMode="numeric" error={e.clientPostcode} />
        </div>
        <TextField
          id="serviceNeeded"
          name="serviceNeeded"
          label="What support is needed"
          /* Respite was an example here while it is a planned service we do
             not deliver, and we do not deliver SIL at all — it needs
             registration. Examples now name only current supports. */
          hint="For example: daily personal care, household tasks, community access."
          error={e.serviceNeeded}
          required
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <SelectField
            id="fundingType"
            name="fundingType"
            label="Funding"
            options={[
              { value: "", label: "Select…" },
              { value: "NDIS", label: "NDIS" },
              { value: "Private", label: "Private / self funded" },
              { value: "Unknown", label: "Not sure yet" },
            ]}
            error={e.fundingType}
          />
          <SelectField
            id="urgency"
            name="urgency"
            label="How urgent"
            options={[
              { value: "", label: "Select…" },
              { value: "Immediate", label: "Immediate — within 48 hours" },
              { value: "This week", label: "This week" },
              { value: "This month", label: "This month" },
              { value: "Planning ahead", label: "Planning ahead" },
            ]}
            error={e.urgency}
          />
        </div>
        <TextArea id="notes" name="notes" label="Anything else we should know" rows={5} error={e.notes} />
      </fieldset>

      <div className="rounded-card bg-sand-200/60 p-5">
        <CheckboxField
          id="consentObtained"
          name="consentObtained"
          error={e.consentObtained}
          label="I confirm the person being referred (or their authorised representative) has agreed to this referral."
        />
      </div>

      <Honeypot />

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-[3.5rem] w-full items-center justify-center rounded-button bg-navy-700 px-8 py-4 text-lg font-semibold text-sand-50 hover:bg-navy-900 disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Send referral"}
      </button>
    </form>
  );
}
