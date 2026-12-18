# Discover

Marketplace for buying and selling authentic sneakers and streetwear.

The public market starts empty. Add real inventory from `/admin`.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

- Without Google credentials (local only): use **Continue locally (dev)**
- With Google OAuth: **Continue with Google** — only `zaywtb@gmail.com` is allowed

## Admin auth

1. Create a Google Cloud OAuth client (Web application)
2. Add authorized redirect URI: `https://YOUR_DOMAIN/api/admin/google/callback`
3. Set secrets `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

## Deploy on Vercel

1. Import `zaywtb-official/discover` at [vercel.com/new](https://vercel.com/new)
2. Add env vars: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and Postgres `DATABASE_URL`
3. Deploy — migrations run after `next build`
