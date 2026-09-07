import type { Metadata } from "next";
import { FormPageShell } from "@/components/site/FormPageShell";
import { ReferralForm } from "@/components/forms/ReferralForm";

export const metadata: Metadata = {
  title: "Refer a client",
  description:
    "Refer someone to Hidayah for aged care or NDIS support. GPs, discharge planners, support coordinators and family members welcome.",
  alternates: { canonical: "/refer" },
};

export default function ReferPage() {
  return (
    <FormPageShell
      eyebrow="Referrals"
      heading="Refer someone to us."
      intro="For GPs, hospital discharge planners, support coordinators, plan managers and family members. We come back within two business days with a clear yes or no on capacity."
      aside={
        <div className="space-y-6">
          <div className="rounded-card border border-sand-200 bg-white p-6">
            <h2 className="text-xl">What happens next</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink-600">
              <li>We acknowledge the referral</li>
              <li>We check capacity in that area honestly</li>
              <li>You get a yes or no within two business days</li>
              <li>If yes, we contact the person directly</li>
            </ol>
          </div>
          <div className="rounded-card bg-gold-100 p-6">
            <h2 className="text-xl">A no is still useful</h2>
            <p className="mt-3 mb-0 text-ink-900">
              If we cannot staff it, we will say so quickly rather than hold someone in
              limbo — and we will point you elsewhere where we can.
            </p>
          </div>
        </div>
      }
    >
      <ReferralForm />
    </FormPageShell>
  );
}
