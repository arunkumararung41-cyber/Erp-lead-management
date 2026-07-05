# ERP Lead Management Module

React + Vite implementation of the Lead Management Module. Built against a **mock API layer**
(`src/api/mockApi.js`) that mirrors real REST endpoints, so swapping in a live backend later is a
drop-in change — no component code needs to change, just the internals of the functions in that file.

## Features implemented
- Lead list table (name, mobile, email, status, assigned employee, created date, view/edit actions)
- Live search across name / mobile / email (debounced)
- Filters: status, assigned employee, date range + Reset Filters
- Pagination: 10 / 25 / 50 rows per page
- Lead details modal (name, mobile, email, address, course interested, lead source, assigned employee,
  created date, current status)
- Edit lead modal with client-side validation (name, mobile, email, status, assigned employee)
- Notes: add / edit / delete, each showing note text, created date, created by
- Loading spinner, empty state, and error state (with retry)
- Responsive layout: table collapses to stacked cards on mobile, filters reflow on tablet

## Folder structure
```
src/
  api/          mock data + mock REST API functions
  components/   reusable, presentational components
  pages/        route-level pages (composition + state)
  hooks/        useDebounce, etc.
  utils/        validators, date formatters
  styles.css
```

## Run locally
```bash
npm install
npm run dev
```
Then open http://localhost:5173

## Build for production
```bash
npm run build
npm run preview   # sanity-check the production build locally
```
This outputs a static `dist/` folder.

## Deploy (pick one — all free, all take under 5 minutes)
- **Vercel**: `npx vercel` from this folder (or drag the `dist/` folder into vercel.com/new)
- **Netlify**: `npx netlify deploy --prod` (or drag `dist/` into app.netlify.com/drop)
- **GitHub Pages**: push this repo, then `npm run build` and publish `dist/` via the `gh-pages` package
  or your repo's Pages settings.

## Wiring up a real backend
Replace the function bodies in `src/api/mockApi.js` with `axios`/`fetch` calls to your actual REST
endpoints (e.g. `GET /api/leads`, `PUT /api/leads/:id`, `POST /api/leads/:id/notes`). The function
signatures already match what the UI expects, so no other file needs to change.

## Testing error/empty states
In the browser console: `window.__SIMULATE_ERROR__ = true` then interact with the app to see the
error state; set it back to `false` (or reload) to restore normal mock behavior. Search for a
nonsense string to see the empty state.
