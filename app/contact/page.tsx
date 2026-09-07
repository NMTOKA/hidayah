import type { Metadata } from "next";
import { FormPageShell } from "@/components/site/FormPageShell";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Talk to Hidayah Health Care Australia about aged care, NDIS support, staffing or working with us. Free, no-obligation conversation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <FormPageShell
      eyebrow="Contact"
      heading="Start with a conversation."
      intro="Tell us what is going on and we will tell you honestly what your options are — including when the answer is another provider."
      aside={
        <div className="space-y-6">
          <div className="rounded-card border border-sand-200 bg-white p-6">
            <h2 className="text-xl">Call us</h2>
            <p className="mt-3 mb-0">
              <a href={site.phoneHref} className="text-lg font-semibold">
                {site.phone}
              </a>
            </p>
            <p className="mt-3 mb-0 text-ink-600">
              If you need an interpreter, tell us and we will arrange one at no cost. You
              can also call the Translating and Interpreting Service on 131 450 and ask
              them to phone us.
            </p>
          </div>
          <div className="rounded-card border border-sand-200 bg-white p-6">
            <h2 className="text-xl">Making a complaint?</h2>
            <p className="mt-3 text-ink-600">
              Choose &ldquo;a complaint or concern&rdquo; and it will be handled as one.
              You can also go straight to a regulator without coming to us first.
            </p>
            <p className="mt-3 mb-0">
              <a href="/legal/feedback-and-complaints" className="font-semibold">
                How complaints work
              </a>
            </p>
          </div>
          <div className="rounded-card bg-gold-100 p-6">
            <h2 className="text-xl">In an emergency</h2>
            <p className="mt-3 mb-0 text-ink-900">
              This form is not monitored around the clock. If someone is at immediate risk,
              call <strong>000</strong>.
            </p>
          </div>
        </div>
      }
    >
      <h2 className="text-2xl">Send us a message</h2>
      <p className="mt-3 mb-8 text-ink-600">
        We aim to respond within two business days.
      </p>
      <EnquiryForm />
    </FormPageShell>
  );
}
