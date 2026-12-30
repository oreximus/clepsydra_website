import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogAccess } from "@/lib/blog-access";

export default async function DashboardCertificatesPage() {
  const access = await getBlogAccess();
  if (access.role !== "owner") notFound();

  const erp = process.env.CERTIFICATE_ERP_URL;
  const manager = erp ? new URL("/doc-manager?tab=certificates", erp).href : null;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="font-heading text-3xl font-bold text-brand-navy-deep">Certificates</h1>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-heading text-lg font-semibold text-brand-navy-deep">Certificate register</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Create templates, issue certificates, export batches, and revoke credentials in the ERP.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-semibold">
          {manager && <a href={manager} className="rounded-lg bg-brand-blue px-4 py-2.5 text-white">Open the ERP</a>}
          <Link href="/verify" className="text-brand-blue underline underline-offset-4">Open public verification</Link>
        </div>
        {!manager && <p className="mt-4 text-sm text-slate-600">The ERP connection has not been configured yet.</p>}
      </div>
    </div>
  );
}
