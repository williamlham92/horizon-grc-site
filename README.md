# Horizon GRC and Privacy Advisors

Production site for [horizon-grc.com](https://www.horizon-grc.com/). Built with Next.js App Router, TypeScript, and Tailwind CSS. The same codebase runs as a live preview (`npm run dev`) and exports a static site for GitHub Pages (`npm run build` → `out/`).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

`npm run build` writes a static export to `out/`. `npm start` serves that folder. There is no Node server in production.

## What changed from the previous site

- Kept the Horizon wordmark, logo mark, and brand palette. The shared `HorizonLogo` uses a circle-only gradient sun as the second “o” in Horizon, with no horizon line.
- Dark mode is the default for first-time visitors. The theme toggle still switches to light mode and remembers that choice.
- A scroll-driven horizon sun and hairline progress line sit behind the page and shift from sunrise amber through cobalt dusk as you move down the site.
- Replaced reused stock icons with a distinct geometric icon for each service, value, and capability.
- Replaced the 2025 IAPP map with the official 2026 map and a verified state-law table at `/us-state-privacy/`.
- Rebuilt `/privacy-checklist/` as a client-side 2026 readiness assessment with maturity scoring, print/download, and a mailto CTA.
- Added an essential-cookies notice, a 2026 privacy policy, a Terms of Use page, a bottom-right privacy news widget, and a qualitative 2026 enforcement heatmap at `/enforcement-heatmap/`.
- Copyright is 2026. Broken `/terms`, missing favicon, sitemap, and robots issues are fixed. Related case-study cards that previously pointed at unpublished pages now point at published studies.

## Forms without a backend

GitHub Pages cannot run Next.js server actions. The contact form and assessment therefore:

1. Validate in the browser.
2. Open `mailto:advisory@horizon-grc.com` with the summary, or copy/download the summary.
3. Optionally POST to a form service if `NEXT_PUBLIC_FORM_ENDPOINT` is set at build time.

Copy `.env.example` to `.env.local` for local experiments. Because the site is a static export, change the endpoint and rebuild before publishing.

## Updating privacy news

Edit `public/data/news.json`. Keep `last_updated` in `YYYY-MM-DD` form and add items with `id`, `date`, `category`, `headline`, `summary`, `source_name`, `source_url`, and `verified`. The widget reads this file in the browser, so a weekly or monthly content update does not require application code changes. After editing, rebuild and republish so GitHub Pages serves the new file.

The widget stores minimize and read state in `localStorage`. It does not load third-party scripts. The widget header and footer link to `/enforcement-heatmap/`.

## Updating the enforcement heatmap

Edit `public/data/enforcement-heatmap.json`. Keep `last_updated` in `YYYY-MM-DD` form. Cells use qualitative tiers only (`Emerging`, `Active`, `High`, `Elevated`) and must not invent case counts or fine totals. After editing, rebuild and republish so GitHub Pages serves the new file.

## GitHub Pages and Hover DNS

The site is a static export served at the root of `https://www.horizon-grc.com/`. `next.config.ts` sets `output: "export"`, `images.unoptimized`, and `trailingSlash`, with no `basePath` or `assetPrefix`.

1. Push this repository to GitHub.
2. In the repository settings, set Pages to deploy from GitHub Actions. The workflow in `.github/workflows/deploy.yml` builds `out/` and publishes it on pushes to `main`.
3. Confirm `public/CNAME` contains `www.horizon-grc.com` and that `public/.nojekyll` is present so GitHub Pages serves `_next/` assets.
4. In Hover DNS for `horizon-grc.com`:
   - `www` CNAME to `<github-username>.github.io`
   - Apex (`@`) A records, if the apex should redirect to `www`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
5. In GitHub Pages settings, set the custom domain to `www.horizon-grc.com` and enable Enforce HTTPS after DNS propagates.

The static export uses trailing slashes so routes resolve as directories (`/about/index.html`).

## Content sources

- Existing site copy, brand tokens, and case studies come from the December 2026 site audit.
- State-law names, bill numbers, enactment years, and effective dates come from the IAPP US State Privacy Legislation Tracker, last updated 30 November 2026. Thresholds are listed only where the audit verified them.
- News items are the verified November–December 2026 seed set.
- Heatmap tiers are Horizon GRC’s qualitative 2026 risk and enforcement activity tiers based on public regulatory actions and dockets, not fabricated case counts. The criteria legend on `/enforcement-heatmap/` defines Elevated, High, Active, and Emerging.

This site is general information, not legal advice. Have counsel review the privacy policy and terms before public launch.
