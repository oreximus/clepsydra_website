"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, Loader2, Send } from "lucide-react";

export function JoinBlogForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topics, setTopics] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [pitch, setPitch] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const message = [
        `Topics: ${topics}`,
        `Portfolio / Writing samples: ${portfolio || "Not provided"}`,
        "",
        "Pitch / About you:",
        pitch,
      ].join("\n");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: "",
          subject: "Blog Contributor Application",
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send application");
      setSent(true);
    } catch (err: any) {
      setError(err.message || "Failed to send application");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-card border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle className="size-10 text-green-600 mx-auto mb-4" />
        <h3 className="font-heading text-xl font-bold text-brand-navy-deep mb-2">
          Application received!
        </h3>
        <p className="font-body text-sm text-muted-foreground">
          We&apos;ll review your pitch and reply within 2–3 business days. You
          can also create an account now and start drafting in your dashboard.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-card border border-[#E5EAF4] bg-white p-6 md:p-8 shadow-brand-sm space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="join-name" className="font-body text-sm font-medium text-brand-navy-deep block mb-1.5">
            Full name
          </label>
          <Input
            id="join-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            className="h-11"
            required
          />
        </div>
        <div>
          <label htmlFor="join-email" className="font-body text-sm font-medium text-brand-navy-deep block mb-1.5">
            Email
          </label>
          <Input
            id="join-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className="h-11"
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="join-topics" className="font-body text-sm font-medium text-brand-navy-deep block mb-1.5">
          Topics you want to write about
        </label>
        <Input
          id="join-topics"
          value={topics}
          onChange={(e) => setTopics(e.target.value)}
          placeholder="e.g. Next.js, AI automation, UI/UX"
          className="h-11"
          required
        />
      </div>

      <div>
        <label htmlFor="join-portfolio" className="font-body text-sm font-medium text-brand-navy-deep block mb-1.5">
          Portfolio or writing sample link (optional)
        </label>
        <Input
          id="join-portfolio"
          value={portfolio}
          onChange={(e) => setPortfolio(e.target.value)}
          placeholder="https://your-portfolio.com or LinkedIn"
          className="h-11"
        />
      </div>

      <div>
        <label htmlFor="join-pitch" className="font-body text-sm font-medium text-brand-navy-deep block mb-1.5">
          Your pitch / experience
        </label>
        <textarea
          id="join-pitch"
          value={pitch}
          onChange={(e) => setPitch(e.target.value)}
          placeholder="Tell us who you are, what you'd like to write, and why it fits the Clepsydra Blog audience..."
          rows={5}
          required
          className="w-full p-3 font-body text-sm border border-[#E5EAF4] rounded-card outline-none resize-y focus:border-brand-blue/30 transition-colors"
        />
      </div>

      {error && (
        <p role="alert" className="font-body text-sm text-red-600">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="rounded-button bg-brand-gradient text-white font-heading font-semibold min-h-11 shadow-brand-md hover:brightness-110 transition-all"
      >
        {loading ? (
          <Loader2 className="size-4 animate-spin mr-2" />
        ) : (
          <Send className="size-4 mr-2" />
        )}
        Submit Application
      </Button>
    </form>
  );
}
