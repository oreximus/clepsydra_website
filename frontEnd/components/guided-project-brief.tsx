"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, FileText, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuoteModal } from "@/components/quote-modal";
import {
  briefQuestions,
  buildBriefFile,
  buildBriefSummary,
  emptyBriefAnswers,
  type BriefAnswers,
  type BriefQuestionId,
} from "@/lib/project-brief";

export function GuidedProjectBrief() {
  const [answers, setAnswers] = useState<BriefAnswers>(emptyBriefAnswers);
  const [editedSummary, setEditedSummary] = useState("");
  const [edited, setEdited] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [downloadNote, setDownloadNote] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const generated = useMemo(() => buildBriefSummary(answers), [answers]);
  const summary = edited ? editedSummary : generated;
  const hasSummary = summary.trim().length > 0;

  const updateAnswer = (id: BriefQuestionId, value: string) => {
    setAnswers((previous) => ({ ...previous, [id]: value }));
    setCopyStatus("idle");
    setDownloadNote("");
  };

  const handleSummaryChange = (value: string) => {
    setEdited(true);
    setEditedSummary(value);
    setCopyStatus("idle");
    setDownloadNote("");
  };

  const regenerate = () => {
    setEdited(false);
    setEditedSummary("");
    setCopyStatus("idle");
  };

  async function copySummary() {
    if (!hasSummary) return;
    try {
      await navigator.clipboard.writeText(summary.trim());
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  function downloadSummary() {
    if (!hasSummary) return;
    const blob = new Blob([buildBriefFile(summary)], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "clepsydra-project-brief.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloadNote("Downloaded clepsydra-project-brief.txt");
  }

  return (
    <section
      id="guided-brief"
      aria-labelledby="guided-brief-heading"
      className="scroll-mt-24 rounded-card border border-[#E5EAF4] bg-surface-off p-5 sm:p-8"
    >
      <div className="max-w-2xl">
        <p className="eyebrow">Guided project brief</p>
        <h2
          id="guided-brief-heading"
          className="mt-3 font-heading text-2xl font-bold text-brand-navy-deep md:text-3xl"
        >
          Answer four questions, get a brief you can send
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Your answers build a short, editable summary. Copy it, download it as a text file,
          or carry it straight into the enquiry form.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {briefQuestions.map((question, index) => {
            const fieldId = `brief-${question.id}`;
            return (
              <div
                key={question.id}
                className="rounded-xl border border-[#E5EAF4] bg-white p-4 sm:p-5"
              >
                <label htmlFor={fieldId} className="block">
                  <span className="flex items-baseline gap-2">
                    <span className="font-mono-ui text-[11px] font-medium text-brand-blue">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-sm font-semibold text-brand-navy-deep sm:text-base">
                      {question.label}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {question.hint}
                  </span>
                </label>
                <textarea
                  id={fieldId}
                  value={answers[question.id]}
                  onChange={(event) => updateAnswer(question.id, event.target.value)}
                  rows={2}
                  maxLength={600}
                  className="mt-3 block w-full resize-y rounded-lg border border-[#D5DEEC] bg-white px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-1"
                />
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 rounded-xl border border-[#E5EAF4] bg-white p-5 shadow-brand-sm">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="brief-summary"
                className="flex items-center gap-2 font-heading text-sm font-semibold text-brand-navy-deep"
              >
                <FileText className="size-4 text-brand-blue" aria-hidden="true" />
                Your brief summary
              </label>
              {edited && (
                <button
                  type="button"
                  onClick={regenerate}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-heading text-xs font-semibold text-brand-blue hover:bg-[#EEF6FD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <RefreshCw className="size-3" aria-hidden="true" />
                  Regenerate
                </button>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Updates as you type. Edit it here before copying or sending.
            </p>
            <textarea
              id="brief-summary"
              value={summary}
              onChange={(event) => handleSummaryChange(event.target.value)}
              rows={12}
              maxLength={5000}
              placeholder="Answer the questions and your summary will appear here."
              className="mt-3 block w-full resize-y rounded-lg border border-[#D5DEEC] bg-surface-off px-3 py-2.5 font-body text-sm leading-relaxed text-brand-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-1"
            />
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <Button
                type="button"
                variant="outline"
                onClick={copySummary}
                disabled={!hasSummary}
                className="rounded-button border-[#D0D7E6] font-heading text-sm font-semibold active:scale-[0.98]"
              >
                {copyStatus === "copied" ? (
                  <Check className="size-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="size-4" aria-hidden="true" />
                )}
                {copyStatus === "copied" ? "Copied" : "Copy summary"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={downloadSummary}
                disabled={!hasSummary}
                className="rounded-button border-[#D0D7E6] font-heading text-sm font-semibold active:scale-[0.98]"
              >
                <Download className="size-4" aria-hidden="true" />
                Download .txt
              </Button>
            </div>
            <Button
              type="button"
              onClick={() => setModalOpen(true)}
              disabled={!hasSummary}
              className="mt-2 w-full rounded-button bg-brand-gradient font-heading font-semibold text-white hover:brightness-110 active:scale-[0.98]"
            >
              Carry into the enquiry form
            </Button>
            <p aria-live="polite" className="mt-2 min-h-4 text-xs text-muted-foreground">
              {copyStatus === "copied" && "Summary copied to your clipboard."}
              {copyStatus === "failed" && "Clipboard was unavailable — select the text and copy it manually."}
              {downloadNote}
            </p>
          </div>
        </div>
      </div>

      <QuoteModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Send your project brief"
        initialIntent="build"
        projectContext="Guided project brief"
        initialMessage={summary.trim().slice(0, 5000)}
      />
    </section>
  );
}
