import { ArrowUpRight, Boxes, Check, Hotel, Stethoscope, UtensilsCrossed } from "lucide-react";

const products = [
  {
    name: "ORVOPS HMS",
    icon: Stethoscope,
    status: "Live",
    dot: "bg-emerald-500",
    who: "Hospitals, nursing homes and multi-specialty clinics.",
    workflows: [
      "Patient registration, UHID, OPD queues and doctor schedules",
      "IPD admissions, ward board, bed transfers and diagnostics",
      "Pharmacy, TPA insurance, GST billing and staff rosters",
    ],
    demo: { label: "Request an HMS walkthrough", href: "https://www.orvops.com/demo?product=hms" },
    page: "https://www.orvops.com/products/hms",
  },
  {
    name: "Dabbik",
    icon: UtensilsCrossed,
    status: "Live",
    dot: "bg-emerald-500",
    who: "Messes, canteens, tiffin kitchens and their members.",
    workflows: [
      "Member plans, meal quotas, wallets and pause/leave",
      "QR or 4-digit PIN counter attendance and kitchen display",
      "Tiffin batch dispatch, rider routes and collections ledger",
    ],
    demo: { label: "Request a Dabbik demo", href: "https://dabbik.com/for-business#demo" },
    page: "https://www.orvops.com/products/dabbik",
  },
  {
    name: "ORVOPS Hospitality",
    icon: Hotel,
    status: "Live reference",
    dot: "bg-amber-500",
    who: "Independent hotels, resorts and banquet properties.",
    workflows: [
      "Direct room and banquet bookings on the property website",
      "Live room board with phone-based housekeeping status",
      "Room QR dining billed to the folio, GST billing and payroll",
    ],
    demo: { label: "Book a Hospitality demo", href: "https://www.orvops.com/demo" },
    page: "https://www.orvops.com/products/hospitality",
  },
  {
    name: "StockLink",
    icon: Boxes,
    status: "Early access",
    dot: "bg-brand-blue",
    who: "Wholesalers, distributors and multi-location inventory teams.",
    workflows: [
      "Append-only stock ledger with batch cost and FEFO expiry",
      "Split sourcing across hubs and vendors, QC and claims",
      "Inter-location transfers, GST billing and stock reconciliation",
    ],
    demo: { label: "Request StockLink early access", href: "https://www.orvops.com/products/stocklink" },
    page: "https://www.orvops.com/products/stocklink",
  },
];

export function OrvopsComparison() {
  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="scroll-mt-24 border-t border-[#E5EAF4] bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow">Compare the suite</p>
          <h2
            id="compare-heading"
            className="mt-3 font-heading text-[2rem] font-bold leading-[1.1] tracking-[-0.025em] text-brand-navy-deep md:text-[2.5rem]"
          >
            Which ORVOPS product fits?
          </h2>
          <p className="mt-3 font-body text-base leading-relaxed text-muted-foreground sm:text-lg">
            All four platforms are owned and supported by Clepsydra. Start with who uses it and
            the workflows you need to run — then book the demo for that product.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <article
                key={product.name}
                className="flex h-full flex-col rounded-card border border-[#E5EAF4] bg-white p-5 shadow-brand-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-brand-md sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#EEF6FD] text-brand-blue">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF4] bg-surface-off px-2.5 py-1 font-body text-[11px] text-muted-foreground">
                    <span className={`size-1.5 rounded-full ${product.dot}`} aria-hidden="true" />
                    {product.status}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-brand-navy-deep">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <span className="mb-0.5 block font-mono-ui text-[10px] uppercase tracking-[0.16em] text-brand-blue">
                    Who it&apos;s for
                  </span>
                  {product.who}
                </p>
                <div className="mt-5 border-t border-[#EEF2F8] pt-4">
                  <p className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-brand-blue">
                    Workflows covered
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {product.workflows.map((workflow) => (
                      <li key={workflow} className="flex items-start gap-2 text-sm leading-snug text-[#374151]">
                        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#EEF6FD] text-brand-blue">
                          <Check className="size-2.5" aria-hidden="true" />
                        </span>
                        <span>{workflow}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto pt-6">
                  <a
                    href={product.demo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-button bg-brand-gradient px-4 py-2.5 text-center font-heading text-sm font-semibold text-white shadow-brand-sm transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 active:scale-[0.98]"
                  >
                    {product.demo.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a
                    href={product.page}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-button border border-[#D5DEEC] px-4 py-2 font-heading text-xs font-semibold text-brand-navy-deep transition-colors hover:bg-surface-off focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
                  >
                    Product details on orvops.com
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
