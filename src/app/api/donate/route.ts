import { connection, NextResponse } from "next/server";
import {
  donationGate,
  getGateway,
  GatewayNotImplementedError,
} from "@/lib/payments";

const CLOSED = { ok: false, message: "Donations are not open yet" } as const;

function closed() {
  return NextResponse.json(CLOSED, {
    status: 503,
    headers: { "Cache-Control": "no-store", "Retry-After": "86400" },
  });
}

export async function GET() {
  await connection();
  return closed();
}

export async function POST(request: Request) {
  await connection();
  if (!donationGate().open) return closed();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request" }, { status: 400 });
  }
  const amountInr = Number((body as { amountInr?: unknown })?.amountInr);
  if (!Number.isInteger(amountInr) || amountInr < 1 || amountInr > 1_000_000) {
    return NextResponse.json({ ok: false, message: "Invalid amount" }, { status: 400 });
  }

  try {
    const order = await getGateway().createOrder({
      amountPaise: amountInr * 100,
      currency: "INR",
      reference: crypto.randomUUID(),
    });
    return NextResponse.json({ ok: true, order });
  } catch (err) {
    if (err instanceof GatewayNotImplementedError) {
      return NextResponse.json(
        { ok: false, message: "Donations are not open yet" },
        { status: 503 },
      );
    }
    return NextResponse.json({ ok: false, message: "Could not start payment" }, { status: 502 });
  }
}
