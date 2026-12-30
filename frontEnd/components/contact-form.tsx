"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { enquiryIntents, orvopsDemoUrl, type EnquiryIntent } from "@/lib/enquiry";

const emptyFields = { name: "", email: "", phone: "", message: "" };

export function ContactForm({
  initialIntent = "unsure",
  projectContext,
  initialMessage,
  onClose,
  compact = false,
}: {
  initialIntent?: EnquiryIntent;
  projectContext?: string;
  initialMessage?: string;
  onClose?: () => void;
  compact?: boolean;
}) {
  const id = useId();
  const [intent, setIntent] = useState(initialIntent);
  const [fields, setFields] = useState(() => ({
    ...emptyFields,
    message: initialMessage ?? "",
  }));
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const labelClass = "mb-2 block font-heading text-sm font-medium text-brand-navy-deep";
  const sending = status === "sending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || intent === "demo") return;

    setStatus("sending");
    try {
      const subject = projectContext
        ? `${enquiryIntents[intent]} — ${projectContext}`
        : enquiryIntents[intent];
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, subject }),
      });

      if (!response.ok) throw new Error("Enquiry delivery failed");
      setFields(emptyFields);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const content = status === "sent" ? (
    <div className="flex flex-col items-center text-center" role="status">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-brand-sky-light/20 text-brand-navy">
        <CheckCircle className="size-7" />
      </div>
      <h3 className="mb-2 font-heading text-xl font-semibold text-brand-navy-deep">Enquiry sent</h3>
      <p className="mb-6 font-body text-sm text-muted-foreground">
        We&apos;ll review your message and get back to you within 24–48 hours.
      </p>
      <Button variant="outline" className="rounded-button" onClick={onClose ?? (() => setStatus("idle"))}>
        {onClose ? "Close" : "Send another enquiry"}
      </Button>
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="space-y-5">
      {projectContext && <p className="text-sm text-muted-foreground">Enquiry about <strong>{projectContext}</strong></p>}
      <fieldset disabled={sending}>
        <legend className={labelClass}>How can we help?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {Object.entries(enquiryIntents).map(([value, label]) => (
            <label key={value} className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#E5EAF4] px-3 py-2 text-sm text-brand-navy-deep">
              <input
                type="radio"
                name={`${id}-intent`}
                value={value}
                checked={intent === value}
                onChange={() => setIntent(value as EnquiryIntent)}
                className="accent-brand-blue"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {intent === "demo" ? (
        <Button asChild className="w-full rounded-button bg-brand-gradient font-heading font-semibold text-white shadow-brand-md hover:brightness-110">
          <a href={orvopsDemoUrl}>Go to the ORVOPS demo <ArrowUpRight className="ml-2 size-4" /></a>
        </Button>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className={labelClass}>Name *</label>
              <Input id={`${id}-name`} name="name" autoComplete="name" required maxLength={120} disabled={sending}
                value={fields.name} onChange={(event) => setFields({ ...fields, name: event.target.value })} />
            </div>
            <div>
              <label htmlFor={`${id}-email`} className={labelClass}>Email *</label>
              <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} disabled={sending}
                value={fields.email} onChange={(event) => setFields({ ...fields, email: event.target.value })} />
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className={labelClass}>Phone (optional)</label>
            <Input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={40} disabled={sending}
              value={fields.phone} onChange={(event) => setFields({ ...fields, phone: event.target.value })} />
          </div>
          <div>
            <label htmlFor={`${id}-message`} className={labelClass}>What are you trying to improve? *</label>
            <Textarea id={`${id}-message`} name="message" required maxLength={5000} disabled={sending}
              rows={compact ? 4 : 5} value={fields.message} onChange={(event) => setFields({ ...fields, message: event.target.value })}
              placeholder="Tell us how you handle it today and where it gets stuck. Include a timeline or budget if you know it." />
          </div>
          {status === "failed" && (
            <p role="alert" className="text-sm text-destructive">
              We couldn&apos;t send your enquiry. Try again or email{" "}
              <a href="mailto:contact@clepsydratechnologies.com" className="underline">contact@clepsydratechnologies.com</a>.
            </p>
          )}
          <Button type="submit" size="lg" disabled={sending} className="w-full rounded-button bg-brand-gradient font-heading font-semibold text-white shadow-brand-md hover:brightness-110">
            {sending ? <Loader2 className="mr-2 size-4 animate-spin" /> : <Send className="mr-2 size-4" />}
            {sending ? "Sending…" : "Send enquiry"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">Reply within 24–48 hours</p>
        </>
      )}
    </form>
  );

  if (compact) return <div className="px-6 py-6">{content}</div>;

  return (
    <Card className="mx-auto w-full max-w-2xl rounded-card border-[#E5EAF4] bg-white shadow-brand-md">
      <CardContent className="p-5 sm:p-8">{content}</CardContent>
    </Card>
  );
}
