import Link from "next/link";
import type { Metadata } from "next";
import { FormPageShell } from "@/components/site/FormPageShell";
import { RegisterForm } from "@/components/forms/RegisterForm";
import { getJob } from "@/lib/content/jobs";

export const metadata: Metadata = {
  title: "Register with us",
  description:
    "Register your interest in domestic assistance work with Hidayah, or in nursing and care roles as we grow. You do not need your CV to start.",
  alternates: { canonical: "/careers/register" },
};

export default async function RegisterPage({
  searchParams,
}: PageProps<"/careers/register">) {
  const sp = await searchParams;
  const jobParam = Array.isArray(sp.job) ? sp.job[0] : sp.job;
  const job = jobParam ? await getJob(jobParam) : undefined;

  return (
    <FormPageShell
      eyebrow="Careers"
      heading={job ? `Apply: ${job.title}` : "Register with us"}
      intro={
        job
          ? "Fill this in and we will be in touch about this role. You can send your CV later."
          : "Plenty of our roles are filled before they are advertised. Register and we will contact you when something fits."
      }
      aside={
        <div className="space-y-6">
          <div className="rounded-card border border-sand-200 bg-white p-6">
            <h2 className="text-xl">What we commit to</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-600">
              <li>Paid weekly, on time, at or above award</li>
              <li>Rosters published in advance</li>
              <li>Mandatory training paid at your hourly rate</li>
              <li>Travel between clients paid</li>
              <li>Say no to a shift without consequences</li>
            </ul>
            <p className="mt-4 mb-0">
              <Link href="/careers/why-hidayah" className="font-semibold">
                More about working here
              </Link>
            </p>
          </div>
          <div className="rounded-card bg-gold-100 p-6">
            <h2 className="text-xl">Community languages</h2>
            <p className="mt-3 mb-0 text-ink-900">
              If you speak a community language, tell us. It is a skill we actively look
              for and it affects the work we can offer you.
            </p>
          </div>
        </div>
      }
    >
      <RegisterForm jobSlug={job?.slug} jobTitle={job?.title} />
    </FormPageShell>
  );
}
