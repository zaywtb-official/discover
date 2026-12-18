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
Local password when `ADMIN_PASSWORD` is unset: `discover-local`

## Admin

- Sign in with `ADMIN_PASSWORD` (Cursor App Secrets or Vercel env)
- Create / edit / delete listings (brand, name, image URL, ask, last sale, condition, category)
- Products are stored in Postgres (`cursor-app.json`)

## Deploy on Vercel

1. Import `zaywtb-official/discover` at [vercel.com/new](https://vercel.com/new)
2. Add env vars: `ADMIN_PASSWORD` and a Postgres `DATABASE_URL`
3. Deploy — migrations run after `next build`
