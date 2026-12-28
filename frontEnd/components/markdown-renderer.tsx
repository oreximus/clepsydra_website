"use client";

import { useRef, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { articleHeadings } from "@/lib/article-headings";
import { BlogCopyButton } from "@/components/blog-copy-button";

interface Props {
  content: string;
  article?: boolean;
}

function CodeBlock({ children, language }: { children: ReactNode; language?: string }) {
  const code = useRef<HTMLPreElement>(null);
  return (
    <div className="not-prose my-6 min-w-0 overflow-hidden rounded-xl bg-[#0D1B3E] text-slate-200">
      <div className="flex items-center justify-between gap-2 border-b border-white/15 px-4 py-1">
        <span className="font-mono text-xs">{language || "Code"}</span>
        <BlogCopyButton
          label="Copy code"
          getText={() => code.current?.textContent ?? ""}
          className="h-8 gap-1.5 text-xs text-slate-200 hover:bg-white/10 hover:text-white"
        />
      </div>
      <pre
        ref={code}
        tabIndex={0}
        aria-label={language ? `${language} code` : "Code snippet"}
        className="max-w-full overflow-x-auto px-4 py-4 font-mono text-sm leading-7 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
      >
        {children}
      </pre>
    </div>
  );
}

export function MarkdownRenderer({ content, article = false }: Props) {
  return (
    <div className="blog-markdown prose prose-gray max-w-none font-body
      prose-headings:font-heading prose-headings:text-brand-navy-deep prose-headings:font-bold
      prose-h2:text-[1.75rem] prose-h2:mt-10 prose-h2:mb-4 prose-h2:leading-tight
      prose-h3:text-[1.25rem] prose-h3:mt-8 prose-h3:mb-3
      prose-p:text-[#374151] prose-p:leading-relaxed prose-p:mb-5
      prose-a:text-brand-blue prose-a:no-underline hover:prose-a:underline
      prose-strong:text-brand-navy-deep prose-strong:font-semibold
      prose-headings:scroll-mt-28
      prose-code:before:content-none prose-code:after:content-none
      prose-li:text-[#374151] prose-li:leading-relaxed
      prose-blockquote:border-l-4 prose-blockquote:border-brand-sky prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-muted-foreground
      prose-hr:border-[#E5EAF4]
      prose-img:rounded-card prose-img:shadow-brand-sm
    ">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={article ? [articleHeadings] : []}
        components={{
          pre: ({ node, children }) => {
            const code = node?.children.find((child) => child.type === "element" && child.tagName === "code");
            const classes = code?.type === "element" ? code.properties.className : undefined;
            const language = Array.isArray(classes)
              ? classes.find((entry) => typeof entry === "string" && entry.startsWith("language-"))
              : undefined;
            return <CodeBlock language={typeof language === "string" ? language.slice(9) : undefined}>{children}</CodeBlock>;
          },
          img: ({ node: _node, alt, ...props }) => (
            <img {...props} alt={alt ?? ""} loading="lazy" decoding="async" />
          ),
          a: ({ href, children, node: _node, ...props }) => {
            const external = !!href && /^https?:\/\//i.test(href);
            return (
              <a
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
