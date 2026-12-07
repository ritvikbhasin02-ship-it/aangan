# Aangan

Website for Aangan, a children's welfare trust **in formation** (not yet registered, not collecting donations). Next.js 16 (App Router, Cache Components), Tailwind CSS v4, TypeScript. Fonts are self-hosted via `@fontsource` (Source Serif 4 for display, Inter for body); no Google Fonts requests.

## Run

```bash
npm install
cp .env.example .env.local   # optional; defaults to preview mode
npm run dev                  # http://localhost:3000
npm run lint
npm run build && npm start
```

## Modes (`NEXT_PUBLIC_SITE_MODE`)

| Mode | Indexing | Ribbon | Donations |
| --- | --- | --- | --- |
| `preview` (default) | noindex, robots disallow all, empty sitemap | "Preview" ribbon | closed |
| `prelaunch` | indexable | none | closed ("Get updates" only) |
| `live` | indexable | none | only if the donation gate is fully open |

## Environment variables

See `.env.example`. `NEXT_PUBLIC_*` variables are baked in at build time, so rebuild after changing them.

- `NEXT_PUBLIC_SITE_URL`: canonical base URL.
- `NEXT_PUBLIC_FASHION_URL`, `NEXT_PUBLIC_DOG_URL`: links on the Zari and Good Dog cards.
- `SUBSCRIBE_ENDPOINT` (+ optional `SUBSCRIBE_ENDPOINT_TOKEN`): where `/api/subscribe` forwards sign-ups. The UI shows success only when this endpoint returns 2xx; otherwise "Sign-ups aren't open yet".
- `NEXT_PUBLIC_GA_ID`: analytics loads only if set.
- Donation gate: `/api/donate` returns HTTP 503 "Donations are not open yet" unless mode is `live` AND `PAYMENT_KEY_ID`, `PAYMENT_KEY_SECRET` and `NEXT_PUBLIC_DONATIONS_ENABLED=true` are all present. Even then, `src/lib/payments.ts` is a stub: `createOrder` throws until a real gateway integration is written and legally cleared. `verifySignature` is a real HMAC check. No receipts are generated.

## Where things live

- `src/site.config.ts`: brand, palette, flags, mode.
- `src/data/*.ts`: all page copy, programs, funders, news.
- `src/lib/payments.ts`: gateway interface and gate.
- `src/app/api/{donate,subscribe}`: API routes.
- `src/components/SmartImage.tsx` + `public/images/`: real photos drop in by filename (see `public/images/README.md`); gradient fallbacks until then.
- `INPUTS_NEEDED.md`: every placeholder (`TODO_REAL_DATA`) and legal prerequisite.

## Deploy on Vercel

1. Push this folder to a Git repository and import it in Vercel (framework: Next.js; defaults are fine).
2. Under Project Settings > Environment Variables, set `NEXT_PUBLIC_SITE_MODE` (keep `preview` until launch), `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FASHION_URL`, `NEXT_PUBLIC_DOG_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, and `SUBSCRIBE_ENDPOINT` if you have one.
3. Deploy. To change mode or any `NEXT_PUBLIC_*` value, edit it and redeploy.
4. Add the custom domain, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
5. Switch to `prelaunch` to allow indexing. Do not set `live` or any payment variables until every legal item in `INPUTS_NEEDED.md` is done.

## Content rules

Say "trust in formation". Do not add registration, tax-exemption or receipt claims, figures or impact numbers, named trustees or people, or anything that imitates another organisation, until the facts exist and are verified. Palette is fixed: cool off-white `#F6F7F6` and white backgrounds, ink `#1B1E27`, indigo `#273469` (primary), sage `#7F9D8A`, plum `#7A3B5E` (restrained accent), cool greige `#E6E7E5` surfaces. No yellow, orange, ivory or gold anywhere. Tailwind's default colour scale is stripped in `globals.css`.
