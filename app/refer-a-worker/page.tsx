import type { Metadata } from "next";
import { FormPageShell } from "@/components/site/FormPageShell";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Refer a worker",
  description:
    "Know a good nurse, carer or support worker? Refer them to Hidayah Health Care Australia.",
  alternates: { canonical: "/refer-a-worker" },
};

export default function ReferWorkerPage() {
  return (
    <FormPageShell
      eyebrow="Referrals"
      heading="Know someone good?"
      intro="The best people we hire usually come from someone who already works with us. Tell us who they are and we will take it from there."
      aside={
        <div className="rounded-card border border-sand-200 bg-white p-6">
          <h2 className="text-xl">Before you refer</h2>
          <p className="mt-3 mb-0 text-ink-600">
            Please ask them first. We will contact them directly, and being called out of
            the blue about a job they did not ask about is not a good first impression of
            us — or of you.
          </p>
        </div>
      }
    >
      <h2 className="text-2xl">Tell us about them</h2>
      <p className="mt-3 mb-8 text-ink-600">
        Their name, what they do, and how to reach them. Use the message box.
      </p>
      <EnquiryForm defaultKind="careers" />
    </FormPageShell>
  );
}
