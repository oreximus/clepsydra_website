"use client";

import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Bold,
  Italic,
  Heading2,
  List,
  Link,
  Code,
  Image,
  Video,
  Quote,
  SeparatorHorizontal,
  Eye,
  Edit3,
  Loader2,
  Globe,
  FileEdit,
  CalendarClock,
  Plus,
  Trash2,
} from "lucide-react";
import { useBlogRole } from "@/components/dashboard/blog-role";
import { canPublish } from "@/lib/blog-roles";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { blogImageTypes, uploadBlogImage } from "@/lib/blog-image-upload";
import { normalizeLinks, slugify, type BlogLink } from "@/lib/blog";

export interface BlogEditorData {
  title: string;
  content: string;
  excerpt: string;
  tags: string[];
  links: BlogLink[];
  coverImage: string;
  published: boolean;
  scheduledAt: string | null;
}

function localDateInput(value: string | null) {
  if (!value) return "";
  const date = new Date(value);
  const local = new Date(date.valueOf() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

interface Props {
  initialTitle?: string;
  initialContent?: string;
  initialExcerpt?: string;
  initialTags?: string[];
  initialLinks?: BlogLink[];
  initialCoverImage?: string;
  initialPublished?: boolean;
  initialScheduledAt?: string | null;
  onSave: (data: BlogEditorData) => Promise<void>;
  saving?: boolean;
}

export function BlogEditor({
  initialTitle = "",
  initialContent = "",
  initialExcerpt = "",
  initialTags = [],
  initialLinks = [],
  initialCoverImage = "",
  initialPublished = false,
  initialScheduledAt = null,
  onSave,
  saving = false,
}: Props) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [excerpt, setExcerpt] = useState(initialExcerpt);
  const [tagsStr, setTagsStr] = useState(initialTags.join(", "));
  const [links, setLinks] = useState<BlogLink[]>(initialLinks);
  const [coverImage, setCoverImage] = useState(initialCoverImage);
  const [uploadingImage, setUploadingImage] = useState<"cover" | "inline" | null>(null);
  const [imageError, setImageError] = useState("");
  const inlineImageInput = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(false);
  const role = useBlogRole();
  const mayPublish = canPublish(role);
  const [schedule, setSchedule] = useState(() => localDateInput(initialScheduledAt));
  const [scheduleError, setScheduleError] = useState("");
  const canSave = !saving && uploadingImage === null && Boolean(title.trim() && content.trim());
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insert = useCallback((before: string, after = "") => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = content.substring(start, end);
    const replacement = `${before}${selected}${after}`;
    setContent(
      content.substring(0, start) + replacement + content.substring(end),
    );
    setTimeout(() => {
      ta.focus();
      ta.selectionStart = ta.selectionEnd = start + before.length + selected.length + after.length;
    }, 0);
  }, [content]);

  const toolbar = [
    {
      icon: Bold,
      action: () => insert("**", "**"),
      label: "Bold",
    },
    {
      icon: Italic,
      action: () => insert("*", "*"),
      label: "Italic",
    },
    {
      icon: Heading2,
      action: () => insert("## ", ""),
      label: "Heading",
    },
    {
      icon: List,
      action: () => insert("- ", ""),
      label: "List",
    },
    {
      icon: Link,
      action: () => insert("[", "](url)"),
      label: "Link",
    },
    {
      icon: Code,
      action: () => insert("```\n", "\n```"),
      label: "Code",
    },
    {
      icon: Image,
      action: () => inlineImageInput.current?.click(),
      label: "Upload article image",
      disabled: uploadingImage !== null,
    },
    {
      icon: Video,
      action: () => {
        const url = prompt("Video URL (YouTube embed):");
        if (url) setContent((c) => `${c}\n<iframe width="560" height="315" src="${url}" frameborder="0" allowfullscreen></iframe>\n`);
      },
      label: "Video",
    },
    {
      icon: Quote,
      action: () => insert("> ", ""),
      label: "Quote",
    },
    {
      icon: SeparatorHorizontal,
      action: () => insert("\n---\n", ""),
      label: "Separator",
    },
  ];

  async function handleSave(publish: boolean, schedulePost = false) {
    setScheduleError("");
    const scheduleTime = schedulePost ? Date.parse(schedule) : 0;
    if (schedulePost && (!Number.isFinite(scheduleTime) || scheduleTime <= Date.now())) {
      setScheduleError("Choose a future date and time.");
      return;
    }
    const tags = tagsStr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const cleanLinks = normalizeLinks(links);
    await onSave({
      title,
      content,
      excerpt,
      tags,
      links: cleanLinks,
      coverImage,
      published: publish,
      scheduledAt: schedulePost ? new Date(scheduleTime).toISOString() : null,
    });
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>, target: "cover" | "inline") {
    const file = e.currentTarget.files?.[0];
    e.currentTarget.value = "";
    if (!file) return;

    setImageError("");
    setUploadingImage(target);
    try {
      const url = await uploadBlogImage(file, slugify(title || target));
      if (target === "cover") {
        setCoverImage(url);
      } else {
        const position = textareaRef.current?.selectionStart;
        setContent((current) => {
          const index = position ?? current.length;
          return current.slice(0, index) + `\n\n![Describe this image](${url})\n\n` + current.slice(index);
        });
      }
    } catch (error) {
      setImageError(error instanceof Error ? error.message : "Failed to upload image");
    } finally {
      setUploadingImage(null);
    }
  }

  function updateLink(index: number, field: keyof BlogLink, value: string) {
    setLinks((prev) =>
      prev.map((link, i) => (i === index ? { ...link, [field]: value } : link)),
    );
  }

  function addLink() {
    setLinks((prev) => [...prev, { label: "", url: "" }]);
  }

  function removeLink(index: number) {
    setLinks((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-4">
      <Input
        placeholder="Post title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="font-heading text-xl font-bold border-0 px-0 focus-visible:ring-0 placeholder:text-muted-foreground/40"
      />

      <div className="flex items-center gap-3">
        <Button
          variant={preview ? "outline" : "default"}
          size="sm"
          onClick={() => setPreview(false)}
          className="rounded-button"
        >
          <Edit3 className="size-3.5 mr-1.5" />
          Edit
        </Button>
        <Button
          variant={preview ? "default" : "outline"}
          size="sm"
          onClick={() => setPreview(true)}
          className="rounded-button"
        >
          <Eye className="size-3.5 mr-1.5" />
          Preview
        </Button>
      </div>

      <input
        ref={inlineImageInput}
        type="file"
        accept={blogImageTypes}
        onChange={(event) => handleImageUpload(event, "inline")}
        hidden
      />

      {preview ? (
        <div className="min-h-[400px] border border-[#E5EAF4] rounded-card p-6 bg-white">
          <MarkdownRenderer content={content} />
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-1 p-1.5 border border-[#E5EAF4] rounded-t-card bg-[#F7F9FC]">
            {toolbar.map((t) => (
              <button
                key={t.label}
                type="button"
                onClick={t.action}
                disabled={t.disabled}
                aria-label={t.label}
                title={t.label}
                className="p-1.5 rounded hover:bg-white hover:shadow-brand-sm transition-all text-[#374151] hover:text-brand-navy"
              >
                <t.icon className="size-4" />
              </button>
            ))}
          </div>
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your article in markdown..."
            className="w-full min-h-[400px] p-4 font-body text-sm leading-relaxed border-x border-b border-[#E5EAF4] rounded-b-card outline-none resize-y focus:border-brand-blue/30 transition-colors"
          />
        </>
      )}

      {uploadingImage && (
        <p role="status" className="font-body text-xs text-brand-blue flex items-center gap-1.5">
          <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
          Uploading WebP image…
        </p>
      )}
      {imageError && <p role="alert" className="font-body text-xs text-red-500">{imageError}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="font-body text-sm font-medium text-brand-navy-deep block mb-1.5">
            Excerpt
          </label>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Short summary for the blog listing and search results..."
            rows={3}
            className="w-full p-3 font-body text-sm border border-[#E5EAF4] rounded-card outline-none resize-none focus:border-brand-blue/30 transition-colors"
          />

          <label className="font-body text-sm font-medium text-brand-navy-deep block mt-4 mb-1.5">
            Tags (comma separated)
          </label>
          <Input
            value={tagsStr}
            onChange={(e) => setTagsStr(e.target.value)}
            placeholder="e.g. Next.js, React, TypeScript"
          />
        </div>
        <div>
          <label htmlFor="cover-upload" className="font-body text-sm font-medium text-brand-navy-deep block mb-1.5">
            Featured Image
          </label>
          <input
            id="cover-upload"
            type="file"
            accept={blogImageTypes}
            onChange={(event) => handleImageUpload(event, "cover")}
            disabled={uploadingImage !== null}
            className="font-body text-sm text-muted-foreground file:mr-3 file:py-1.5 file:px-3 file:rounded-button file:border-0 file:text-sm file:font-heading file:font-semibold file:bg-brand-blue/10 file:text-brand-blue hover:file:bg-brand-blue/20 transition-colors disabled:opacity-60"
          />
          <p className="font-body text-xs text-muted-foreground mt-1">
            Images are resized and stored as WebP.
          </p>
          {coverImage && (
            <div className="mt-2 relative aspect-video rounded-card overflow-hidden border border-[#E5EAF4] max-w-xs">
              <img
                src={coverImage}
                alt="Cover"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>

      <div className="border border-[#E5EAF4] rounded-card p-4">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <label className="font-body text-sm font-medium text-brand-navy-deep block">
              Blog Links &amp; References
            </label>
            <p className="font-body text-xs text-muted-foreground mt-1">
              Add multiple related blog links, sources or references. They
              appear at the end of the article and in SEO structured data.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addLink}
            className="rounded-button font-heading font-semibold flex-shrink-0"
          >
            <Plus className="size-3.5 mr-1.5" />
            Add Link
          </Button>
        </div>

        {links.length === 0 ? (
          <p className="font-body text-xs text-muted-foreground">
            No links added yet.
          </p>
        ) : (
          <div className="space-y-2">
            {links.map((link, index) => (
              <div key={index} className="flex flex-col sm:flex-row gap-2">
                <Input
                  value={link.label}
                  onChange={(e) => updateLink(index, "label", e.target.value)}
                  placeholder="Label (e.g. Official report)"
                  aria-label={`Link ${index + 1} label`}
                  className="sm:w-1/3 font-body"
                />
                <Input
                  value={link.url}
                  onChange={(e) => updateLink(index, "url", e.target.value)}
                  placeholder="https://example.com/blog-post"
                  aria-label={`Link ${index + 1} URL`}
                  className="flex-1 font-body"
                  type="url"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeLink(index)}
                  className="rounded-button text-red-500 hover:text-red-600 hover:bg-red-50 self-start sm:self-center"
                  aria-label="Remove link"
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {mayPublish && !initialPublished && (
        <div className="rounded-card border bg-surface-off p-4">
          <label htmlFor="post-schedule" className="flex items-center gap-2 text-sm font-semibold text-brand-navy-deep">
            <CalendarClock aria-hidden="true" className="size-4" /> Schedule publication
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            <Input
              id="post-schedule"
              type="datetime-local"
              value={schedule}
              onChange={(event) => setSchedule(event.target.value)}
              className="w-auto max-w-full bg-white"
              aria-describedby="post-schedule-zone"
            />
            <Button type="button" onClick={() => handleSave(true, true)} disabled={!canSave || !schedule}>
              {initialScheduledAt ? "Update Schedule" : "Schedule Post"}
            </Button>
          </div>
          <p id="post-schedule-zone" className="mt-2 text-xs text-muted-foreground">
            Time is entered in your device’s time zone.
          </p>
          {scheduleError && <p role="alert" className="mt-2 text-sm text-red-600">{scheduleError}</p>}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF4] pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF4] px-2.5 py-1 text-xs font-medium text-brand-navy-deep">
          {initialPublished ? <Globe className="size-3" /> : initialScheduledAt ? <CalendarClock className="size-3" /> : <FileEdit className="size-3" />}
          {initialPublished ? "Published" : initialScheduledAt ? "Scheduled" : "Draft"}
        </span>
        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={() => handleSave(false)} disabled={!canSave} variant="outline" className="rounded-button">
            {saving && <Loader2 className="mr-2 size-4 animate-spin" />}
            {initialScheduledAt && !initialPublished ? "Cancel Schedule and Save Draft" : "Save as Draft"}
          </Button>
          {mayPublish && (
            <Button type="button" onClick={() => handleSave(true)} disabled={!canSave} className="rounded-button">
              {saving && <Loader2 className="mr-2 size-4 animate-spin" />}
              {initialPublished ? "Update Published Post" : "Publish Now"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
