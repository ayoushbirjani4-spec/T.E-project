# Free Cloud Deployment Guide — Khazaano (خزانو)

Your repository is pre-configured for **free-tier** cloud deployment across **MongoDB Atlas** (database), **Render** or **Vercel** (Node/Express API), and **Vercel** or **Cloudflare Pages** (React frontend).

---

## Step 1: Free Cloud Database — MongoDB Atlas (M0 Free Tier)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and create a free account.
2. Create an **M0 (Free)** cluster.
3. Under **Database Access**, create a database user with a strong password (save username + password).
4. Under **Network Access**, click **Add IP Address → Allow Access from Anywhere (`0.0.0.0/0`)** so Vercel/Render servers can connect.
5. Click **Connect → Drivers** and copy your connection string, adding `/khazaano` before the `?`:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/khazaano?retryWrites=true&w=majority
   ```

---

## Step 2: Free Backend API — Render (Recommended) or Vercel

### Option A: Render (Recommended for Express + Mongoose)
This repo includes `render.yaml` for 1-click setup:
1. Sign in to [Render](https://render.com) with GitHub.
2. Click **New → Web Service** (or **New → Blueprint** using `render.yaml`).
3. Configure:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
4. Add Environment Variables:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = any long random string
   - `AUTO_SEED` = `true` (automatically seeds the 8 recycled paper products & demo users on first launch!)
   - `CLIENT_ORIGIN` = your frontend URL(s), e.g. `https://khazaano.vercel.app,https://khazaano.pages.dev`
5. Deploy and copy your live API URL (e.g. `https://khazaano-api.onrender.com`).

> Tip: Render's free tier sleeps after 15 min of inactivity (~30s wake-up on first visit). For an always-awake alternative with a free tier, **Koyeb** works with the exact same settings (`Root Directory: server`, `npm start`).

### Option B: Backend Serverless on Vercel
This repo also includes `server/api/index.js` and `server/vercel.json`:
1. In Vercel, **Add New → Project** and import `T.E-project`.
2. Set **Root Directory** to `server`.
3. Add the same Environment Variables (`MONGO_URI`, `JWT_SECRET`, `AUTO_SEED=true`, `CLIENT_ORIGIN`).
4. Deploy and copy your API URL (e.g. `https://khazaano-api.vercel.app`).

---

## Step 3: Free Frontend Hosting — Vercel & Cloudflare Pages

### Deploy to Vercel
1. In [Vercel](https://vercel.com), click **Add New → Project** and select `ayoushbirjani4-spec/T.E-project`.
2. Set **Root Directory** to `client` (Framework Preset: `Vite` is detected automatically).
3. Add Environment Variable:
   - `VITE_API_URL` = `https://<your-backend-domain>/api` *(do not forget `/api` at the end!)*
4. Click **Deploy**. (`client/vercel.json` is already configured so React Router refreshes never 404.)

### Deploy to Cloudflare Pages
1. In [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `ayoushbirjani4-spec/T.E-project`.
3. Configure Build Settings:
   - **Root directory**: `client`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Add Environment Variable (Production & Preview):
   - `VITE_API_URL` = `https://<your-backend-domain>/api`
5. Click **Save and Deploy**. (`client/public/_redirects` is already included for SPA routing.)

---

## Step 4: Final CORS Sync
After your Vercel and/or Cloudflare Pages URLs are live, paste them into your backend's `CLIENT_ORIGIN` environment variable (comma-separated, no trailing slash), e.g.:
```
https://te-project.vercel.app,https://te-project.pages.dev
```
and trigger a redeploy of the backend.
