import Link from "next/link";
import type { Metadata } from "next";
import { FormPageShell } from "@/components/site/FormPageShell";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Talk to Hidayah Care Australia about subcontracting aged care or disability service delivery, or about working with us. Free, no-obligation conversation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <FormPageShell
      eyebrow="Contact"
      heading="Tell us what you need."
      intro="Your setting, your roster gaps, or the work you are looking for. We will come back to you within two business days with a straight answer — including when the answer is no."
      aside={
        <div className="space-y-6">
          <div className="rounded-card border border-sand-200 bg-white p-6">
            <h2 className="text-xl">Call or email us</h2>
            <p className="mt-3 mb-0">
              <a href={site.phoneHref} className="text-lg font-semibold">
                {site.phone}
              </a>
            </p>
            <p className="mt-2 mb-0">
              <a href={`mailto:${site.email}`} className="font-semibold break-all">
                {site.email}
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
              <Link href="/legal/feedback-and-complaints" className="font-semibold">
                How complaints work
              </Link>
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
