# GitHub & Cloudflare Deployment Guide

## Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `ssgportfolio`
3. Set visibility to **Public**
4. Do NOT initialize with README (we already have one)
5. Click **Create repository**

## Step 2: Push to GitHub

Copy and paste these commands in your terminal:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/ssgportfolio.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 3: Set Up Cloudflare Pages

### 3a. Get Your Cloudflare Credentials

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Go to **Account Settings** → **API Tokens**
3. Create a new token with these permissions:
   - **Account** → **Cloudflare Pages** → **Edit**
   - **Account** → **Account Settings** → **Read**
4. Copy the token and save it temporarily

### 3b. Get Your Account ID

1. In Cloudflare Dashboard, click your account
2. Copy your **Account ID** (on the right sidebar)

### 3c. Add Secrets to GitHub

1. Go to your GitHub repo: `https://github.com/YOUR_USERNAME/ssgportfolio`
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret** and add:
   - **Name:** `CLOUDFLARE_API_TOKEN`
   - **Value:** (paste your Cloudflare token)
4. Click **New repository secret** again and add:
   - **Name:** `CLOUDFLARE_ACCOUNT_ID`
   - **Value:** (paste your Account ID)

### 3d. Deploy to Cloudflare Pages

1. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
2. Click **Create a project**
3. Select **Connect to Git**
4. Select your GitHub repo `ssgportfolio`
5. Click **Connect**
6. In **Build settings**:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
7. Click **Save and Deploy**

## Step 4: Verify Deployment

- GitHub Actions will automatically run when you push
- Check the **Actions** tab in your GitHub repo to see build status
- Once deployed, Cloudflare will give you a URL like: `https://ssgportfolio.pages.dev`

## Automatic Deployments

Every time you:
1. Push changes to GitHub's `main` branch
2. The GitHub Action automatically triggers
3. Builds the site with `npm run build`
4. Deploys to Cloudflare Pages

## Environment Variables (Optional)

If you need to add environment variables in Cloudflare:
1. Go to your Pages project settings
2. Click **Environment**
3. Add variables as needed

## Troubleshooting

- **Build fails?** Check the GitHub Actions logs
- **Page not loading?** Check Cloudflare Pages deployment status
- **CSS not showing?** Ensure `/styles/` path is correct in HTML
