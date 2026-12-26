# Akash Medicals — Premium Pharmacy Demo

## Project overview

A frontend-only demonstration website for **Akash Medicals**, a neighbourhood pharmacy concept at **Betiahata, Shastri Chowk Road, Gorakhpur** (`+91 79056 40340`). It presents a premium emerald brand experience with a searchable sample stock catalogue, transparent licence/pharmacist placeholders, and a local demo owner dashboard for exploring inventory and counter QR workflows.

There are **four main pages**: Home, Medicine Stock, Pharmacy Details and the Demo Owner Dashboard (which contains five tabs).

## Technology stack

| Layer | Technology |
| --- | --- |
| UI | React 19, TypeScript |
| Routing | React Router 7 |
| Build tooling | Vite 6, `@vitejs/plugin-react` |
| 3D visual | Three.js, `@react-three/fiber` |
| Icons | Lucide React |
| QR generation | `qrcode` (`@types/qrcode`) |
| CSV / Excel import | `read-excel-file` |
| Styling | Global CSS with custom properties, responsive breakpoints and A5 print CSS |

## Features

- **Premium emerald design** with consistent tokens, typography, cards and badges across mobile, tablet and desktop.
- **Interactive 3D pharmacy display** on the homepage with reduced-motion support and a static SVG fallback.
- **Medicine stock catalogue** with search, category/form/availability filters, prescription-only filter and mobile card layout.
- **Transparent pharmacy details** with clearly labelled Form 20 / Form 21 licence and pharmacist placeholder cards, plus phone, WhatsApp and Google Maps links.
- **Functional demo owner dashboard** persisted in `localStorage` (`akash-medicals-demo-v1`):
  - Overview metrics and quick links
  - Add, edit, delete, CSV and Excel (`.xlsx`) stock imports with row-level validation
  - Demo licence and pharmacist placeholder editor
  - Upload / edit history and weekly stock review reminder after 7 days
  - Real QR code generation and printable A5 counter standee
  - Reset Demo Data control

## Pages

| # | Page | Route | Purpose |
| --- | --- | --- | --- |
| 1 | Home | `/` | 3D hero, brand story, services, live catalogue snapshot, contact |
| 2 | Medicine Stock | `/stock` | Searchable, filterable sample medicine catalogue with confirmation notices |
| 3 | Pharmacy Details | `/pharmacy-details` | Unverified licence/pharmacist placeholders + known contact links |
| 4 | Demo Owner Dashboard | `/owner` | Local demo workspace with five tabs: Overview, Stock Management, Pharmacy Details, Upload History, Counter QR |

Owner sub-routes: `/owner/stock`, `/owner/details`, `/owner/history`, `/owner/qr`. A not-found page handles unknown routes.

## Installation

Requires Node.js 18+ (tested on Node 24) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Run TypeScript checks without emitting files |
| `npm run build` | Type-check and build the production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

For a production handover build, run `npm run build` and serve the generated `dist/` folder with any static host.

## Demo owner workflow

1. Run `npm run dev` and open `/`; no login is required — `/owner` is a clearly labelled local demo session.
2. In **Overview**, see live total / in-stock / low-stock / out-of-stock counts and jump to any tool.
3. In **Stock Management**, add, edit or delete a medicine, then refresh `/stock` to see the change. Download the **Sample CSV template** to test imports; invalid rows are reported with row numbers, and nothing is saved until every row is valid.
4. In **Pharmacy Details**, edit licence or pharmacist placeholder values and verify them on the public `/pharmacy-details` page. All saved values stay explicitly labelled as unverified placeholders.
5. In **Upload History**, review recorded manual edits and CSV/Excel imports. A weekly review banner appears when `lastStockUpdate` is at least 7 days old.
6. In **Counter QR**, enter a public URL to generate a QR code and print the A5 standee.
7. Use **Reset Demo Data** in the owner bar to restore the seeded state, clear upload history and empty the QR URL.

## 3D scene

The homepage hero uses `src/components/three/PharmacyScene.tsx`, built with Three.js and React Three Fiber. It renders a stylised pharmacy pedestal with medicine bottles, boxes and a floating medical cross in the brand's emerald and mint palette. Pointer movement gently rotates the display; hovering scales it slightly.

`src/utils/environment.ts` checks `prefers-reduced-motion` (switching to a static `demand` frameloop and disabling animation) and WebGL support. If WebGL is unavailable or the canvas throws, a `SceneErrorBoundary` and `Canvas` fallback render the matching static SVG illustration in `StaticPreview`, so the hero never appears blank.

## QR printing

1. Open `/owner/qr` and enter the intended **public HTTPS website URL** (for example `https://your-domain.example`).
2. A real QR code is generated locally with `qrcode` and shown on an A5 counter standee preview alongside the phone number and address.
3. `http://localhost:...` URLs are rejected with an explanation: a QR code only stores text, so a localhost link points to the scanning phone, not your computer.
4. Click **Print A5 standee** and choose **A5 portrait** with zero margins in the browser print dialog. `@media print` and `@page { size: A5 portrait; margin: 0; }` in `src/styles/global.css` hide the rest of the page and size the standee to `148 × 210 mm`.

## Project architecture

```text
index.html → src/main.tsx
                 └─ OwnerProvider (src/utils/ownerStore.tsx)  ← localStorage: akash-medicals-demo-v1
                       └─ App (src/App.tsx)
                             └─ Layout (Navbar / Footer)
                                   ├─ HomePage            /
                                   ├─ StockPage           /stock
                                   ├─ PharmacyDetailsPage /pharmacy-details
                                   └─ OwnerPage           /owner
                                         ├─ OwnerOverview     /owner
                                         ├─ StockManagement   /owner/stock
                                         ├─ DetailsEditor     /owner/details
                                         ├─ UploadHistory     /owner/history
                                         └─ CounterQr         /owner/qr
```

- `src/components/layout/`: Navbar, mobile menu, footer and shared layout.
- `src/components/owner/`: owner dashboard tools, forms, import preview and printable standee.
- `src/components/three/`: 3D pharmacy scene and SVG fallback.
- `src/components/ui/`: reusable page header, SEO title/meta helper and placeholder banner.
- `src/data/`: typed seed data for store info, 24 sample medicines, home snapshot and navigation.
- `src/pages/`: public and owner route pages.
- `src/styles/global.css`: design tokens, component styles, responsive rules and A5 print styles.
- `src/utils/`: localStorage owner store, CSV/XLSX parsing and validation, QR helpers, formatting and environment checks.

Public pages read from `useOwnerStore()` so owner edits immediately appear on `/`, `/stock` and `/pharmacy-details`.

## Sample data & frontend-only limitations

- **24 illustrative medicines** are seeded in `src/data/medicines.ts`. Names, compositions, manufacturers, prices, stock counts, shelf locations and the `26 December 2026` update note are sample values only.
- **Licence and pharmacist details are unverified placeholders.** No real Form 20 / Form 21 drug licence, registration number, licence holder or pharmacist photograph is claimed or implied.
- This is a **frontend-only demonstration**: no backend, database, real authentication, live inventory, cart, checkout, payment processing or order management.
- All owner changes stay in the browser's `localStorage` under `akash-medicals-demo-v1` and can be cleared with **Reset Demo Data** or by clearing site storage.
- Replace all placeholders with verified documents and real data before any public use; never rely on sample data for medical or purchasing decisions.

## Client presentation checklist

- **Homepage**: 3D hero, emerald brand identity, locality and contact actions, clear demo transparency banner.
- **Responsiveness**: check 375 px, 768 px and 1440 px widths; no horizontal overflow; mobile menu works.
- **Stock page**: search + category/form/status/Rx filters; availability confirmation and prescription reminders.
- **Pharmacy details**: all licence/pharmacist values visibly labelled unverified placeholders; no invented credentials.
- **Owner demo**: add/edit/delete a medicine; CSV/XLSX import with an invalid row; verify history and weekly reminder.
- **Persistence**: refresh the browser and confirm edits remain in `localStorage`; use Reset Demo Data before handing over.
- **Counter QR**: enter a public URL (not localhost), preview standee and use Print → A5 portrait.
- **Limitations**: explain that no backend, authentication, real inventory or online ordering exists.

## Repository hygiene

`.gitignore` excludes `node_modules/`, `dist/`, `.vite/`, `coverage/`, `*.local`, `*.log`, `.env` / `.env.*`, temporary root-level screenshots (`/*.png`, `/*.jpg`, `/*.jpeg`, `/*.webp`, `screenshots/`, `shots/`, `qa_*.png`) and local test artifacts (`test-results/`, `playwright-report/`, `qa_*.csv`, `qa_*.xlsx`). Application assets in `public/` and `src/assets/` remain eligible for Git tracking; all visuals in this demo are generated in code (Three.js, inline SVG and QR canvas), so no image files are required. Temporary review screenshots and test reports are kept outside this repository.

`vercel.json` adds an SPA rewrite to `/index.html` so direct links and page refreshes on routes such as `/stock`, `/pharmacy-details` and `/owner/qr` work on Vercel.
