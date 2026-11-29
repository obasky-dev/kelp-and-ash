# Kelp & Ash

A four-page site for a small sea-salt maker on the Dorset coast — home (the
shop), the method, stockists, and a 404. Designed with the `web-designer` skill:
a written mode decision, a 32-entry library plan, a layout contract at four
widths, and a page-state matrix.

Static HTML and CSS. **No build step, no dependencies, no framework.**

## Deploy to Vercel

1. Open [vercel.com/new](https://vercel.com/new) and import this repository.
2. Framework preset: **Other**. Build command: leave empty. Output directory: leave
   empty (the repository root is the site).
3. **Deploy.**

That is the whole setup — `vercel.json` only adds cache headers, and `404.html` is
picked up automatically for unknown paths.

## Pages

| File | What it is |
|---|---|
| `index.html` | The shop: price, proof, a three-salt comparison table, the order form |
| `story.html` | The method in ~1,300 words (the editorial page) |
| `stockists.html` | Twelve shops by region, plus a wholesale form |
| `404.html` | "This page has drifted" with three real routes |

## Engineering notes

- **Accessibility:** WCAG 2.2 AA target; 12 px type floor, 44 px targets, visible
  focus, `prefers-reduced-motion` and no-JS branches, 320 px reflow checked.
- **Performance:** ~3 kB of JavaScript (`assets/web.js` for reveal and nav,
  `assets/hook.js` for the salt picker), no web fonts, four AVIF photographs
  totalling 12 kB. No third-party requests.
- **The first five seconds:** the hero is scored by the skill's `hook-check.mjs` at
  10/10 on all four pages — 52 words above the fold, a 3–9 word h1, one number, one
  action, one interaction, and proof in the next section. The picker works without
  JavaScript (its chips are links to the comparison table).
- **Styles:** `assets/web.css` is the design system (tokens, components, palettes);
  `assets/site.css` is the page-specific layer and contains no colours or type
  sizes of its own.

## Please note

- The photographs are **AI-generated placeholder art**, not the real product.
- The order and wholesale forms have **no endpoint**: they validate in the browser
  and go nowhere. Point them at a form service before real use.
- Everything here is fictional: the business, the prices, the stockists, the
  reviews.
