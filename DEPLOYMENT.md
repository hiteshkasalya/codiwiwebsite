# CodeSync Deployment Guide

Deploy the CodeSync website and Cloud Auth Gateway (`codesync://` GitHub OAuth handoff) to production in minutes.

---

## 1. Register the GitHub OAuth Application

1. Open [GitHub Developer Settings → OAuth Apps](https://github.com/settings/developers).
2. Click **New OAuth App** and fill in:
   - **Application name:** `CodeSync`
   - **Homepage URL:** `https://yourdomain.com`
   - **Authorization callback URL:** `https://yourdomain.com/api/auth/callback`
3. Click **Register application**.
4. Copy the **Client ID** and generate a new **Client Secret**.

> **Local development tip:** For testing locally, create a separate GitHub OAuth App with Homepage URL `http://localhost:3000` and Authorization callback URL `http://localhost:3000/api/auth/callback`.

---

## 2. Deploy to Vercel in 60 Seconds

### Option A: Vercel CLI (Fastest)

```bash
# 1. Install the Vercel CLI globally (if not already installed)
npm i -g vercel

# 2. Deploy from the project root
vercel

# 3. Add required environment variables
vercel env add GITHUB_CLIENT_ID production
vercel env add GITHUB_CLIENT_SECRET production
vercel env add NEXT_PUBLIC_SITE_URL production
# Enter: https://yourdomain.com

# 4. Promote to production
vercel --prod
```

### Option B: Vercel Dashboard (Git Integration)

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Under **Environment Variables**, add:
   - `GITHUB_CLIENT_ID` = your GitHub OAuth Client ID
   - `GITHUB_CLIENT_SECRET` = your GitHub OAuth Client Secret
   - `NEXT_PUBLIC_SITE_URL` = `https://yourdomain.com` (no trailing slash)
4. Click **Deploy**.

---

## 3. Point Your Custom Domain (DNS CNAME / A Records)

1. In your Vercel project, go to **Settings → Domains** and add `yourdomain.com` (and optionally `www.yourdomain.com`).
2. Update your DNS provider with the records Vercel displays:

| Type | Name / Host | Value | Purpose |
| :--- | :--- | :--- | :--- |
| **A** | `@` (apex / root) | `76.76.21.21` | Points `yourdomain.com` to Vercel |
| **CNAME** | `www` | `cname.vercel-dns.com.` | Points `www.yourdomain.com` to Vercel |

3. Wait for DNS propagation and automatic TLS certificate provisioning (typically 1–5 minutes).
4. Confirm `NEXT_PUBLIC_SITE_URL` matches `https://yourdomain.com` and your GitHub OAuth callback URL is `https://yourdomain.com/api/auth/callback`.

---

## 4. Upload Desktop Installers

Place your signed desktop installers inside `public/downloads/` matching the paths configured in `config/site.ts`:

- `public/downloads/CodeSync-Setup-1.4.2-x64.exe`
- `public/downloads/CodeSync-1.4.2-universal.dmg`
- `public/downloads/CodeSync-1.4.2-x64.dmg`

> If your installers exceed Git/Vercel static file limits (e.g., > 50 MB), host them on GitHub Releases or an S3/R2 bucket and update the `href` values in `config/site.ts`.

---

## 5. Verify the End-to-End Auth Gateway

1. Visit `https://yourdomain.com` and click **Sign In** (or navigate to `https://yourdomain.com/api/auth/github`).
2. Authorize the GitHub OAuth consent screen.
3. Confirm `/api/auth/callback` displays your GitHub avatar and username and invokes `codesync://auth?token=...`.
