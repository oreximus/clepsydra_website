"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { BlogTeamRole } from "@/lib/blog-roles";

type Member = { id: number; name: string; email: string; blog_role: BlogTeamRole | "disabled" };

export default function BlogTeamPage() {
  const [team, setTeam] = useState<Member[]>([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadTeam() {
    const response = await fetch("/api/blog/team");
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load the blog team.");
    setTeam(data.team);
  }

  useEffect(() => {
    loadTeam().catch((failure: Error) => setError(failure.message)).finally(() => setLoading(false));
  }, []);

  async function save(method: "POST" | "PATCH", body: Record<string, unknown>) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/blog/team", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save blog access.");
      setMessage(data.message);
      await loadTeam();
      return true;
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not save blog access.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function createAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (await save("POST", Object.fromEntries(new FormData(form)))) form.reset();
  }

  return (
    <div className="max-w-4xl space-y-6 p-4 sm:p-8">
      <div>
        <h1 className="font-heading text-2xl font-bold text-brand-navy-deep">Blog Team</h1>
        <p className="mt-1 text-sm text-muted-foreground">Writers save drafts. Publishers can also schedule and publish their own articles.</p>
      </div>

      <form onSubmit={createAccount} className="grid gap-4 rounded-xl border bg-white p-5 sm:grid-cols-2">
        <label className="space-y-1 text-sm font-medium">Name<Input name="name" maxLength={100} required /></label>
        <label className="space-y-1 text-sm font-medium">Email<Input name="email" type="email" maxLength={254} required /></label>
        <label className="space-y-1 text-sm font-medium">
          Initial password
          <Input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={72} required />
        </label>
        <label className="space-y-1 text-sm font-medium">
          Role
          <select name="role" className="block h-10 w-full rounded-md border bg-background px-3" defaultValue="writer">
            <option value="writer">Writer</option>
            <option value="publisher">Publisher</option>
          </select>
        </label>
        <Button type="submit" disabled={busy} className="justify-self-start">Create Blog Account</Button>
      </form>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {message && <p role="status" className="text-sm text-green-700">{message}</p>}
      {loading ? <p className="text-sm text-muted-foreground">Loading team…</p> : team.length === 0 ? (
        <p className="text-sm text-muted-foreground">No writer or publisher accounts yet.</p>
      ) : (
        <ul className="divide-y rounded-xl border bg-white">
          {team.map((member) => (
            <li key={member.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium text-brand-navy-deep">{member.name}</p>
                <p className="break-all text-sm text-muted-foreground">{member.email}</p>
              </div>
              <select
                aria-label={`Role for ${member.name}`}
                className="h-9 rounded-md border bg-background px-2 text-sm"
                value={member.blog_role}
                disabled={busy}
                onChange={(event) => save("PATCH", { id: member.id, role: event.target.value === "disabled" ? null : event.target.value })}
              >
                <option value="writer">Writer</option>
                <option value="publisher">Publisher</option>
                <option value="disabled">Access disabled</option>
              </select>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
