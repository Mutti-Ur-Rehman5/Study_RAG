# StudyMate AI - Deployment Guide

## Production Deployment Strategy

This project uses a **monorepo structure** with separate frontend (React/Vite) and backend (Express.js) applications.

### Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Vercel (Frontend + API)                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  client/dist (React App - Static)                    │   │
│  │  api/* (Serverless Functions - Node.js)              │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                   │
└───────────────────────────┼───────────────────────────────────┘
                            │
          ┌─────────────────┴─────────────────┐
          ▼                                   ▼
    ┌──────────────┐              ┌────────────────────┐
    │  MongoDB     │              │  ChromaDB / AI     │
    │  (Atlas)     │              │  (External SaaS)   │
    └──────────────┘              └────────────────────┘
```

## Step 1: Prepare Environment Variables

### 1a. MongoDB Atlas Setup (if not already done)
- Create cluster at [mongodb.com](https://mongodb.com)
- Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/studymate?retryWrites=true&w=majority`
- Ensure IP whitelist includes Vercel IPs (0.0.0.0/0 for development or add specific Vercel IPs)

### 1b. ChromaDB Setup
Choose one:
- **Option A:** Self-hosted ChromaDB on Railway/Render
- **Option B:** Chroma Cloud (managed service)
- **Option C:** Local ChromaDB (for development only)

### 1c. AI API Keys
- **Gemini API:** Get from [Google AI Studio](https://aistudio.google.com/)
- **Groq API:** Get from [Groq Console](https://console.groq.com/) (optional fallback)

## Step 2: Deploy to Vercel

### 2a. Connect GitHub Repository
```bash
# 1. Push your code to GitHub (if not already done)
git remote add origin https://github.com/yourusername/Study_RAG.git
git branch -M main
git push -u origin main
```

### 2b. Create Vercel Project
1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "New Project"
3. Import your GitHub repository (`Mutti-Ur-Rehman5/Study_RAG`)
4. **Framework Preset:** None (monorepo)
5. **Root Directory:** Leave empty
6. Click "Deploy"

### 2c. Configure Environment Variables in Vercel
After deployment, go to **Settings → Environment Variables** and add:

```
PORT                 = 5000
MONGO_URI            = mongodb+srv://...
JWT_SECRET           = (generate: `openssl rand -base64 32`)
JWT_EXPIRES_IN       = 7d
GEMINI_API_KEY       = (your Gemini API key)
GROQ_API_KEY         = (your Groq API key)
CHROMA_URL           = (your ChromaDB URL)
CLIENT_URL           = https://your-vercel-domain.vercel.app
NODE_ENV             = production
```

**Generate JWT_SECRET:**
```bash
openssl rand -base64 32
```

## Step 3: Migrate Backend to Serverless Functions (Optional but Recommended)

If you want to run the entire backend as Vercel Serverless Functions:

### 3a. Install Dependencies
```bash
cd server
npm install express-serverless-http
```

### 3b. Create Wrapper Function
Create `/api/proxy.js`:
```javascript
import { createServer } from 'http';
import { handler } from '../server/serverless.js';

export default async (req, res) => {
  return handler(req, res);
};
```

### 3c. Convert Express App to Serverless
In `server/server.js`, export the app:
```javascript
export { app };

// Only run locally
if (process.env.NODE_ENV !== 'production') {
  const start = async () => {
    try {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('MongoDB connected');
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (err) {
      console.error('Failed to start server:', err.message);
      process.exit(1);
    }
  };
  start();
}
```

## Step 4: Test Production Deployment

### 4a. Health Check
```bash
curl https://your-app.vercel.app/api/health
```

### 4b. Test Frontend
Visit `https://your-app.vercel.app` and verify the React app loads.

### 4c. Test API Endpoints
```bash
# Register a new user
curl -X POST https://your-app.vercel.app/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'

# Login
curl -X POST https://your-app.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## Step 5: Monitor & Optimize

### 5a. Vercel Dashboard
- Check **Deployments** for build logs
- Check **Analytics** for usage metrics
- Check **Logs** for errors

### 5b. MongoDB Atlas Monitoring
- Check connection logs
- Monitor resource usage
- Set up alerts for high memory/CPU

### 5c. Performance Optimization
```bash
# Client optimization
cd client
npm run build

# Check build size
du -sh dist/
```

## Production Checklist

- [ ] MongoDB Atlas cluster is running and accessible
- [ ] ChromaDB instance is running (self-hosted or cloud)
- [ ] All API keys are securely stored in Vercel env vars
- [ ] CORS is configured correctly (CLIENT_URL matches frontend domain)
- [ ] JWT_SECRET is a long, random string (not hardcoded)
- [ ] Health check endpoint returns 200 OK
- [ ] Frontend loads without CORS errors
- [ ] Authentication flow works (register/login/logout)
- [ ] File upload works (document upload)
- [ ] RAG chat returns results
- [ ] Chat history is persisted
- [ ] SSL/HTTPS is enabled (automatic on Vercel)

## Troubleshooting

### Issue: CORS errors
**Solution:** Ensure `CLIENT_URL` env var matches your frontend domain exactly.

### Issue: MongoDB connection timeout
**Solution:** Whitelist Vercel IPs in MongoDB Atlas Network Access (or use 0.0.0.0/0).

### Issue: ChromaDB connection fails
**Solution:** Verify ChromaDB instance is running and URL is correct. Test with curl.

### Issue: Gemini API key invalid
**Solution:** Regenerate key in Google AI Studio and update env var.

### Issue: Build fails
**Solution:** Check Vercel build logs. Ensure all dependencies are in `package.json`.

## Rollback

If something goes wrong, rollback to the previous deployment:

1. Go to Vercel Dashboard → Deployments
2. Find the working deployment
3. Click the three dots → "Promote to Production"

## Next Steps

1. Set up custom domain (Vercel Settings → Domains)
2. Enable auto-scaling (Vercel Settings → Functions)
3. Set up monitoring/alerts
4. Configure CI/CD for automatic deployments on git push
5. Add rate limiting and security headers

## Support

For issues, check:
- [Vercel Docs](https://vercel.com/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [ChromaDB Docs](https://docs.trychroma.com/)
- [Express.js Docs](https://expressjs.com/)
