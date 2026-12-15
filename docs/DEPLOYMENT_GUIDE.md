# Deployment Guide (GitHub + Vercel + Supabase)

## 1. Private Media Storage (Supabase)
1. Create a Supabase project.
2. Go to **Storage** -> **New bucket** -> name it `royal-house-media` and keep **Public bucket** **OFF** (private).
3. Upload personal videos, music, handwritten poem images, and diary photographs into folders such as:
   - `dance/performance.mp4`
   - `diary/page-01.jpg`
   - `poetry/handwritten-04.jpg`
   - `birthday/song.mp3`
   - `theatre/message-01.mp4`
4. Copy your Project URL (`SUPABASE_URL`) and `service_role` key (`SUPABASE_SERVICE_ROLE_KEY`). Never expose the `service_role` key to the browser.

## 2. Generate Production Secrets
Run locally:
```bash
node scripts/hash-passcode.mjs 171207
```
Keep `PASSCODE_HASH` and `SESSION_SECRET` ready for Vercel.

## 3. Deploy to Vercel via GitHub
1. Push this repository to a private or public GitHub repository (`.env.local` is gitignored).
2. Import the repository in **Vercel**.
3. Add the following Environment Variables in **Vercel Project Settings -> Environment Variables**:
   - `PASSCODE_HASH`
   - `SESSION_SECRET`
   - `SESSION_TTL_SECONDS` (`86400`)
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_PRIVATE_BUCKET` (`royal-house-media`)
4. Deploy. Vercel automatically provides HTTPS, Next.js Image optimization, and serverless API routes.
