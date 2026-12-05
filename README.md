# BeforeYouBuy – Check. Compare. Buy Smart.

A smart shopping assistant built with Angular 22 (standalone components + signals).
Search a product and see whether it's worth your money before you buy.

## Features
- **Search** products by name, brand or category (search is kept in the URL)
- **Product check** (`/products/:id`): price comparison across stores, lowest price, savings,
  6-month price history chart, specs, warranty, pros/cons, reviews and a 0–100 "Should you buy it?" verdict
- **Compare** up to 3 products side by side, with winners highlighted
- **Best Deals**: sorted by discount, with "6-month low" tags
- **Price Drop Alerts**: set a target price; the alerts page shows when it's reached (login required)
- **Ask Gemini AI**: search any product not in the list (e.g. "iQOO Neo 10R") and get specs, estimated prices,
  pros/cons, review summaries and the buy verdict. Runs through a Netlify Function so the API key stays on the server.
- Login / Register, 404 page, responsive dark + pink UI

## Run
```bash
npm install -g @angular/cli netlify-cli   # once
npm install
copy .env.example .env                    # Windows (mac/linux: cp), then paste your Gemini key in .env
netlify dev                               # open http://localhost:8888 (Angular + Gemini function)
```
`ng serve` still works for everything except the Ask Gemini AI button.

## Deploy (Netlify)
Site configuration → Environment variables → add `GEMINI_API_KEY` → then Deploys → Trigger deploy.

Tests: `ng test` · Function check: `node scripts/check-analyze.mjs` · Build: `ng build`

Bootstrap 5, Font Awesome and Google Fonts load from CDN in `src/index.html`.
Product data is demo data in `src/app/services/product.ts`; users, alerts and AI-checked products are stored in localStorage. The only backend is `netlify/functions/analyze.mjs`.
Deploys to Netlify using `netlify.toml`.
