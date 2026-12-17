# Unicrest Industrial Website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide icons. Fully static, deploys to Vercel automatically on every push to `main`.

Preview: https://unicrest-industrial.vercel.app/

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
| Category and banner images | `config/images.ts` (files in `public/images/`) |
| Categories, products, descriptions, specs, size tables | `data/services.ts` |
| Product photos | `public/images/products/` |
| FAQ | `data/faq.ts` |
| Industries, benefits, How It Works steps | `data/industries.ts` |
| Logo | `public/logo/` (from the client's company profile) |

## How to change the phone number (or email / address)

You only change it in one place, and the whole site updates (header menu, footer, contact page, Call button, Google data).

1. Open the repository on GitHub and go to `config/site.ts`.
2. Click the pencil icon (Edit this file).
3. Change these two lines. Keep the quotes and the comma.
   ```ts
   phone: "+1 (647) 828-8480",        // how the number is shown
   phoneHref: "tel:+16478288480",     // digits only, starting with +1
   ```
   Email and address are a few lines below, in the same format.
4. Click **Commit changes**.
5. Vercel rebuilds the site automatically. The change is live in about 1 to 2 minutes.

If the build fails (for example a missing quote or comma), Vercel keeps the previous version live, so the site never breaks. Fix the line and commit again.

## How to add or change a product

In `data/services.ts`, find the category and add a line inside its `products: [ ... ]` list:

```ts
{ name: "Product name", image: p("file-name"), description: "One short sentence." },
```

- Put the photo in `public/images/products/` as `file-name.webp` (square, about 800 × 800).
- `image` is optional. Without it, the card shows a branded icon.

## Open items

1. New Maintenance Services image (current `07` still shows cleaning items).
2. Home hero images (`01`, `02`) with fewer cleaning items, as requested by the client.
3. Generic product photos for Printing & Promotional and Tork tissue rolls (client approved generic showcase photos).
4. Optional: replace the mailto quote flow with a real form service after approval.
