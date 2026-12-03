# Unicrest Industrial Website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide icons. Fully static, deploys to Vercel with no settings changes.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

## Where to edit content

| What | File |
|---|---|
| Phone, email, address, map, social links | `config/site.ts` (empty values stay hidden) |
| All images (currently Unsplash stock) | `config/images.ts` |
| Product categories, headings, product lists | `data/services.ts` |
| FAQ | `data/faq.ts` |
| Industries, benefits, How It Works steps | `data/industries.ts` |
| Logo (placeholder SVG) | `components/ui/Logo.tsx`, `app/icon.svg` |

## Before launch (client sign-off needed)

1. Replace the placeholder logo with the official logo SVG.
2. Swap stock images for licensed or client photography (hero product composition especially).
3. Confirm the product lists in `data/services.ts` (currently proposed examples).
4. Add the business address and social URLs once verified.
5. Optional: replace the mailto quote flow with a real form service (Route Handler + Resend or similar) after approval.
