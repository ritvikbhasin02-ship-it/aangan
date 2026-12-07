/**
 * Payment gateway stub (Razorpay-style interface).
 *
 * This is deliberately NOT a working integration. Donations stay closed until:
 *   - mode === "live"
 *   - PAYMENT_KEY_ID and PAYMENT_KEY_SECRET are set
 *   - NEXT_PUBLIC_DONATIONS_ENABLED === "true"
 * and a CA + NGO/FCRA lawyer have confirmed the trust may lawfully accept funds.
 *
 * No receipts are generated anywhere in this codebase.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { siteConfig } from "@/site.config";

export interface CreateOrderInput {
  /** Amount in paise (integer). */
  amountPaise: number;
  currency: "INR";
  /** Opaque client reference; never a receipt number. */
  reference: string;
}

export interface GatewayOrder {
  orderId: string;
  amountPaise: number;
  currency: "INR";
}

export interface VerifySignatureInput {
  orderId: string;
  paymentId: string;
  signature: string;
}

export interface PaymentGateway {
  createOrder(input: CreateOrderInput): Promise<GatewayOrder>;
  verifySignature(input: VerifySignatureInput): boolean;
}

export class GatewayNotImplementedError extends Error {
  constructor() {
    super("Payment gateway integration is not implemented.");
    this.name = "GatewayNotImplementedError";
  }
}

export interface DonationGate {
  open: boolean;
  /** Internal reason (not shown to users). */
  missing: string[];
}

export function donationGate(): DonationGate {
  const missing: string[] = [];
  if (siteConfig.mode !== "live") missing.push("SITE_MODE=live");
  if (!process.env.PAYMENT_KEY_ID) missing.push("PAYMENT_KEY_ID");
  if (!process.env.PAYMENT_KEY_SECRET) missing.push("PAYMENT_KEY_SECRET");
  if (process.env.NEXT_PUBLIC_DONATIONS_ENABLED !== "true")
    missing.push("NEXT_PUBLIC_DONATIONS_ENABLED=true");
  return { open: missing.length === 0, missing };
}

/**
 * Razorpay-style signature check: HMAC-SHA256(order_id + "|" + payment_id, secret).
 * Returns false if the secret is missing. Real and constant-time; the order/payment
 * ids must still come from a verified gateway callback.
 */
function verifySignature(input: VerifySignatureInput): boolean {
  const secret = process.env.PAYMENT_KEY_SECRET;
  if (!secret) return false;
  const expected = createHmac("sha256", secret)
    .update(`${input.orderId}|${input.paymentId}`)
    .digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(input.signature, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

export function getGateway(): PaymentGateway {
  return {
    async createOrder(): Promise<GatewayOrder> {
      // TODO_REAL_DATA: implement against the chosen gateway's Orders API once
      // credentials exist and legal sign-off is complete. Until then, fail loudly
      // rather than pretend an order was created.
      throw new GatewayNotImplementedError();
    },
    verifySignature,
  };
}
