"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  PenLine,
  Phone,
  Tag,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import type { BlogLink } from "@/lib/blog";

interface PostData {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  tags: string[];
  links: BlogLink[];
  coverImage: string;
  content: string;
}

function readingTime(text: string): string {
  const wpm = 200;
  const words = text.split(/\s+/).length;
  const min = Math.max(1, Math.ceil(words / wpm));
  return `${min} min read`;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function BlogArticleContent({ post }: { post: PostData }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: { staggerChildren: 0.15, delayChildren: 0.1 },
        },
      }}
    >
      <motion.header variants={sectionVariants} className="mb-10">
        <h1 className="font-heading text-[2rem] md:text-[3rem] font-bold text-brand-navy-deep leading-[1.1] mb-6">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground font-body mb-6">
          <span className="flex items-center gap-1.5">
            <User className="size-3.5" />
            {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {readingTime(post.content)}
          </span>
          <span>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        {post.tags.length > 0 && (
          <motion.div variants={sectionVariants} className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 font-body text-xs font-medium text-brand-blue bg-[#EEF6FD] px-3 py-1.5 rounded-full"
              >
                <Tag className="size-3" />
                {tag}
              </span>
            ))}
          </motion.div>
        )}
      </motion.header>

      {post.coverImage && (
        <motion.div
          variants={sectionVariants}
          className="relative aspect-[2/1] rounded-xl overflow-hidden mb-12 shadow-brand-md"
        >
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover"
            priority
          />
        </motion.div>
      )}

      <motion.div variants={sectionVariants} className="max-w-none">
        <MarkdownRenderer content={post.content} />
      </motion.div>

      {post.links && post.links.length > 0 && (
        <motion.section
          variants={sectionVariants}
          className="mt-12 rounded-2xl border border-[#E5EAF4] bg-surface-off p-6"
        >
          <h2 className="font-heading text-lg font-bold text-brand-navy-deep mb-4">
            Links &amp; References
          </h2>
          <ul className="space-y-3">
            {post.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 font-body text-sm font-medium text-brand-blue hover:text-brand-navy transition-colors"
                >
                  <ExternalLink className="size-4 mt-0.5 flex-shrink-0" />
                  <span>
                    {link.label}
                    <span className="block font-normal text-xs text-muted-foreground break-all">
                      {link.url}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.section>
      )}

      <motion.section
        variants={sectionVariants}
        className="mt-12 rounded-xl border border-[#E5EAF4] bg-surface-off p-6 sm:p-8"
      >
        <h2 className="font-heading text-2xl font-bold text-brand-navy-deep">
          Talk to our software team
        </h2>
        <p className="mt-2 text-muted-foreground">
          Tell us what you need built or which workflow you want to improve.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild className="rounded-button bg-brand-gradient font-semibold text-white hover:brightness-110">
            <a href="tel:+919479946909"><Phone aria-hidden="true" className="size-4" /> Call +91 94799 46909</a>
          </Button>
          <Button asChild variant="outline" className="rounded-button font-semibold">
            <Link href="/#contact">Request a consultation</Link>
          </Button>
        </div>
      </motion.section>

      <motion.div
        variants={sectionVariants}
        className="mt-12 rounded-2xl bg-brand-navy-deep p-6 md:p-8 text-white"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="font-heading text-lg font-bold">
              Have expertise worth sharing?
            </p>
            <p className="font-body text-sm text-white/80 mt-1">
              Join the Clepsydra Blog and publish your ideas with an author
              byline.
            </p>
          </div>
          <Link
            href="/join"
            className="inline-flex items-center justify-center gap-2 rounded-button bg-white text-brand-navy-deep font-heading text-sm font-semibold px-5 py-3 hover:bg-brand-sky-light transition-colors flex-shrink-0"
          >
            <PenLine className="size-4" />
            Join Blog
          </Link>
        </div>
      </motion.div>

      <motion.div
        variants={sectionVariants}
        className="mt-12 pt-8 border-t border-[#E5EAF4]"
      >
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-body text-sm font-medium text-brand-blue hover:text-brand-navy group active:scale-95 transition-all duration-75"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          Back to all articles
        </Link>
      </motion.div>
    </motion.div>
  );
}
