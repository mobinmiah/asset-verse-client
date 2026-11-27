# AssetVerse Client

React 19 single-page application built with Vite. The interface provides admin, HR, and employee dashboards for company asset inventory and employee requests.

## Development

Use Node.js 22 or newer. Copy `.env.example` to `.env`, then configure `VITE_API_URL` and the Firebase `VITE_*` values. These values are public and embedded at build time; never put server credentials here. Install from this directory with `npm ci`; run `npm run dev` for local development, `npm run build` for a production bundle, `npm run lint` for ESLint, or `npm run audit` for npm's dependency audit.

## Main dependencies

React, React Router, Firebase, React Query, Axios, React Hook Form, React Helmet Async, Recharts, SweetAlert2, Tailwind CSS, DaisyUI, and Vite. The exact versions are pinned in `package.json` and `package-lock.json`.

Screenshots are not included in the source package; preview the current interface at the [live demo](https://asset-verse-mobin.pages.dev).
