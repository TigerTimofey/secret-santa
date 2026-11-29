# 🎁 Secret Santa

A family New Year gift-exchange draw: each relative opens the site, picks their
name, presses the button and finds out who they're giving a gift to. Nobody gets
themselves, everyone receives exactly one gift. Once drawn, a name is locked to
that device, so nobody else can pick it and peek.

## Local

```bash
npm install
npm run dev        # http://localhost:3000, admin at /admin, password: santa
```

Locally, data is stored in `.data/santa.json`.

## Deploy to Vercel

1. Import the repo into Vercel (Framework Preset: **Other**, no other changes).
2. **Storage → Create → Redis** (or Upstash) → pick the **Free** plan
   (set replication/HA to **None** to see it) → connect it to the project.
   Vercel adds `REDIS_URL` (or `KV_REST_API_*` for Upstash) automatically.
3. **Settings → Environment Variables** → `ADMIN_PASSWORD` = your password.
4. **Redeploy**.
5. Open `/admin`, enter names, click "Save & shuffle" and share the link.

## Structure

- `public/` — pages (`index.html` — the draw, `admin.html` — organizer)
- `api/state.js` — names and who has drawn (no pairs)
- `api/draw.js` — lock a name to a device and return the receiver
- `api/admin.js` — save names / reshuffle / free a name (password protected)
- `lib/store.js` — Redis (`REDIS_URL` or Upstash), or a local file without it
