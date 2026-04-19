# Crafts Hub — Deployment Guide

## Architecture
- Frontend (React/Vite) → deployed from ROOT folder on Vercel
- Backend (Express/MongoDB) → deployed from BACKEND folder on Vercel (separate project)

---

## STEP 1 — Create a NEW GitHub Repository

1. Go to https://github.com/new
2. Create a new repo called `crafts-hub`
3. Do NOT initialize with README

Then in your terminal inside this folder:

```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/crafts-hub.git
git branch -M main
git push -u origin main
```

---

## STEP 2 — Deploy Backend on Vercel

1. Go to https://vercel.com → New Project → Import `crafts-hub` repo
2. Set **Root Directory** → `backend`
3. Set **Framework Preset** → `Other`
4. Leave Build Command and Output Directory **empty**
5. Add Environment Variables:

| Key | Value |
|-----|-------|
| `MONGODB_URI` | `mongodb+srv://deevenaboddeti:crafthub%40123@crafthub.l805vmk.mongodb.net/crafts_hub?retryWrites=true&w=majority&appName=CraftHub` |
| `JWT_SECRET` | `48a2e2074e1920c313fdf65943c6854697a9f2c71b8242c1a1f09ff7bcf84ff4` |

6. Click **Deploy**
7. Your backend URL will be: `https://crafts-hub-backend.vercel.app`

---

## STEP 3 — Deploy Frontend on Vercel

1. Go to https://vercel.com → New Project → Import same `crafts-hub` repo
2. Set **Root Directory** → `/` (root, leave empty)
3. Set **Framework Preset** → `Vite`
4. Set **Build Command** → `npm run build`
5. Set **Output Directory** → `dist`
6. Add Environment Variables:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://crafts-hub-backend.vercel.app/api` |

7. Click **Deploy**

---

## STEP 4 — Test

Open your frontend URL and:
- Register as Buyer → redirects to Buyer Dashboard ✅
- Register as Manufacturer → redirects to Manufacturer Dashboard ✅
- Login with both roles ✅

---

## Troubleshooting

**Still getting CORS errors?**
→ Check backend deployed with Root Directory = `backend`
→ Redeploy backend

**Login stuck loading?**
→ Check VITE_API_URL in frontend Vercel settings ends with `/api`

**MongoDB error?**
→ Go to MongoDB Atlas → Network Access → Add `0.0.0.0/0`
