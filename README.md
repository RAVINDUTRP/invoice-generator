# Web Studio – Invoice Generator

100% TypeScript (React + Vite + Tailwind CSS) web app. Fill the form, see the live A5 preview (with mobile Form/Preview tabs), and download the A5 PDF. Ready to host on Netlify.

## Run Locally
```bash
npm install
npm run dev
```
Open **http://localhost:5173** (or use the network URL printed by Vite to test from a phone on the same Wi-Fi).

## Build for Production
```bash
npm run build
```
Outputs static files to `dist/`.

## Deploy to Netlify
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- Configured automatically via [netlify.toml](netlify.toml).

## Notes
- Invoice numbers (`#0001`, `#0002`, ...) are stored in browser `localStorage` and increment on every PDF download.
- Business and bank details are configured in `src/config/business.ts`.
- Max 8 item rows per invoice (fits one A5 page).
