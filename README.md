# FAUIEX CART

React + TypeScript + Tailwind frontend for the FAUIEX CART multi-vendor marketplace. It contains **no product, order or report data of its own**: every screen reads and writes through the Laravel REST API described in `FRONTEND.md` / the Postman collection.

Marketplace operated by **FAUIEX CART**, Office No. 303, Devavrata Premises CSL, Plot No-83, Sector-17, Vashi, NaviMumbai, Sanpada, Thane, Thane, Maharashtra, India, 400703 · GSTIN **27AAFCF7355P1ZX** (details live in `src/company.ts` and appear in the footer, `/#/about` and checkout).

## Run locally
```bash
cp .env.example .env.local   # VITE_API_URL=http://127.0.0.1:8000  (origin only, no /api/v1)
npm install
npm run dev                  # http://localhost:7689
```
Allow the frontend origin and the `Authorization` header in Laravel's CORS config. For GitHub Pages set the Actions variable `VITE_API_URL` to the public **https** API origin; without it the built site shows "not connected" instead of fake data.

## Deploy the frontend to Vercel

1. Import this frontend repository (`bandrastreet`) into Vercel. Vercel detects Vite; use `npm run build` and `dist` if it asks for build settings.
2. Set `VITE_API_URL` to the frontend's HTTPS origin, such as `https://fauiex-cart.vercel.app`. The Vercel rewrite below proxies `/api/v1/*` to the deployed Laravel API, avoiding a browser cross-origin request. Set it for Production (and Preview too if previews should use the API), then redeploy.

The backend GitHub repository is source code, not a live API URL. Deploy it to a PHP/Laravel host first (or use an existing API deployment). The Vercel rewrites send `/api/v1/*` to the backend origin, and the final rule serves the SPA from the domain root.

## Surfaces (hash routes)
| Route | What |
| --- | --- |
| `/#/`, `/shop`, `/product/:slug` | Catalogue, filters, variants, reviews, recommendations |
| `/#/checkout`, `/account/*` | Cart merge, addresses, COD checkout, orders, returns, invoices, wishlist, reviews, history, profile |
| `/#/about`, `/forgot-password`, `/reset-password`, `/email-verified` | Company/GST info, recovery, verification result |
| `/#/vendor` | Dashboard, products + variants + images, orders, review replies |
| `/#/admin` | Dashboard, vendors, products, categories, coupons, customers, orders, returns, reviews, reports/CSV |

## Where to adjust if a response field differs
All assumptions about response shapes beyond the envelope in `FRONTEND.md` are isolated in `src/api/normalize.ts` (plus the table columns in `src/portal/*`). Verify against real responses once the API is reachable.
