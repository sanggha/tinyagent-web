# AAPR demo storefront

Original demo e-commerce site for **Australian Association of Peptide Research**.
Standalone Next.js 16 app (static export), separate from the main Tiny Agent site in the repo root.

## Run

```bash
cd aapr-demo
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to ./out
```

## What's included

- Home, Shop (category filter, search, sort), product pages (13 placeholder products), cart with persistent storage and a demo checkout
- About, Quality, FAQ, Contact (demo form), Shipping & returns, Terms
- Product data lives in `lib/products.ts` — edit names, prices and specs there
- Product images are generated SVG vials (`components/VialArt.tsx`); swap for real photos when you have them

Checkout and contact forms are demo-only: no payments are taken and no messages are sent.
