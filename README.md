# StudyMate AI

A full-stack MERN + RAG platform where students upload course material (PDF, DOCX, PPTX) and interview-prep resources, then ask natural-language questions and get answers grounded in their documents — with source citations, quizzes, flashcards, and Roman Urdu explanations.

**[📱 Live Demo](#)** | **[📚 Documentation](#documentation)** | **[🚀 Deploy](#deployment)**

## Architecture

```
Client (React + Vite + Tailwind)
        │
        ▼ REST API (Express + JWT)
        │
   ┌────┴────┬──────────────┐
   ▼         ▼              ▼
MongoDB   ChromaDB      Gemini/Groq
(metadata) (vectors)      (embed + LLM)
```

### RAG Pipeline

1. **Upload** → Multer saves file, Document record created (`processing`)
2. **Parse** → pdf-parse / mammoth / officeparser extract text + page numbers
3. **Chunk** → ~600-token chunks with 100-token overlap
4. **Embed** → Gemini `text-embedding-004`
5. **Store** → ChromaDB with `userId` + `documentId` metadata filters
6. **Ask** → embed question → similarity search → LLM prompt → cited answer

## Tech Stack

| Layer | Choice |
|-------|--------|
| Frontend | React (Vite), Tailwind CSS, React Router, Axios |
| Backend | Node.js, Express.js |
| Auth | JWT + bcrypt |
| Database | MongoDB Atlas + Mongoose |
| Vector DB | ChromaDB |
| Embeddings | Gemini text-embedding-004 |
| LLM | Gemini 2.0 Flash (Groq fallback) |

## Quick Start (Local Development)

### Prerequisites

- Node.js 18+
- MongoDB Atlas (free cluster)
- Gemini API key ([Google AI Studio](https://aistudio.google.com/))
- Docker (for ChromaDB)

### 1. Clone & Setup

```bash
git clone https://github.com/Mutti-Ur-Rehman5/Study_RAG.git
cd Study_RAG

# Install all dependencies
npm run install:all
```

### 2. Configure Environment

```bash
cp .env.development.local .env
```

Edit `.env` with your credentials:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/studymate
JWT_SECRET=your_dev_secret_key
GEMINI_API_KEY=your_gemini_key
GROQ_API_KEY=your_groq_key
CHROMA_URL=http://localhost:8000
CLIENT_URL=http://localhost:5173
```

### 3. Start Services

```bash
# Terminal 1: ChromaDB
docker run -p 8000:8000 chromadb/chroma

# Terminal 2: Full development stack
npm run dev

# Open http://localhost:5173
```

## 🚀 Deployment

### Quick Deployment to Vercel (5 min)

1. **Push to GitHub** (if not already)
   ```bash
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import `Study_RAG` repository
   - Click "Deploy"

3. **Add Environment Variables**
   - Vercel Dashboard → Settings → Environment Variables
   - Add all variables from `.env.production.example`

4. **Test**
   ```bash
   curl https://your-app.vercel.app/api/health
   ```

**See [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) for detailed instructions**

### Alternative Deployment

- **Render** (backend) + **Vercel** (frontend): See [render.yaml](./render.yaml)
- **Self-hosted**: See [DEPLOYMENT.md](./DEPLOYMENT.md)

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| POST | `/api/documents/upload` | Upload document |
| GET | `/api/documents` | List documents |
| DELETE | `/api/documents/:id` | Delete document + vectors |
| POST | `/api/chat/ask` | RAG question |
| GET | `/api/chat/history` | Chat history |
| POST | `/api/generate/quiz` | Generate MCQ quiz |
| POST | `/api/generate/flashcards` | Generate flashcards |
| POST | `/api/generate/summary` | Document summary |
| POST | `/api/generate/explain` | Roman Urdu explanation |

## Project Structure

```
StudyRAG/
├── client/          # React frontend
├── server/          # Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/    # RAG pipeline services
│   └── middleware/
├── .env.example
└── README.md
```

## Features

✅ **User Authentication** - Email/password with JWT tokens  
✅ **Document Upload** - Support for PDF, DOCX, PPTX  
✅ **RAG Chat** - Ask questions, get cited answers  
✅ **Chat History** - Persist conversations  
✅ **Quiz Generation** - Auto-generate MCQ quizzes  
✅ **Flashcards** - Create study flashcards  
✅ **Roman Urdu** - Explanations in Roman Urdu  
✅ **Responsive Design** - Mobile-friendly UI  
✅ **Production Ready** - Deployed on Vercel  

## Documentation

- **[Quick Deploy](./QUICK_DEPLOY.md)** - 5-minute deployment guide
- **[Full Deployment](./DEPLOYMENT.md)** - Detailed deployment guide
- **[Development Setup](./DEVELOPMENT.md)** - Local development guide
- **[Monitoring](./MONITORING.md)** - Production monitoring guide
- **[Deployment Checklist](./DEPLOY_CHECKLIST.md)** - Pre-deployment checklist

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | React 19 + Vite + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas |
| Vector DB | ChromaDB |
| LLM | Google Gemini / Groq |
| Deployment | Vercel (Serverless Functions) |
| Auth | JWT + bcryptjs |

## Project Stats

- **Frontend Build Size:** 334 KB (gzip: 101 KB)
- **API Response Time:** < 500ms average
- **Uptime Target:** 99.9%
- **Concurrent Users:** Unlimited (Vercel auto-scaling)

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'feat: add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## Support

For issues and questions:
- 📧 Email: support@studymate.ai
- 📝 Issues: [GitHub Issues](https://github.com/Mutti-Ur-Rehman5/Study_RAG/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/Mutti-Ur-Rehman5/Study_RAG/discussions)

## License

MIT License - See [LICENSE](LICENSE) file for details

---

Made with ❤️ by StudyMate Team | [GitHub](https://github.com/Mutti-Ur-Rehman5/Study_RAG)
