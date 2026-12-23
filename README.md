# www.gradedsports.cards — Daily Magazine Revamp Bones

This repository holds the mobile-first (Option 1 "Daily Magazine") site bones for **www.gradedsports.cards** ahead of the pre-Jan 1 launch.

## Hard Deployment & Compliance Guardrails
When merging or deploying this project to Cloudflare Pages for `www.gradedsports.cards`:

- **DO NOT** touch `gscinmotion.gradedsports.cards` (Cloudflare Pages project, CNAME, files, or domain-wide redirects).
- **PRESERVE** all existing live compliance & routing paths:
  - `/app-ads.txt`
  - `/dgr`, `/gd`, `/doku`, `/iq`, `/crossword`, `/gc`
  - Live `_redirects` / Cloudflare Redirect Rules (note: `public/_redirects` here contains starter comments only—never overwrite live production redirects)
  - Existing Privacy, Terms, and Support URLs
  - `/.well-known/assetlinks.json` and `/.well-known/apple-app-site-association`
- **NEVER** alter DNS MX records, Email Routing, SPF/DKIM/DMARC, TXT verification records, SSL/TLS settings, or nameservers.
- **NEVER** commit keystores, `keystore.properties`, `.env`, or signing secrets.

## Local Development
```bash
npm install
npm run lint
npm run typecheck
npm run build
```
