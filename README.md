# Cara & Lila

A consumer-facing creator storefront for **caraandlila.com**.

The public site is designed around two jobs:

1. Make Cara + Lila recognisable.
2. Give real product recommendations a clean, conversion-focused home.

## Pages

- `index.html`: home (hero, THE DEPOSIT, the cast, latest picks, The £20 Fix list)
- `shop.html`: the picks, grouped by film or by category, newest first
- `watch.html`: every episode, with links to the posts
- `terms.html`, `privacy.html`, `cookies.html`: legal
- `styles.css`, `site.js`: shared look and behaviour (no trackers, no outside requests)
- `assets/site/`: compressed artwork; `assets/montserrat-800.ttf` is Montserrat ExtraBold (SIL Open Font Licence)

## The three files Joe edits

1. **`config.js`**
   - `amazonAssociate: true` only once you're accepted into Amazon Associates UK (it adds Amazon's required line to every footer).
   - `emailFormAction`: the sign-up form address from your email tool. Until it's set, the sign-up shows "Opening soon" and collects nothing.
2. **`episodes.js`**: paste each post's link once it's live. Until then the card says "Premieres Mon 14 Dec" and links to TikTok.
3. **`products.js`**: don't edit it by hand. It's built from `caig-app/cl/products.csv`:

   ```
   node scripts/build-picks.mjs
   ```

   A product only appears when its status is `test` or `winner`, it has an `https://` link, a price and a `date_checked` (YYYY-MM-DD). Everything else is skipped and listed. Optional extra CSV columns: `category`, `series` (e.g. "THE DEPOSIT · Part 3") and `series_date`. Without them the shop falls back to `videos.csv`.

## Publishing

Vercel publishes the site automatically whenever `main` on GitHub changes. Pushing to `main` = going live. Review on a branch first.

## Social

Current public links:

- TikTok: https://www.tiktok.com/@caraandlila
- Instagram: https://www.instagram.com/caraandlila/
- YouTube: https://www.youtube.com/@caraandlila
- X: https://x.com/CaraandLila
- Facebook: https://www.facebook.com/caraanddlila/
- Website: https://caraandlila.com/

## Public voice

The site speaks as the show (FLAT 4B PICTURES presents Cara & Lila), in plain British English. Cara and Lila are always labelled as AI-generated characters, and never claim to have used or reviewed a product. The show, the cast and the rules live in `caig-app/cl/show.md` and `caig-app/CLAUDE.md`.

## Commercial disclosure

Affiliate/shop relationships should be clearly labelled where they apply. Destination pricing, availability and eligibility can change, so the site should not imply guaranteed pricing, stock or commission.
