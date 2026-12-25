# Discover

Curated marketplace for authentic sneakers and streetwear.

Inventory is managed only by the Discover admin (`zaywtb@gmail.com`). Buyers shop the market — there is no public seller flow.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Use the **account circle** (top right):

- Continue with Google (when OAuth secrets are set)
- Local buyer / Local admin (dev fallback)

Account portal: purchases, payment methods on file, account status.  
Admin panel appears in that menu only for `zaywtb@gmail.com`.

## Google OAuth

1. Create a Google Cloud OAuth web client
2. Redirect URI: `https://YOUR_DOMAIN/api/auth/google/callback`
3. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

## Deploy on Vercel

1. Import `zaywtb-official/discover`
2. Add Google secrets + Postgres `DATABASE_URL`
3. Deploy
