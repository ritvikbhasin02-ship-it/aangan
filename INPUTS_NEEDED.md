# Inputs needed before launch

Every placeholder in code is tagged `TODO_REAL_DATA`. Find them with `grep -rn TODO_REAL_DATA src`.

## Legal and financial prerequisites (need a CA and an NGO/FCRA lawyer)

None of the following exists yet, and the site must not imply otherwise until each is complete.

1. Trust deed, drafted and executed.
2. Trust registration, and registration of the trust for tax purposes under Section 332 of the Income-tax Act 2025 (confirm the section and process with the CA).
3. Approval enabling donors to claim deductions, under Section 354 of the Income-tax Act 2025 (confirm with the CA). Until granted, do not mention tax benefits.
4. FCRA registration or prior permission, required before any foreign contribution (see `/foreign-donations`).
5. Designated FCRA bank account at the SBI New Delhi main branch (account details only once opened).
6. Trustee names, roles and consent to be published (see `/trustees`).
7. Payment gateway account and credentials (`PAYMENT_KEY_ID`, `PAYMENT_KEY_SECRET`), plus legal sign-off on donation terms, refund policy and receipt process. This build generates no receipts.
8. Written arrangement with the two funding businesses (Zari, Good Dog) describing the profit share, before any figure is published.
9. Lawyer review of the Privacy and Terms drafts.

## Content and configuration placeholders

| Where | Item |
| --- | --- |
| `src/data/funders.ts` | Confirm Zari and Good Dog one-line descriptions and legal names |
| `src/data/pages.ts` (about) | Founders' story, only if founders want it published |
| `src/data/pages.ts` (trustees) | Trustee names, roles, bios, after registration |
| `src/data/pages.ts` (support) | Live-mode donation copy, written with CA / lawyer |
| `src/data/pages.ts` (foreign) | FCRA registration number and designated account details, once granted |
| `src/data/pages.ts` (fundedBy) | Exact funding arrangement, once agreed in writing |
| `src/data/pages.ts` (contact) | Postal address and phone, if to be published |
| `src/data/pages.ts` (privacy, terms) | Lawyer-reviewed final text |
| `src/data/news.ts` | Real publish date of the first post |
| `src/site.config.ts` / env | `NEXT_PUBLIC_CONTACT_EMAIL` |
| env | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FASHION_URL`, `NEXT_PUBLIC_DOG_URL` |
| env | `SUBSCRIBE_ENDPOINT` (and token): email provider or form backend |
| env | `NEXT_PUBLIC_GA_ID` (optional) |
| `public/images/*` (see `public/images/README.md`) | Approved imagery: commissioned art or consented photos only. No stock photos, no identifiable child faces |
| `src/app/layout.tsx` | NGO/Organization JSON-LD, add only in `live` mode with real registered details |
| `src/lib/payments.ts` | Real gateway `createOrder`, after legal clearance |
