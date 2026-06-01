# Sportilv

A responsive, installable **PWA** (Progressive Web App) for sports teams — scores,
squad and schedule. One codebase that works on the web and installs to phones
(Add to Home Screen) with offline support. Built with Next.js 15 (App Router),
React 19 and Tailwind CSS v4.

## Web + mobile

This is **not** a native app — it's a single responsive web app that adapts to every
screen and can be installed like an app:

- **Desktop:** top navigation bar, centered content (max width).
- **Mobile:** fixed bottom tab bar (with safe-area insets), installable to the home screen.
- **Offline:** a service worker caches visited pages and shows an offline fallback.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

> The service worker only registers in a production build (`npm run build && npm start`),
> so PWA install/offline behavior is testable there, not in `dev`.

## Structure

```
src/
  app/
    layout.tsx        # root layout: metadata, PWA meta, AppShell + SW registration
    manifest.ts       # web app manifest (served at /manifest.webmanifest)
    page.tsx          # Home
    matches/          # Fixtures & results (skeleton)
    squad/            # Roster (skeleton)
    more/             # Settings / extras (skeleton)
    offline/          # Offline fallback page
  components/
    AppShell.tsx      # responsive shell: top nav (desktop) + bottom tabs (mobile)
    nav-items.ts      # shared nav config + active-route helper
    icons.tsx         # inline SVG icons (no icon dependency)
    ui.tsx            # PageHeader / Card / Placeholder primitives
    ServiceWorker.tsx # registers /sw.js in production
public/
  sw.js               # service worker (network-first pages, cache-first assets)
  icon.svg            # source icon -> icon-192.png, icon-512.png, apple-icon.png
```

## Next steps

The pages are scaffolding with placeholder data. Wire them to a real data source
(an API route, a sports scores API, or a CMS) and replace the sample arrays in each page.
