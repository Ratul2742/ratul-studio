# RATUL STUDIO — website

Single-page, scroll-driven site (hero → philosophy → services → process → work → CTA → contact → footer).
Plain HTML/CSS/JS, no build step. Signature effect: a custom WebGL "slat" renderer (`slatCanvas` in `index.html`).

```
index.html            page, inline CSS + JS
src/config/site.js    ONE place for name, email, WhatsApp, socials, form endpoint, projects
api/contact.js        serverless contact-form handler (Resend email)
server.js             zero-dependency local server (static + /api/contact)
assets/images/        card/work SVGs, favicon, OG image
404.html robots.txt sitemap.xml vercel.json .env.example
```

## 1. Run locally
Needs Node 18+. `cp .env.example .env` (fill in values), then `npm start` → http://localhost:3000.
An internet connection is needed for GSAP/Lenis (jsDelivr) and fonts (Google Fonts).

## 2. Change brand details
Edit `src/config/site.js` (name, email, WhatsApp, socials, website URL, language, projects).
Social icons whose URL is `""` are hidden; WhatsApp is built from the number. Static SEO tags in the `<head>` of
`index.html` (title, description, canonical, og:*, JSON-LD), `robots.txt` and `sitemap.xml` cannot read the config —
replace `https://www.example.com` in those four places with your real domain.

## 3. Contact form (real submission)
The form POSTs JSON to `CONTACT_FORM_ENDPOINT`. It shows success only when the server answers OK; otherwise an error plus WhatsApp/email alternatives.
Spam protection: hidden honeypot field, minimum fill time, server-side validation, per-IP rate limit. Secrets never reach the browser.

**Option A — built-in `/api/contact` (Vercel + Resend)**
1. Create a free Resend account, create an API key, and (recommended) verify your domain.
2. In Vercel → Project → Settings → Environment Variables add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, optionally `ALLOWED_ORIGIN`.
3. Redeploy. Without a verified domain Resend only sends from its test sender to your own account email.

**Option B — a form service (Formspree, Web3Forms, Getform…)**
Set `CONTACT_FORM_ENDPOINT` in `site.js` to the service's endpoint URL. It must accept a JSON POST and return a 2xx status.
The honeypot/time fields are sent along; check the service's own spam settings.

## 4. Replace images
- Service cards: `assets/images/card-*.svg` (816×550). Portfolio: `work-*.svg` (1200×800). Replace files or edit `image` paths in `site.js`.
- Real projects: in `PROJECTS` set `demo:false` and `url:"https://…"`; the card then links out instead of opening the "demo concept" dialog. Until then they are labelled **DEMO CONCEPT**.
- OG image: `assets/images/og-image.png` (1200×630).
- The slat scenes (hero, prologue, bands) are generated procedurally in JS (`ART` object) — no external assets, nothing to license.

## 5. Fonts
Loaded from Google Fonts (Syncopate 700, Cormorant Garamond 600, Krona One, plus Noto Bengali for বাংলা).
To self-host: download the latin woff2 files into `assets/fonts/`, add `@font-face` rules, and remove the Google Fonts `<link>`s.

## 6. Deploy
Vercel (recommended, supports `/api/contact`): import the folder/repo → no build command, output dir = root → add env vars → add your domain (HTTPS is automatic).
Static hosts (Netlify, GitHub Pages, cPanel): upload the files and use Option B for the form (or port `api/contact.js` to that host's functions).

## 7. Language
English default; বাংলা via the toggle (menu or hero). Choice is remembered. The brand name is never translated. Edit the `I18N` object in `index.html`.

## 8. Reduced motion / no-JS-CDN
With `prefers-reduced-motion` (or if GSAP fails to load) there is no smooth scroll, scrubbing, loops or flights; slat art is shown at its final state and all content stays visible.

## 9. Testing checklist
- [ ] Hero wordmark draws in; hero shrinks on scroll; dolly scrubs (desktop)
- [ ] Quote lights up letter by letter; cards fly in and settle; mobile cards stack
- [ ] MENU opens overlay, Esc closes, every link scrolls to its section
- [ ] EN ↔ বাংলা switches all text; refresh keeps the choice
- [ ] Form: empty → errors; bad email → error; valid → email arrives in your inbox; kill the endpoint → error message (no fake success)
- [ ] WhatsApp opens chat with prefilled text; email opens with the subject
- [ ] Demo concept dialog opens/closes; no horizontal scroll at 390 / 820 / 1440 px
- [ ] Console clean; Lighthouse; OS "reduce motion" on
- [ ] Update domain in canonical/og/sitemap/robots; `https://yourdomain/404` shows the 404 page

## Notes
Original Higgsfield/SAVARRA assets from the reference spec are not used.
