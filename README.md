# AZ TRUST SERT — Website

Multilingual marketing website for **AZ TRUST SERT**, a testing and certification body
in Azerbaijan (electrical, industrial and telecommunications equipment — EMC, RF and
safety standards).

**Stack:** Next.js 16 (App Router, Turbopack) · TypeScript (strict) · Tailwind CSS 4 ·
Framer Motion · next-intl (az / en / ru) · fully static (SSG), no database.

---

## Local development

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /az)
```

Other scripts:

```bash
npm run build      # production build (all pages prerendered)
npm run start      # serve the production build
npx eslint .       # lint
```

Requires Node.js ≥ 20.9.

---

## 🔧 Placeholders you MUST replace before launch

Search the codebase for `TODO` and `PLACEHOLDER` — every item below is marked in code.

| # | What | Where |
|---|------|-------|
| 1 | **Formspree form ID** — replace `FORM_ID_PLACEHOLDER` with your real form ID from formspree.io | `components/contact/ContactForm.tsx` |
| 2 | **Production domain** — replace `https://aztrustsert.com` if the final domain differs (affects canonical URLs, hreflang, sitemap, JSON-LD) | `lib/site.ts` |
| 3 | **Phone numbers** — currently `+994 12 490 14 09` and `+994 50 399 42 42`; confirm with the client | `lib/site.ts` |
| 4 | **Address** — `[ADDRESS_PLACEHOLDER — Baku, Azerbaijan]` in all three languages | `messages/az.json`, `messages/en.json`, `messages/ru.json` (key `contact.info.address`) |
| 5 | **Founding year** — `[FOUNDING_YEAR_PLACEHOLDER]` on the About page | `messages/*.json` (key `about.intro2`) |
| 6 | **Stat numbers** — years of experience and completed certifications | `components/home/StatsBand.tsx` (`YEARS_OF_EXPERIENCE`, `COMPLETED_CERTIFICATIONS`) |
| 7 | **Accreditation certificate images** — placeholder SVG graphics shown in cards + lightbox; add real scans to `public/certificates/` and swap them in | `components/about/Certificates.tsx` |
| 8 | **Scope of accreditation documents** — placeholder cards; add real PDFs to `public/documents/` and link them | `app/[locale]/about/page.tsx` |
| 9 | **Articles** — all six articles are clearly marked placeholder content; replace with real company news (title/excerpt/body in all three locales) | `lib/articles.ts` |
| 10 | **Google Map** — currently centered on Baku generally; replace the iframe `src` with the exact office pin once the address is confirmed | `app/[locale]/contact/page.tsx` |
| 11 | **Working hours** — currently Mon–Fri 09:00–18:00 | `messages/*.json` (key `contact.info.hours`) |

> ⚠️ **Do not invent** certificate numbers, accreditation claims or audit results.
> Publish official documents only after the client confirms them.

---

## Project structure

```
app/
  [locale]/                    # az | en | ru (locale-prefixed routes)
    page.tsx                   # Home
    legislation/               # Legal framework overview (links to official portals)
    services/                  # 23 services, live search, "Request this service"
    articles/  + [slug]/       # News index + article pages (SSG)
    about/                     # About, scope of accreditation, certificates, process
    contact/                   # Contact info, lazy map, Formspree form
    client-area/               # Client portal placeholder (future phase)
    information/               # What is certification / RF procedure / cost & payment
    not-found.tsx + [...rest]/ # Localized 404
  sitemap.ts, robots.ts, icon.svg
components/                    # layout / home / services / articles / about / contact / motion / ui
i18n/                          # next-intl routing, navigation, request config
lib/                           # site config, services registry, articles, seo, format
messages/                      # az.json, en.json, ru.json — ALL user-facing strings
proxy.ts                       # next-intl locale middleware (Next 16 "proxy" convention)
```

### i18n notes

- Default locale is `az`; every route is prefixed (`/az`, `/en`, `/ru`).
- The language switcher preserves the current page.
- Every page emits localized `<title>`/`<description>`, canonical, `hreflang`
  alternates (incl. `x-default`), Open Graph and Twitter tags; the layout emits
  JSON-LD Organization schema.
- To change any text, edit `messages/{az,en,ru}.json` — components contain no
  hardcoded strings.

---

## Deploying on Vercel

The repository is ready to deploy as-is:

1. In Vercel, **Add New → Project** and import `ramiz7171/aztrustsert-website`.
2. Framework preset **Next.js** is detected automatically — no configuration needed
   (build command `next build`, output handled by Vercel).
3. Deploy. All pages are statically generated; the locale redirect (`/` → `/az`)
   runs in the proxy middleware.
4. After connecting the production domain, update `lib/site.ts` → `url` and redeploy
   so canonicals/sitemap point at the real domain.

No environment variables are required. The contact form posts directly from the
browser to Formspree (replace the form ID first — see the table above).
