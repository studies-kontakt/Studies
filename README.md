# Studies-Service.de – Static Export (Cloudflare Pages)

This folder contains the complete, self-contained static build of `studies-service.de` ready to replace the previous static site in `studies-kontakt/Studies` and be served directly by Cloudflare Pages (no backend API server required).

## Key Runtime Integrations

- **Address autocomplete & route distance:** Client-side calls to `https://api.heigit.org/pelias/v1/*` and `https://api.heigit.org/openrouteservice/v2/directions/driving-car/geojson` using the public key constant in `artifacts/studies-website/src/lib/heigit.ts`.
- **Inquiry delivery:** `POST https://studiesmoebel.studies-kontakt.workers.dev` (unchanged payload format).
- **Discounts & Admin login:** Firebase Realtime Database + Firebase Authentication via `firebase-config.js` and `database.rules.json`.
- **Hidden Admin access:** Tapping `©` in the footer 5 times quickly opens `/Unterseiten/admin-login.html`. Both admin pages are `noindex, nofollow` and disallowed in `robots.txt`.
- **Routing & SEO redirects:** `_redirects` handles 301 redirects from all legacy DE/EN/FR `.html` URLs (preselecting `?lang=en` / `?lang=fr` where applicable) and provides the SPA fallback (`/* /index.html 200`).

## File Inventory

### Root files
- `index.html` – Main SPA entry point
- `_redirects` – Cloudflare Pages 301 legacy redirects and SPA fallback
- `robots.txt` – Crawler rules (admin pages disallowed)
- `sitemap.xml` – Updated XML sitemap for `https://studies-service.de`
- `googledcccd9600117b2a2.html` – Google Search Console verification file
- `google6261f473555b2b42.html` – Google Search Console verification file
- `database.rules.json` – Firebase Realtime Database security rules
- `firebase-config.js` – Firebase project configuration for discounts & admin login
- `favicon.ico`, `favicon-48.png`, `favicon-192.png`, `apple-touch-icon.png` – Favicons (aus Img/Logo2-green.png)
- `rabatt-anzeige.js` – Legacy script kept alongside admin tooling
- `sprache.js` – Legacy script kept alongside admin tooling
- `README.md` – This file

### Built SPA bundles (`assets/`)
- `assets/index-studies-20261219.js` – Application JavaScript bundle
- `assets/index-DCZg-iku.css` – Application stylesheet bundle

### Admin pages (`Unterseiten/`)
- `Unterseiten/admin-login.html` – Firebase-protected admin login (`noindex, nofollow`)
- `Unterseiten/admin-rabatt.html` – Discount banner management (`noindex, nofollow`)

### Supporting Firebase / Admin assets
- `firebase/database.rules.json` – Mirror of Firebase Realtime Database rules
- `styles/Kopzeile.css` – Admin page header stylesheet
- `styles/footer.css` – Admin page footer stylesheet
- `fonts/roboto-condensed.css` – Admin page font CSS
- `fonts/Roboto_Condensed-Regular.woff2` – Font file
- `fonts/Roboto_Condensed-Medium.woff2` – Font file
- `fonts/Roboto_Condensed-Bold.woff2` – Font file
- `fonts/Roboto_Condensed-ExtraLight.woff2` – Font file

### Images (`images/` & `Img/`)
- `images/moving-home.jpg` – Hero moving-boxes room image
- `Img/Logo.png` – Round Studies emblem used in the hero
- `Img/Logo2-green.png` – Dark green Studies wordmark used in the header
- `Img/Logo2-light.png` – Light cream Studies wordmark used in the footer
- `Img/Logo2.png` – Original wordmark asset
- `Img/Umzug.png` – Moving service illustration
- `Img/aufbau.png` – Furniture assembly illustration
- `Img/Transport.png` – Transport service illustration
- `Img/entruempelung.svg` – Disposal & clearance illustration (transparent background)
- `Img/fotos/gewerbeumzug.webp` – Gallery photo (business customers)
- `Img/fotos/ladung-lkw.webp` – Gallery photo (neatly loaded)
- `Img/fotos/ladungssicherung.webp` – Gallery photo (load securing)
- `Img/fotos/team-geschaeftsfuehrer.webp` – Managing director portrait
- `Img/fotos/illustration-team.webp` – Team illustration
- `Img/fotos/transporter-teppich.webp` – Legacy asset preserved in `/Img`
- `Img/fotos/flug-teppich.webp` – Legacy asset preserved in `/Img`
- `Img/fotos/flug-van.webp` – Legacy asset preserved in `/Img`
