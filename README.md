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
- Login / Register, 404 page, responsive dark + pink UI

## Run
```bash
npm install -g @angular/cli   # once, if you don't have the ng command
npm install
ng serve                      # open http://localhost:4200
```

Tests: `ng test` · Build: `ng build`

Bootstrap 5, Font Awesome and Google Fonts load from CDN in `src/index.html`.
Product data is demo data in `src/app/services/product.ts`; users and alerts are stored in localStorage (no backend, no API keys).
Deploys to Netlify using `netlify.toml`.
