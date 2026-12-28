"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BlogCopyButton({
  label,
  getText,
  className,
}: {
  label: string;
  getText: () => string;
  className?: string;
}) {
  const [status, setStatus] = useState<"ready" | "copied" | "failed">("ready");

  async function copy() {
    try {
      await navigator.clipboard.writeText(getText());
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <Button type="button" variant="ghost" size="sm" className={className} onClick={copy}>
      {status === "copied" ? (
        <Check aria-hidden="true" className="size-3.5" />
      ) : (
        <Copy aria-hidden="true" className="size-3.5" />
      )}
      <span aria-live="polite">
        {status === "copied" ? "Copied" : status === "failed" ? "Copy failed. Retry" : label}
      </span>
    </Button>
  );
}
