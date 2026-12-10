# Ultra OV NL website

Public website for Ultra OV NL: the Dutch homepage plus the privacy policy, terms of use, support, account-deletion and sources pages that Google Play and the App Store link to. Live at https://www.ultraov.nl (https://ultraov.nl redirects there).

Built with Next.js 16 (App Router, React 19, TypeScript). Every page is prerendered to static HTML at build time and served by `next start`. No cookies, analytics or third-party requests. The only client-side JavaScript is the mobile menu.

## Structure

| Path | What |
|---|---|
| `src/app/(nl)/` | Dutch root layout (`<html lang="nl">`) and the pages `/`, `/privacy`, `/voorwaarden`, `/support`, `/account-verwijderen`, `/bronnen`. |
| `src/app/(en)/en/` | English root layout (`<html lang="en">`) and the pages `/en/privacy`, `/en/terms`, `/en/support`, `/en/delete-account`, `/en/sources`. |
| `src/app/global-not-found.tsx` | The Dutch 404 page for every unknown URL. |
| `src/components/` | Shared document shell (`root-shell`, `site-header`, `site-footer`), the mobile menu (`site-nav`, the only client component), `open-graph` and `card-icon`. |
| `src/lib/` | `site-content.ts` has the header and footer texts in both languages, `metadata.ts` the shared title format and icons. |
| `public/` | Served as is: `assets/css/site.css`, `assets/img/`, the favicons, `robots.txt` and `sitemap.xml`. |
| `next.config.ts` | Security headers, cache rules, the 301 trailing-slash redirect and the `index.html` aliases. |
| `scripts/start.mjs` | Production launcher: port from `SERVER_PORT`, then `PORT`, then 8080, on all interfaces. |

## Editing

- Page content: edit the `page.tsx` of the page. Header and footer: `src/lib/site-content.ts` and `src/components/`.
- Update the "Laatst bijgewerkt / Last updated" date when the privacy policy or terms change, in both languages.
- New page: add the route to `pageRoutes` in `next.config.ts` (short cache and the `/index.html` alias) and to `public/sitemap.xml`, with the `https://www.ultraov.nl` host.
- Write text that sits next to an inline element as one string, `{"Mail naar "}<a>…</a>`, not as `Mail naar{" "}<a>…</a>`. React renders adjacent text children as separate DOM text nodes (`<!-- -->` in the HTML), and the browser then shapes them separately, which moves glyphs by a fraction of a pixel. After `npm run build`, `.next/server/app/*.html` must not contain `<!-- -->`.
- Keep the stylesheet in `public/assets/css/site.css` and link it, do not `import` it. Next.js' CSS pipeline rewrites it (it drops the standard `backdrop-filter` and rounds colours), which changes how the pages render. Biome ignores `public/` for the same reason.

## Run locally

```bash
npm install
npm run dev                 # http://localhost:3000 with hot reload
npm run build && npm start  # production build on http://localhost:8080
SERVER_PORT=3000 npm start  # another port (PORT works too)
npm run lint                # Biome
```

Requires Node 20.9 or newer. `SERVER_PORT` (set by the hosting panel) takes precedence over `PORT`. `npm start` prints `Ultra OV NL website Ready in N ms on port P`, the line the hosting panel waits for.

## Deploying

Production runs on Vercel (project `ultraov-site`, Next.js preset, default settings). The project is connected to this repository through the Vercel GitHub App on the `JIK-Ultra-OV` organisation: every push to `main` deploys to production, and other branches and pull requests get preview deployments. `npx vercel@latest deploy --prod` still deploys a local checkout by hand.

DNS is at Cloudflare:

- `www.ultraov.nl` is a `CNAME` to the Vercel target with the proxy off, so Vercel can issue and renew the certificate itself. This is the canonical host.
- `ultraov.nl` stays proxied and only redirects. The Cloudflare redirect rule "Redirect apex to www" answers every request for `ultraov.nl` with a 301 to `https://www.ultraov.nl`, keeping the path and query string, without contacting an origin.
- The mail records on `ultraov.nl` (MX, SPF, DKIM, DMARC, SRV, `autoconfig`, `autodiscover`) belong to the mail server. Do not change them when moving the site.

Self-hosting works too: `npm ci && npm run build`, then `npm start`. The build needs the dev dependencies (TypeScript), so do not omit them. As a safety net for hosts that only run `npm install && npm start` after pulling (the old site needed no build), `npm start` runs `next build` first when there is no production build yet. Prefer building in the deploy step: a build on a small host can run out of memory. The previous static version (`server.js`, `tools/build.py`) is in the git history at `39946fe`.

## Security headers

`next.config.ts` sends the same headers as the old static server on every response: a Content-Security-Policy, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and `X-Frame-Options`.

One directive is looser than before: `script-src 'self' 'unsafe-inline'` instead of `'self'`. The App Router streams its page data to the browser in inline `<script>` tags, and with a strict `script-src` the page never hydrates (the mobile menu stops working). All other directives are unchanged, so the site still cannot load or send anything from another origin. A nonce-based policy would be stricter, but needs a `proxy.ts` and dynamic rendering, which gives up the static caching.

## Behaviour that differs from the static version

- The mobile menu is a React component (`site-nav.tsx`) instead of `/assets/js/site.js`, with the same behaviour.
- Redirect responses (`/privacy/` to `/privacy`, a 301 like before) do not carry the security headers under `next start`, because Next.js never applies `headers()` to redirects. The redirect has no content, and the page it points to has all headers. Vercel does add them to redirects, plus `Content-Type: text/plain` and `Cache-Control: public, max-age=300`.
- 404 pages send Next.js' `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate` (the old server sent `no-store`) and a `<meta name="robots" content="noindex">`.
- `/index`, `/404` and `/404.html`, which the old file server answered by accident, are now 404s. `/index.html` and `/<page>/index.html` still work.
- `global-not-found.tsx` needs the experimental `globalNotFound` flag, which is why `next` is pinned to an exact version. Check that an unknown URL still gives the Dutch 404 page when upgrading.
- On Vercel the platform adds `Strict-Transport-Security: max-age=63072000` and `Access-Control-Allow-Origin: *`, and answers plain HTTP with a 308 redirect to HTTPS. 404 responses carry `Cache-Control: public, max-age=0, must-revalidate`, a `POST` to a page returns the page (200) instead of a 405 with `Allow`, and `PUT` and `DELETE` give a 405 without `Allow`.
- `robots.txt`, `sitemap.xml` and the `og:image` URL use `https://www.ultraov.nl`, the canonical host.

## URLs for the store listings

| Store field | URL |
|---|---|
| Privacy policy | https://www.ultraov.nl/privacy |
| Account deletion (Google Play) | https://www.ultraov.nl/account-verwijderen |
| Support / contact | https://www.ultraov.nl/support |
| Website | https://www.ultraov.nl |

English versions live under `/en/` (`/en/privacy`, `/en/terms`, `/en/support`, `/en/delete-account`, `/en/sources`). Links to the apex (`https://ultraov.nl/...`) keep working: they redirect to the same path on `www`.

## Brand

Colours, logo and tone follow the Ultra OV NL brand guide (November 2026): gold `#EEA614`, navy `#0B1530`, peach `#FAD8BA`, system font stack, light and dark themes via `prefers-color-scheme`. Example data on the homepage is labelled "Voorbeeldgegevens - niet live".

The legal texts are templates written to match the app's actual data handling. They are not legal advice.
