# Akash Medicals — Premium Pharmacy Demo

A frontend-only demonstration website for **Akash Medicals**, a neighbourhood pharmacy concept in Betiahata, Gorakhpur. Built with React 19, TypeScript, Vite, React Router, Three.js / React Three Fiber and Lucide React.

## Setup

Requires Node.js 18+ (tested on Node 24).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Run TypeScript checks without emitting files |
| `npm run build` | Type-check and build the production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

## Features

- **Premium emerald design** with responsive layouts for mobile, tablet and desktop.
- **Interactive 3D pharmacy display** on the homepage using React Three Fiber, with reduced-motion support and an SVG fallback when WebGL is unavailable.
- **Medicine stock catalogue** with search, category/form/availability filters, prescription-only filter and mobile card layout.
- **Transparent pharmacy details** with clearly labelled Form 20 / Form 21 licence and pharmacist placeholder cards, plus phone, WhatsApp and Google Maps links.
- **Functional demo owner dashboard** at `/owner`, persisted in `localStorage` (`akash-medicals-demo-v1`):
  - Overview metrics and quick links
  - Add, edit, delete, CSV and Excel (`.xlsx`) stock imports with row-level validation
  - Demo licence and pharmacist placeholder editor
  - Upload / edit history and weekly stock review reminder after 7 days
  - Real QR code generation and printable A5 counter standee
  - Reset Demo Data control

## Routes

| Route | Page |
| --- | --- |
| `/` | Home with 3D hero accent, services, live catalogue snapshot and contact |
| `/stock` | Searchable, filterable sample medicine catalogue |
| `/pharmacy-details` | Licence and pharmacist placeholders (unverified) + contact links |
| `/owner` | Demo owner dashboard overview |
| `/owner/stock` | Stock CRUD and CSV/XLSX import |
| `/owner/details` | Demo licence and pharmacist placeholder editor |
| `/owner/history` | Local upload and edit history |
| `/owner/qr` | Counter QR generator and A5 printable standee |
| `*` | Not found page |

## Demo instructions

1. Start with `npm run dev` and open `/`.
2. Browse `/stock` and try search, category, form and availability filters.
3. Open `/owner` — no login is required; this is a local demo session.
4. In **Stock Management**, add or edit a medicine, then refresh `/stock` to see the change. Use **Sample CSV template** to test imports; invalid rows are reported with row numbers and nothing is saved until all rows are valid.
5. In **Pharmacy Details**, edit a placeholder and check `/pharmacy-details` — every field remains marked as an unverified placeholder.
6. In **Upload History**, review recorded demo edits. Set `lastStockUpdate` in `localStorage` to a date at least 7 days old to see the weekly reminder.
7. In **Counter QR**, enter a public `https://` address to generate a QR code and print the A5 standee. Do **not** use `localhost` for customer-facing QR codes.
8. Use **Reset Demo Data** in the owner bar to restore the seeded sample state.

## Project structure

```text
src/
  components/
    layout/     Navbar, mobile menu, footer, shared layout
    owner/      Overview, stock tools, details editor, history, counter QR, reset control
    three/      React Three Fiber 3D pharmacy display and SVG fallback
    ui/         Page header, SEO metadata helper, placeholder banner
  data/         Typed sample data (store, medicines, home, navigation, types)
  pages/        Route pages (public + owner)
  styles/       Global design tokens, component styles and A5 print styles
  utils/        Owner localStorage store, CSV/XLSX import, QR generation, formatting
```

## Client presentation checklist

- **Homepage**: 3D hero, emerald brand identity, locality and contact actions, clear demo transparency banner.
- **Responsiveness**: check 375 px, 768 px and 1440 px widths; no horizontal overflow; mobile menu works.
- **Stock page**: search + category/form/status/Rx filters; availability confirmation and prescription reminders.
- **Pharmacy details**: all licence/pharmacist values visibly labelled unverified placeholders; no invented credentials.
- **Owner demo**: add/edit/delete a medicine; CSV/XLSX import with an invalid row; verify history and weekly reminder.
- **Persistence**: refresh the browser and confirm edits remain in `localStorage`; use Reset Demo Data before handing over.
- **Counter QR**: enter a public URL (not localhost), preview standee and use Print → A5 portrait.
- **Limitations**: explain that no backend, authentication, real inventory or online ordering exists.

## Important notice

This is a **frontend-only demonstration**. There is no backend, authentication, live inventory, payment processing or order management. Drug licence and pharmacist details are **unverified placeholders**, and all medicine prices, stock counts, manufacturers and shelf locations are illustrative sample data. Replace placeholders with verified documents before any public use, and never rely on the sample data for medical or purchasing decisions.
