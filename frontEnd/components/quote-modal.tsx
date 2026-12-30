"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { EnquiryIntent } from "@/lib/enquiry";

export function QuoteModal({
  open,
  onClose,
  title = "Request a Quote",
  initialIntent = "build",
  projectContext,
  initialMessage,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  initialIntent?: EnquiryIntent;
  projectContext?: string;
  initialMessage?: string;
}) {
  const trigger = useRef<HTMLElement | null>(null);

  return (
    <Dialog open={open} onOpenChange={(value) => { if (!value) onClose(); }}>
      <DialogContent
        className="max-h-[calc(100dvh-1rem)] w-[calc(100%_-_1rem)] max-w-lg gap-0 overflow-y-auto rounded-2xl bg-white p-0"
        onOpenAutoFocus={() => {
          if (document.activeElement instanceof HTMLElement) trigger.current = document.activeElement;
        }}
        onCloseAutoFocus={(event) => {
          if (trigger.current?.isConnected) {
            event.preventDefault();
            trigger.current.focus();
          }
        }}
      >
        <div className="border-b px-6 py-4 pr-12">
          <DialogTitle className="font-heading text-lg font-semibold text-brand-navy-deep">{title}</DialogTitle>
          <DialogDescription className="mt-1 text-xs">Tell us about your project and what you want to improve.</DialogDescription>
        </div>
        {open && (
          <ContactForm
            compact
            initialIntent={initialIntent}
            projectContext={projectContext}
            initialMessage={initialMessage}
            onClose={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

export function ProjectEnquiryButton({
  children,
  className,
  intent = "unsure",
  projectContext,
}: {
  children: string;
  className?: string;
  intent?: EnquiryIntent;
  projectContext?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button className={className} onClick={() => setOpen(true)}>
        {children}<ArrowRight className="ml-2 size-4" />
      </Button>
      <QuoteModal
        open={open}
        onClose={() => setOpen(false)}
        title="Talk through your project"
        initialIntent={intent}
        projectContext={projectContext}
      />
    </>
  );
}
