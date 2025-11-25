# smart PS Product App

Production-like Vue 3 + Tailwind dashboard that completes the "Frontend Technical Test – Vue.js, Tailwind CSS, Pinia" requirements. It authenticates against the DummyJSON API, manages session state with Pinia/localStorage, and provides product CRUD flows styled with the primary accent `#000080`.

## Live project link
https://smart-product-studio.vercel.app/#/login

### Demo Credentials
DummyJSON recently rotated their sample accounts. Use:
- Username: `emilys`
- Password: `emilyspass`

> If the service rotates credentials again, run `curl https://dummyjson.com/users` to list fresh `username` / `password` pairs.

## Product image
![Preview](./image.png)


## Tech Stack
- Vite + Vue 3 (Composition API)
- Pinia for state, Vue Router (hash history)
- Axios API client with auth interceptor
- Tailwind CSS 3.4

## Quick Start
```bash
npm install
npm run dev
```
Open `http://localhost:5173/#/login`.



## Scripts
- `npm run dev` – Vite dev server
- `npm run build` – Production build to `dist`
- `npm run preview` – Preview built assets
- `npm run deploy` – Build and publish `dist` to GitHub Pages via `gh-pages`

## Deployment (GitHub Pages)
1. Ensure your repo has a remote named `origin` pointing to `git@github.com:<username>/ps-product-app.git` (or HTTPS).
2. Run `npm run deploy`.
3. Enable Pages from the GitHub UI for the `gh-pages` branch (if not already enabled). Hash-based routing (`createWebHashHistory`) ensures routes work under Pages.

> If you prefer manual deployment, run `npm run build` and push the `dist` folder to any static host.

## State & Persistence
- `src/stores/auth.js` handles login/logout, exposes `isAuthenticated`, and writes `ps_app_token` + `ps_app_user` to `localStorage` for session restore on refresh.
- `src/stores/products.js` caches list/detail data, handles search/filter, and performs CRUD mutations after API calls so UI updates instantly.

## Testing & QA
- Follow `MANUAL_TESTS.md` for the required smoke checklist.
- Optional automated smoke testing (Playwright/Cypress) can be added under `tests/` if needed.

## Environment
- Node.js >= 18 recommended.
- DummyJSON is a public API; no extra environment variables are required.
