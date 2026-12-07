"use client";

import Link from "next/link";
import { useId, useState } from "react";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string };

export function SubscribeForm({
  source = "site",
  tone = "light",
}: {
  source?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const id = useId();
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: String(data.get("email") ?? ""),
          website: String(data.get("website") ?? ""),
          source,
        }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      // Success is shown only when the server confirms it.
      if (res.ok && json?.ok === true) {
        form.reset();
        setState({ kind: "success" });
      } else {
        setState({ kind: "error", message: json?.message ?? "Sign-ups aren't open yet" });
      }
    } catch {
      setState({ kind: "error", message: "Something went wrong. Please try again later." });
    }
  }

  const sending = state.kind === "sending";

  return (
    <form onSubmit={onSubmit} noValidate={false} className={`max-w-lg ${dark ? "on-dark" : ""}`}>
      <label htmlFor={`${id}-email`} className={`block font-medium ${dark ? "text-white" : "text-ink"}`}>
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          aria-describedby={`${id}-help`}
          className={`min-h-12 flex-1 rounded-lg border-2 px-4 text-ink placeholder:text-ink/60 ${dark ? "border-white bg-white" : "border-indigo bg-white"}`}
          placeholder="you@example.com"
        />
        {/* honeypot */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Leave this empty
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button
          type="submit"
          disabled={sending}
          className="btn btn-solid shrink-0"
        >
          {sending ? "Sending…" : "Get updates"}
        </button>
      </div>
      <p id={`${id}-help`} className={`mt-2 text-sm ${dark ? "text-sage-light" : "text-ink-soft"}`}>
        We&apos;ll use your email only to send updates about Aangan.{" "}
        <Link href="/privacy" className={`underline ${dark ? "text-white hover:text-sage-light" : "text-indigo hover:text-plum"}`}>
          Privacy
        </Link>
      </p>
      <div role="status" aria-live="polite" className="mt-3 min-h-6">
        {state.kind === "success" ? (
          <p className={`font-medium ${dark ? "text-white" : "text-indigo"}`}>Thank you. We&apos;ll write when there is something real to share.</p>
        ) : null}
        {state.kind === "error" ? <p className={`font-medium ${dark ? "rounded bg-white px-2 py-1 text-plum" : "text-plum"}`}>{state.message}</p> : null}
      </div>
    </form>
  );
}
