# StudyMate AI - Quick Deployment (5 Minutes)

## Prerequisites

✅ Node.js 18+  
✅ Git repository  
✅ MongoDB Atlas (or local MongoDB)  
✅ Gemini API key  
✅ GitHub & Vercel accounts  

## Step 1: Prepare Environment Variables (1 min)

```bash
# Generate a secure JWT secret
openssl rand -base64 32

# Copy to clipboard
```

## Step 2: Deploy to Vercel (3 mins)

### Option A: Automatic Deployment (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..." → "Project"**
3. Select **"Import Git Repository"**
4. Search for `Study_RAG` and import
5. Framework: Select **"Other"**
6. Click **"Deploy"** ✓

### Option B: CLI Deployment

```bash
npm i -g vercel
vercel login
vercel --prod
```

## Step 3: Add Environment Variables (1 min)

After deployment, go to **Settings → Environment Variables** in Vercel and add:

```
PORT = 5000
NODE_ENV = production
MONGO_URI = mongodb+srv://user:pass@cluster.mongodb.net/studymate
JWT_SECRET = [paste from Step 1]
JWT_EXPIRES_IN = 7d
GEMINI_API_KEY = [your key from aistudio.google.com]
GROQ_API_KEY = [optional]
CHROMA_URL = http://localhost:8000 [or your cloud URL]
CLIENT_URL = https://your-app.vercel.app
```

## Step 4: Test Deployment (1 min)

```bash
# Test health endpoint
curl https://your-app.vercel.app/api/health

# Or visit in browser
https://your-app.vercel.app
```

## ✅ Done!

Your StudyMate AI app is now live! 🎉

### Next Steps

1. Create an account on your live app
2. Upload a PDF/DOCX document
3. Ask questions about your document
4. Generate quizzes and flashcards

### Troubleshooting

| Issue | Solution |
|-------|----------|
| Build failed | Check Vercel build logs for errors |
| API not responding | Verify MONGO_URI and API keys in env vars |
| CORS errors | Make sure CLIENT_URL is set to your Vercel domain |
| File upload fails | Check server/uploads/ permissions and disk space |

### Support

- Vercel docs: https://vercel.com/docs
- MongoDB docs: https://docs.mongodb.com
- See DEPLOYMENT.md for detailed guide

---

**Deployment Time:** ~5 minutes ⏱️  
**Cost:** FREE (Vercel hobby tier, MongoDB free tier)
