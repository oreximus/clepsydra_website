# Clepsydra certificate plan

## Where it belongs

Add an owner-only **Certificates** entry to the company website dashboard. Link it to **Document & ID Manager → Certificates** in the ERP, which will own issuing, imports and revocations. The two apps use separate logins today, so staff may need to sign in to the ERP. Put the public verifier on the existing company website under `/verify`.

The ERP already has intern records, role and date fields, document links, company ID generation and an editable certificate status. Add a dedicated certificate register in the ERP’s Supabase project. Each credential can link to an ERP intern or employee or be issued to a standalone recipient. Keep the issued details as a snapshot so edits to a person’s ERP record leave the published credential accurate to what was issued.

## Rollout

1. **Pilot with internship certificates.** Add one branded PDF template, a preview and explicit owner approval. Each credential gets a printable lookup code and a permanent verification URL. Print both on the PDF and encode the URL in the QR. The website accepts the full code or opens the link directly. It displays the recipient name, certificate title, issuer, date and current status from a read-only ERP lookup. Keep drafts, contact details and archived PDFs private. Distinguish valid, revoked, unknown and temporarily unavailable results.
2. **Support existing certificates.** Let the owner review old certificate details against company records before registering them. Provide a branded PDF with the new QR or stamp the code and QR onto a copy of an existing PDF. Leave an already distributed copy usable through number lookup if it has a unique number that can be matched to the registered credential. Log issuance, revocation and replacements.
3. **Add bulk issuance.** Select ERP intern records or upload a CSV exported from Excel or Google Sheets. Preview the batch, report bad rows and duplicate candidates, and issue after confirmation. Use small batches with safe retries, then export a ZIP of PDFs plus a CSV of the verification links. Add other certificate types by introducing templates after the internship pilot.

## Pilot acceptance checks

- A phone scan, a typed code and a LinkedIn Credential URL resolve to the same current status.
- Revoking a certificate updates its original link. Issuing a replacement creates its own ID and records the relationship.
- The ERP rejects non-owner writes. The verifier exposes only exact-match results and approved public fields, applies rate limits, and excludes results from search indexing.
- Retrying a batch does not issue duplicate credentials. Supabase quota headroom and a backup export are checked before launch.

## LinkedIn

- LinkedIn documents a free Add to Profile button for issuers with a LinkedIn Page. The supported flow takes the recipient to a static form where they enter the certificate details themselves. LinkedIn says older customized buttons now lead to that same experience. [LinkedIn provider FAQ](https://www.linkedin.com/help/linkedin/answer/a527099)
- Show copyable certificate title, issuing organization, dates, credential ID and public verification URL next to the button. The recipient can save these details in LinkedIn’s Licenses & certifications section. The public Clepsydra page can show the current status when someone follows the credential URL. [LinkedIn provider guide](https://www.linkedin.com/help/linkedin/answer/a595165) · [U.S. Department of Labor guide, p. 19](https://www.dol.gov/sites/dolgov/files/VETS/files/LinkedInProfiles_PG_Interactive_Feb2026.pdf#page=19)
- LinkedIn’s self-service API permissions cover sign-in profile details and social actions. Its own verification badge covers identity, workplace and educational institution. Plan for the certificate to show as issued by Clepsydra, with Clepsydra providing the verification result. [LinkedIn API permissions](https://learn.microsoft.com/en-us/linkedin/shared/authentication/getting-access) · [LinkedIn profile verifications](https://www.linkedin.com/help/linkedin/answer/a1359065)

## Supabase Free

| Allowance | Published Free quota |
| --- | --- |
| Database | 500 MB per project |
| File storage | 1 GB |
| Egress | 5 GB uncached and 5 GB cached |
| Active projects | 2 |
| Monthly active users | 50,000 |

[Supabase pricing](https://supabase.com/pricing) · [Supabase billing and quota scope](https://supabase.com/docs/guides/platform/billing-on-supabase)

- Keep the authoritative credential records in the ERP database and expose a narrow verification lookup to the website. Generate PDFs from versioned templates and produce QR images locally. Download generated files directly and use private storage for originals that need to be retained. The 1 GB quota and egress allowances also need to account for existing usage. [Supabase private storage](https://supabase.com/docs/guides/storage/buckets/fundamentals) · [Supabase billing and quota scope](https://supabase.com/docs/guides/platform/billing-on-supabase)
- At 200 KB each, 1,000 retained PDFs use about 200 MB before accounting for existing files. Generating PDFs on demand reduces stored file volume. Public verification can return a lightweight credential record, with the download available only when needed.
- Supabase can pause a Free project after a week of low database activity. That would interrupt the live verifier until the project is resumed. Free projects can use Supabase CLI database dumps for backups. Uploaded PDF originals need their own backup alongside those dumps. [Supabase project pausing](https://supabase.com/docs/guides/platform/free-project-pausing) · [Supabase database backups](https://supabase.com/docs/guides/platform/backups)
- The plan reuses the company domain and existing commercial-use hosting. Confirm the live hosting plan and Supabase usage before rollout. Vercel describes its Hobby plan as personal and noncommercial. [Vercel pricing](https://vercel.com/pricing)

## Google Drive

Drive is a possible private archive for original PDFs or exports. Access to link-shared files follows Drive permissions and may require a resource key. Use a Clepsydra URL on certificates so the public lookup can reflect status changes and keep working if the document archive changes. [Google Drive link sharing](https://developers.google.com/workspace/drive/api/guides/resource-keys)
