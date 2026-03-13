# CRO Experimentation Portfolio (Next.js)

A fake e-commerce storefront built to showcase CRO and A/B testing experimentation patterns.

## Demo Capture

![Chrome Console Demo](./public/chrome-capture-2026-03-13.gif)

## Tech Stack

- Next.js (Pages Router)
- TypeScript
- Tailwind CSS
- Vercel-ready deployment

## Project Structure

- `pages/` - App routes (`/`, `/product/[id]`, `/cart`, `/checkout`)
- `components/` - Reusable UI pieces (`ProductCard`, `AddToCartButton`, `Price`, `CartSummary`, `ReviewStars`, `ScarcityBadge`, `ShippingBanner`)
- `experiments/` - Standalone JavaScript CRO test scripts (DOM manipulation)
- `styles/` - Tailwind/global styles
- `data/products.json` - Example product catalog
- `context/CartContext.tsx` - Cart state management
- `lib/analytics.ts` - Fake analytics tracking utility

## Included CRO Experiments

All scripts are in `experiments/` and use `querySelector` / `querySelectorAll` to modify page elements.

1. `cta-test.js`
- Changes CTA copy from **Add to cart** to **Buy now**
- Hypothesis: higher purchase intent language increases CTA clicks

2. `scarcity-test.js`
- Adds/ensures scarcity messaging: **Only 5 items left**
- Hypothesis: urgency improves add-to-cart rate

3. `free-shipping-banner.js`
- Adds or updates a free shipping message banner
- Hypothesis: reduced shipping friction improves conversion

4. `social-proof-badge.js`
- Adds a social proof badge near product titles
- Hypothesis: trust cues increase engagement and purchase behavior

5. `price-highlight-experiment.js`
- Visually emphasizes price elements
- Hypothesis: improved price visibility drives faster decisions

## Fake Analytics

A fake `trackEvent` function is available in `lib/analytics.ts` and logs events to:

- Browser console (`[FakeAnalytics]`)
- `localStorage` key: `cro_analytics_events`

Tracked actions include add/remove cart events, quantity updates, cart clear, and checkout completion.

## Run Locally

```bash
npm install
npm run dev
```

Open: `http://localhost:3000`

If port `3000` is busy:

```bash
npm run dev -- -p 3001
```

Open: `http://localhost:3001`

## Build and Production Run

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repo in Vercel.
3. Vercel auto-detects Next.js and uses defaults.
4. Deploy.

Or use CLI:

```bash
npm i -g vercel
vercel
```

## How to Use This Project

1. Start the app (`npm run dev`) and open the store.
2. Browse products on Home, open a Product page, add items to cart, and complete fake checkout.
3. Open DevTools Console to inspect fake analytics events (`[FakeAnalytics]`).

## How to Run Experiments

### Option A (Recommended): In-app panel

Use the **CRO Experiment Panel** at the bottom-right:

- `Show` / `Hide` to toggle panel visibility
- Run a single test (`CTA`, `Scarcity`, `Free Shipping`, `Social Proof`, `Price Highlight`)
- `Apply All` to run every experiment
- `Reset Page` to return to the original UI state

### Option B: DevTools Console (manual script load)

Run one experiment:

```js
var s = document.createElement('script');
s.src = '/experiments/cta-test.js';
document.body.appendChild(s);
```

Run all experiments:

```js
var s = document.createElement('script');
s.src = '/experiments/all-experiments.js';
document.body.appendChild(s);
```

Available script paths:
- `/experiments/scarcity-test.js`
- `/experiments/free-shipping-banner.js`
- `/experiments/social-proof-badge.js`
- `/experiments/price-highlight-experiment.js`
- `/experiments/all-experiments.js`

These scripts simulate client-side A/B test variants by directly manipulating DOM elements.
