import { NextResponse } from "next/server";

const NOT_OPEN = "Sign-ups aren't open yet";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function fail(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const endpoint = (process.env.SUBSCRIBE_ENDPOINT ?? "").trim();
  if (!endpoint) return fail(NOT_OPEN, 503);

  let body: { email?: unknown; website?: unknown; source?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request", 400);
  }

  // Honeypot: real people never fill this field.
  if (typeof body.website === "string" && body.website.length > 0) {
    return fail("Invalid request", 400);
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return fail("Please enter a valid email address.", 400);
  }
  const source = typeof body.source === "string" ? body.source.slice(0, 40) : "site";

  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const token = (process.env.SUBSCRIBE_ENDPOINT_TOKEN ?? "").trim();
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ email, source }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    // Success is reported only when the downstream service confirms it.
    if (!res.ok) return fail(NOT_OPEN, 502);
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return fail(NOT_OPEN, 502);
  }
}
