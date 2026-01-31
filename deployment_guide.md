# BhoovanMart Cloud Deployment Guide ☁️

This guide explains how to take your local BhoovanMart project and deploy it to the cloud.

## 1. Database: Supabase 🗄️

Since you requested Supabase, we will replace the local Docker PostgreSQL with Supabase.

1.  **Create Project**: Go to [Supabase](https://supabase.com), create a new project.
2.  **Get Credentials**: Go to Project Settings -> Database.
3.  **Copy the Connection String** (Node.js / Transaction Pooler). It looks like:
    `postgres://postgres.xxxx:password@aws-0-ap-south-1.pooler.supabase.com:6543/postgres`
4.  **Update Configuration**:
    In `backend/src/app.module.ts`, I have already added SSL support (`ssl: { rejectUnauthorized: false }`) which is required for Supabase.

## 2. Deploy Backend (NestJS) ⚙️

Netlify is primarily for Frontends. Your Backend (NestJS) needs a Node.js server.
**Recommended: Render.com or Railway.app** (Simplest free tiers).

1.  **Push to GitHub**: Initialize git and push this repo to GitHub.
2.  **Create New Web Service** on Render/Railway.
3.  **Connect Repo**: Select your `bhoovan-mart` repo.
4.  **Settings**:
    -   Root Directory: `backend`
    -   Build Command: `npm install && npm run build`
    -   Start Command: `npm run start:prod`
    -   **Environment Variables**:
        -   `DATABASE_URL`: Paste your Supabase URL here.
        -   `DB_SSL`: `true`

## 3. Deploy Frontend (Netlify) 🌐

1.  **Push to GitHub** (if not done).
2.  **Log in to Netlify**.
3.  **"Import from Git"**.
4.  **Settings** (Netlify should auto-detect thanks to my `netlify.toml`):
    -   Base directory: `frontend`
    -   Build command: `npm run build`
    -   Publish directory: `.next`
    -   **Environment Variables**:
        -   `NEXT_PUBLIC_API_URL`: The URL of your deployed Backend (from Step 2).

## 📊 Summary of Changes

-   **Backend**: Enabled SSL in TypeORM config to allow secure connection to Supabase.
-   **Frontend**: Added `netlify.toml` to tell Netlify how to build the Next.js app.
