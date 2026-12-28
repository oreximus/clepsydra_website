"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export interface PreviewableProject {
  title: string;
  url: string;
  previewUrl?: string;
  screenshot?: string;
}

export function PortfolioPreviewImage({ project }: { project: PreviewableProject }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-surface-off">
      {project.screenshot ? (
        <Image
          src={project.screenshot}
          alt=""
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 85vw, 520px"
        />
      ) : (
        <div className="grid h-full place-items-center p-6 text-center font-heading text-lg font-semibold text-brand-navy">
          {project.title}
        </div>
      )}
    </div>
  );
}

export function LivePreviewModal({
  project,
  open,
  onOpenChange,
}: {
  project: PreviewableProject;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [showLive, setShowLive] = useState(false);
  const frameSrc = project.previewUrl ?? (!project.screenshot ? project.url : undefined);

  function changeOpen(value: boolean) {
    if (!value) setShowLive(false);
    onOpenChange(value);
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent className="max-w-6xl gap-0 overflow-hidden bg-white p-0" aria-describedby={undefined}>
        <div className="flex flex-wrap items-center gap-3 border-b px-5 py-3 pr-14">
          <DialogTitle className="font-heading text-sm font-semibold text-brand-navy-deep">
            {project.title}
          </DialogTitle>
          <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
            {frameSrc && !showLive && (
              <Button type="button" variant="outline" size="sm" onClick={() => setShowLive(true)}>
                Load live preview
              </Button>
            )}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-blue hover:underline"
            >
              <ExternalLink aria-hidden="true" className="size-3.5" />
              Open in new tab
            </a>
          </div>
        </div>
        {showLive && frameSrc ? (
          <iframe
            src={frameSrc}
            title={`${project.title} live preview`}
            className="h-[65dvh] w-full border-0 bg-white"
            sandbox="allow-scripts allow-forms allow-popups"
          />
        ) : (
          <PortfolioPreviewImage project={project} />
        )}
      </DialogContent>
    </Dialog>
  );
}
