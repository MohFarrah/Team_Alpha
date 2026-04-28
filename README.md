# Team Alpha — GlobalWork (frontend)

Vite + React + TypeScript app for the GlobalWork UI. Layout, dashboards, and the withdraw flow follow the component patterns in `react.md` (Tailwind utility classes + Material Icons).

## Scripts

- `npm install` — install dependencies
- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run lint` — ESLint

## Routes (overview)

- **Marketing landing:** `/` (converted from `test.html`)
- **Auth:** `/desktop/auth`, `/desktop/register` (after sign-in / sign-up, demo navigation goes to the employer dashboard)
- Desktop app: `/desktop/dashboard/employer`, `/desktop/dashboard/worker`, `/desktop/withdraw`, `/desktop/payments/escrow`, `/desktop/worker/payments/escrow`, `/desktop/history`, `/desktop/worker/history`, etc.
- Mobile app: `/m/auth`, `/m/register`, `/m/dashboard/employer`, `/m/withdraw`, `/m/payments/escrow`, etc. (`/m/landing` redirects to `/`)

## Configuration

Copy `.env.example` to `.env` and set variables there. Do not commit `.env`.

