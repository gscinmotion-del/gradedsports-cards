# gradedsports.cards — Gradedsports Cards LLC

Static website for **Gradedsports Cards LLC** (`https://gradedsports.cards`), including:

- `/` (`index.html`) — Main landing page for Gradedsports Cards LLC
- `/gsc-in-motion` (`gsc-in-motion.html`) — **GSC In Motion** media showcase (featuring **Viral Booster Shot**)
- `/daily-genius-run` (`daily-genius-run.html`) — **Daily Genius Run** page
- `/privacy-policy` (`privacy-policy.html`) — Privacy Policy
- `/terms` (`terms.html`) — Terms of Service
- `/404.html`, `/favicon.ico`, `/favicon.svg`, `/robots.txt`, `/sitemap.xml`, and `/_redirects`

## Deploying to Cloudflare Pages

1. In the **Cloudflare Dashboard**, go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git** (or update your existing Pages project's Git connection).
2. Select **`gscinmotion-del/gradedsports-cards`** and branch **`main`**.
3. Use these build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave blank)*
   - **Build output directory:** `/`
4. Under **Custom domains**, ensure `gradedsports.cards` and `www.gradedsports.cards` are attached.
5. In **SSL/TLS → Edge Certificates**, turn on **Always Use HTTPS** so `http://` redirects cleanly to `https://`.
