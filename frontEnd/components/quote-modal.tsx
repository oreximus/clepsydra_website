"use client";

import { useRef, useState } from "react";
import { Loader2, Send, CheckCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export function QuoteModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const trigger = useRef<HTMLElement | null>(null);

  function close() {
    setIsSuccess(false);
    onClose();
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setIsSuccess(true);
        toast({
          title: "Message sent successfully!",
          description: "We'll get back to you as soon as possible.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        throw new Error("Failed");
      }
    } catch {
      toast({
        title: "Error sending message",
        description: "Please try again later or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(value) => { if (!value) close(); }}>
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
          <DialogTitle className="font-heading text-lg font-semibold text-brand-navy-deep">
            Request a Quote
          </DialogTitle>
          <DialogDescription className="mt-1 text-xs">
            Tell us about your project
          </DialogDescription>
        </div>

            {isSuccess ? (
              <div className="flex flex-col items-center text-center px-6 py-16">
                <div className="size-14 rounded-full bg-brand-sky-light/20 flex items-center justify-center mb-4">
                  <CheckCircle className="size-7 text-brand-navy" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-brand-navy-deep mb-2">
                  Quote Request Sent!
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-6 max-w-xs">
                  Thank you for reaching out. We&apos;ll get back to you within
                  24-48 hours.
                </p>
                <Button
                  variant="outline"
                  onClick={close}
                  className="rounded-button"
                >
                  Close
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-name" className="block font-heading text-xs font-medium text-brand-navy-deep mb-1.5">
                      Name *
                    </label>
                    <Input
                      id="quote-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-email" className="block font-heading text-xs font-medium text-brand-navy-deep mb-1.5">
                      Email *
                    </label>
                    <Input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-phone" className="block font-heading text-xs font-medium text-brand-navy-deep mb-1.5">
                      Phone
                    </label>
                    <Input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-subject" className="block font-heading text-xs font-medium text-brand-navy-deep mb-1.5">
                      Subject *
                    </label>
                    <Input
                      id="quote-subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project type, consultation, etc."
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="quote-message" className="block font-heading text-xs font-medium text-brand-navy-deep mb-1.5">
                    Project Requirements *
                  </label>
                  <Textarea
                    id="quote-message"
                      name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, budget, and any specific requirements..."
                    rows={5}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-button bg-brand-gradient text-white font-heading font-semibold shadow-brand-md hover:brightness-110 h-11"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 size-4" />
                      Submit Request
                    </>
                  )}
                </Button>
              </form>
            )}
      </DialogContent>
    </Dialog>
  );
}
