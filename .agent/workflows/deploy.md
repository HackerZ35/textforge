---
description: Deploy TextForge to Vercel
---

# Deploy TextForge to Vercel

This workflow guides you through deploying TextForge to Vercel's free tier.

## Prerequisites

1. A GitHub account
2. A Vercel account (sign up at https://vercel.com)

## Steps

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: TextForge MVP"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy to Vercel

**Option A: Using Vercel CLI (Recommended)**

// turbo
```bash
npm install -g vercel
```

// turbo
```bash
vercel login
```

// turbo
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? **textforge** (or your preferred name)
- Directory? **./`** (current directory)
- Override settings? **N**

**Option B: Using Vercel Dashboard**

1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Click "Deploy"
4. Done! Your app will be live in ~30 seconds

### 3. Configure Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### 4. Environment Variables (Future)

When you add features that require environment variables:

1. Go to Project Settings → Environment Variables
2. Add your variables (OPENAI_API_KEY, DATABASE_URL, etc.)
3. Redeploy the application

## Post-Deployment

Your TextForge app is now live! 🎉

- **Production URL**: https://your-project.vercel.app
- **Automatic HTTPS**: Enabled by default
- **Auto-deploy**: Every push to main branch triggers a new deployment
- **Preview URLs**: Every pull request gets a unique preview URL

## Monitoring

- View deployment logs in Vercel dashboard
- Monitor analytics and performance
- Check for build errors

## Troubleshooting

**Build fails?**
- Check the build logs in Vercel dashboard
- Ensure all dependencies are in package.json
- Verify Next.js version compatibility

**API routes not working?**
- Ensure serverless functions are enabled (default in Vercel)
- Check function logs in Vercel dashboard

**Slow performance?**
- Enable Edge Functions for faster response times
- Use Vercel's built-in image optimization
- Enable caching headers

## Free Tier Limits

Vercel's free tier includes:
- Unlimited deployments
- 100 GB bandwidth per month
- Serverless function execution
- Automatic SSL
- Preview deployments

Perfect for TextForge MVP! 🚀
