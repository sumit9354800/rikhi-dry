# Rikhi Dry Fruits: Website (Next.js 15 + Tailwind CSS 4 + Motion)

## Run it
```bash
npm install
npm run dev      # open http://localhost:3000
npm run build    # creates the /out folder: a ready-to-upload static site
```
Node.js 18.18 or newer is required.

## Deploy
- **Vercel (easiest):** push this folder to GitHub, then go to vercel.com → New Project → import it. No settings to change.
- **Netlify / cPanel / any host:** run `npm run build` and upload the contents of the `out/` folder.

## Where to change things ✏️
| What | File |
|---|---|
| Phone / WhatsApp number, address, timings, Instagram/Facebook, Google Analytics ID, website domain | `config/site.ts` |
| Products, prices, reviews, gallery | `data/products.json` |
| All wording (English / हिन्दी / ਪੰਜਾਬੀ) | `lib/i18n.ts` |
| Colours & fonts | `app/globals.css` (the `@theme` block) |
| SEO title, description, Google business schema | `app/layout.tsx` |
| Owner photo | `components/Story.tsx` (follow the ✏️ comment) |
| Logo | replace `public/images/brand/logo.jpg` |

**Prices:** in `data/products.json`, set a number, e.g. `"250g": 299`. If a price is `null`, the site shows "Price on request". When every item in a customer's order has a price, the order list shows an estimated total.

**Adding a product photo:** save two square WebP files, `name-480.webp` and `name-800.webp`, in `public/images/products/`. Then set `"image": "/images/products/name"`.

**Reviews:** the three reviews are samples and show a "Sample review" tag. Replace them with real reviews and set `"sample": false`.

## Sections
Intro animation → Hero → Marquee → Collection (bento grid) → Shop with WhatsApp order list → Gifting (occasions and a tray carousel) → Why us → Bulk/corporate enquiry → Our story → Reviews → Gallery → Visit us (map of your Google listing) → Footer.
On mobile there is a bottom bar with Call / WhatsApp / My order buttons.
