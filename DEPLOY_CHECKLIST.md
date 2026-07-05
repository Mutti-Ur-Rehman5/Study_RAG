# StudyMate AI - Deployment Checklist

Complete this checklist before deploying to production.

## Pre-Deployment Requirements

### 1. Infrastructure Setup

- [ ] **MongoDB Atlas**
  - [ ] Create MongoDB Atlas account
  - [ ] Create cluster (M0 free tier is fine for development)
  - [ ] Create database user with strong password
  - [ ] Whitelist IP addresses (0.0.0.0/0 for now, restrict later)
  - [ ] Copy connection string: `mongodb+srv://user:password@cluster.mongodb.net/studymate`

- [ ] **ChromaDB**
  - [ ] Option A: Set up local ChromaDB with Docker
    ```bash
    docker run -p 8000:8000 chromadb/chroma
    ```
  - [ ] Option B: Use Chroma Cloud (managed)
  - [ ] Option C: Deploy to Render/Railway

- [ ] **AI API Keys**
  - [ ] Get Gemini API key from [Google AI Studio](https://aistudio.google.com/)
  - [ ] Get Groq API key from [Groq Console](https://console.groq.com/) (optional)

### 2. Code Preparation

- [ ] Clean up console.log() statements (production only)
- [ ] Update API endpoints to use environment variables
- [ ] Review error messages (don't expose sensitive info)
- [ ] Verify CORS configuration
- [ ] Test authentication flow
- [ ] Test file upload functionality
- [ ] Test RAG chat functionality
- [ ] Run build: `npm run build`
- [ ] Check build output: `ls -lh client/dist/`
- [ ] Commit all changes: `git add . && git commit -m "Production build"`

### 3. Security Checklist

- [ ] Generate strong JWT_SECRET:
  ```bash
  openssl rand -base64 32
  ```
- [ ] Set secure CORS origins (not * in production)
- [ ] Enable HTTPS (automatic on Vercel)
- [ ] Validate all user inputs
- [ ] Sanitize error messages
- [ ] Never log sensitive data
- [ ] Use environment variables for all secrets
- [ ] Review MongoDB connection string (not hardcoded)
- [ ] Set up rate limiting (optional but recommended)

### 4. Environment Variables

Create `.env.production.example` with all required variables:

```
PORT=5000
NODE_ENV=production
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_random_string
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_gemini_key
GROQ_API_KEY=your_groq_key
CHROMA_URL=your_chroma_url
CLIENT_URL=https://your-domain.com
```

- [ ] Copy file: `cp .env.production.example .env.production`
- [ ] Fill in all values
- [ ] Test values locally
- [ ] Never commit `.env.production` to git

## Deployment Steps

### 5. Deploy to Vercel

**Option A: Using Vercel Dashboard**

1. [ ] Create Vercel account: [vercel.com](https://vercel.com)
2. [ ] Connect GitHub repository
3. [ ] Select project: `Mutti-Ur-Rehman5/Study_RAG`
4. [ ] Framework: Select "Other"
5. [ ] Root Directory: Leave empty
6. [ ] Build Command: `npm run build`
7. [ ] Output Directory: `client/dist`
8. [ ] Install Command: `npm run install:all`
9. [ ] Click "Deploy"
10. [ ] Wait for deployment to complete

**Option B: Using Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### 6. Configure Environment Variables in Vercel

1. [ ] Go to Vercel Dashboard → Your Project → Settings
2. [ ] Click "Environment Variables"
3. [ ] Add each variable:
   - `PORT`: 5000
   - `NODE_ENV`: production
   - `MONGO_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Your generated secret
   - `JWT_EXPIRES_IN`: 7d
   - `GEMINI_API_KEY`: Your Gemini key
   - `GROQ_API_KEY`: Your Groq key (if using)
   - `CHROMA_URL`: Your ChromaDB URL
   - `CLIENT_URL`: Your Vercel domain (https://your-app.vercel.app)

4. [ ] For each variable, select:
   - Production
   - Preview
   - Development

5. [ ] Click "Save"

### 7. Post-Deployment Verification

- [ ] Visit your deployed app: `https://your-app.vercel.app`
- [ ] Test health endpoint:
  ```bash
  curl https://your-app.vercel.app/api/health
  ```
- [ ] Frontend loads without errors
- [ ] Login/Register page works
- [ ] Create a test account
- [ ] Upload a test document
- [ ] Test RAG chat with the document
- [ ] Test quiz generation
- [ ] Test flashcard generation
- [ ] Check browser DevTools (no errors)
- [ ] Check Vercel deployment logs

### 8. Monitoring Setup

- [ ] Enable Vercel Analytics
  ```bash
  vercel env add VERCEL_WEB_ANALYTICS_ID
  ```
- [ ] Set up MongoDB Atlas alerts
  - [ ] Go to Atlas → Alerts
  - [ ] Enable CPU threshold alerts
  - [ ] Enable memory alerts
  - [ ] Configure email notifications

- [ ] Set up error tracking (optional)
  - [ ] Sentry integration
  - [ ] LogRocket integration

### 9. Performance Optimization

- [ ] Check build size:
  ```
  dist/index.html: 0.46 kB (gzip: 0.30 kB)
  dist/assets/index.js: 334 kB (gzip: 101 kB) ✓
  dist/assets/index.css: 42 kB (gzip: 7.93 kB) ✓
  ```
- [ ] Test Core Web Vitals with Lighthouse
  - [ ] Largest Contentful Paint (LCP) < 2.5s
  - [ ] First Input Delay (FID) < 100ms
  - [ ] Cumulative Layout Shift (CLS) < 0.1

- [ ] Optimize images:
  - [ ] Use WebP format
  - [ ] Resize for different breakpoints

- [ ] Minify CSS/JS (automatic with Vite)

### 10. Database Backup

- [ ] Enable automated backups in MongoDB Atlas:
  1. [ ] Go to Atlas → Backup
  2. [ ] Enable "Back Up Your Cluster"
  3. [ ] Set frequency: Daily
  4. [ ] Test restore process

### 11. DNS & Custom Domain (Optional)

- [ ] Purchase domain or use DNS provider
- [ ] Add domain to Vercel:
  1. [ ] Vercel Dashboard → Settings → Domains
  2. [ ] Add domain
  3. [ ] Configure DNS records
  4. [ ] Wait for DNS propagation (up to 48 hours)

- [ ] Update environment variable `CLIENT_URL` to custom domain

### 12. SSL/TLS Certificate

- [ ] Automatic SSL on Vercel (no action needed)
- [ ] Test HTTPS: https://your-domain.com
- [ ] Check certificate validity:
  ```bash
  echo | openssl s_client -servername your-domain.com -connect your-domain.com:443
  ```

### 13. Documentation & Knowledge Transfer

- [ ] Update README.md with deployment link
- [ ] Document deployment process for team
- [ ] Create runbooks for common issues
- [ ] Set up team communication channels
- [ ] Create on-call schedule if needed

## Troubleshooting

### Build Fails
- [ ] Check Vercel build logs
- [ ] Verify all dependencies in package.json
- [ ] Test build locally: `npm run build`
- [ ] Check Node version compatibility

### API Not Responding
- [ ] Check MongoDB connection
- [ ] Verify environment variables set correctly
- [ ] Check Vercel function logs
- [ ] Test health endpoint

### Frontend Shows Errors
- [ ] Check browser console for errors
- [ ] Verify API_URL in client environment
- [ ] Check CORS headers in response
- [ ] Test API with curl

### MongoDB Connection Fails
- [ ] Verify IP whitelist in MongoDB Atlas
- [ ] Check connection string format
- [ ] Test connection locally
- [ ] Check network connectivity

### ChromaDB Not Found
- [ ] Verify ChromaDB instance is running
- [ ] Check URL is accessible from Vercel
- [ ] Test URL with curl from terminal
- [ ] Check firewall rules

## Rollback Plan

If deployment fails:

1. [ ] Verify issue
2. [ ] Go to Vercel Dashboard → Deployments
3. [ ] Select previous working deployment
4. [ ] Click three dots → "Promote to Production"
5. [ ] Test that rollback worked
6. [ ] Investigate root cause
7. [ ] Fix and redeploy

## Post-Deployment Support

- [ ] Monitor deployment logs daily
- [ ] Monitor MongoDB Atlas metrics
- [ ] Check error rates
- [ ] Review user feedback
- [ ] Plan for scaling as needed
- [ ] Schedule regular security audits

---

**Deployment Date:** _______________
**Deployed By:** _______________
**Notes:** _______________________________________________
