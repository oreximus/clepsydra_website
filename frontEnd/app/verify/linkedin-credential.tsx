"use client";

import { useState } from "react";
import { Copy, ExternalLink } from "lucide-react";

export function LinkedInCredential({
  fields,
  addToProfileUrl,
}: {
  fields: { label: string; value: string }[];
  addToProfileUrl?: string;
}) {
  const [notice, setNotice] = useState("");

  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice(`${label} copied.`);
    } catch {
      setNotice(`Select the ${label.toLowerCase()} field to copy it manually.`);
    }
  }

  return (
    <details className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <summary className="cursor-pointer font-semibold text-brand-navy-deep">Add to LinkedIn</summary>
      <p className="my-3 text-sm text-slate-600">
        Copy these details into LinkedIn’s Licenses &amp; certifications form. Use the verification link as the Credential URL.
      </p>
      <div className="space-y-3">
        {fields.map(({ label, value }) => (
          <div key={label} className="space-y-1">
            <label htmlFor={`linkedin-${label.replaceAll(" ", "-")}`} className="text-xs font-medium text-slate-600">{label}</label>
            <div className="flex gap-2">
              <input id={`linkedin-${label.replaceAll(" ", "-")}`} readOnly value={value} onFocus={(event) => event.currentTarget.select()}
                className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm text-brand-navy-deep" />
              <button type="button" aria-label={`Copy ${label}`} onClick={() => void copy(label, value)}
                className="rounded-md border border-slate-300 bg-white px-2 text-brand-blue"><Copy className="size-4" aria-hidden="true" /></button>
            </div>
          </div>
        ))}
      </div>
      <p role="status" className="mt-2 text-xs text-slate-600">{notice}</p>
      <a href={addToProfileUrl || "https://www.linkedin.com/in/me/"} target="_blank" rel="noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-brand-blue px-3 py-2 text-sm font-semibold text-white">
        {addToProfileUrl ? "Add to LinkedIn profile" : "Open your LinkedIn profile"}
        <ExternalLink className="size-4" aria-hidden="true" />
      </a>
    </details>
  );
}
