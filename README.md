# Melbourne Towing

Next.js 16 marketing site with quote/booking forms, MongoDB persistence, and a protected admin panel.

## Requirements

- **Node.js** 20.9 or newer
- **MongoDB** (Atlas recommended)

## Local development

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
```

Fill in `.env.local` with real values (never commit this file).

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login).

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `ADMIN_EMAIL` | Yes | Admin login email |
| `ADMIN_PASSWORD` | Yes | Admin login password (use a long random value) |
| `JWT_SECRET` | Yes | Secret for session JWT (32+ random characters) |
| `NEXT_PUBLIC_SITE_URL` | Production | Public HTTPS URL, no trailing slash (SEO / sitemap) |

See `.env.example` for a template.

## Production checklist

Before go-live, verify:

1. **Build** — `npm run build:prod` passes (lint + production build).
2. **Secrets** — Strong `ADMIN_PASSWORD` and `JWT_SECRET`; unique MongoDB user with least privilege.
3. **`NEXT_PUBLIC_SITE_URL`** — Set to your live domain (e.g. `https://www.example.com.au`).
4. **MongoDB Atlas** — Network access allows your host IPs (or Vercel IP allowlist / `0.0.0.0/0` only if you accept the risk).
5. **HTTPS** — Deploy behind TLS; cookies are `secure` when `NODE_ENV=production`.
6. **Content** — Replace placeholders (`[Business Phone]`, etc.) in components and footer.
7. **Smoke test** — Home, quote form, book form, `/admin/login`, quotes/bookings list after submit.

## Deploy on Vercel (recommended)

1. Import the GitHub repo in [Vercel](https://vercel.com).
2. Framework preset: **Next.js**.
3. Add all environment variables from the table above for **Production** (and Preview if needed).
4. Deploy. Vercel sets `NODE_ENV=production` automatically.

Optional: connect a custom domain and set `NEXT_PUBLIC_SITE_URL` to that domain.

## Self-hosted (Node)

```bash
npm ci
npm run build
NODE_ENV=production npm start
```

Runs on port **3000** by default (`PORT` env overrides). Use a reverse proxy (nginx, Caddy) for TLS and process manager (PM2, systemd).

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run build:prod` | Lint then build (CI / pre-deploy) |

## Security notes

- Admin routes and `/api/admin/*` are protected by proxy + JWT session.
- Public form endpoints apply per-IP rate limiting (single-instance). For high traffic or multiple regions, add WAF / edge rate limits on your host.
- Security headers are configured in `next.config.mjs`.

## Project structure

- `src/app` — App Router pages and API routes
- `src/components` — UI components
- `src/proxy.js` — Admin auth proxy
- `src/lib` — Auth, MongoDB, shared utilities
- `public/` — Static assets (add `public/videos/hero.mp4` if using hero video)