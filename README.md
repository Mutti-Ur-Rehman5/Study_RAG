# StudyMate AI

A full-stack MERN + RAG platform where students upload course material (PDF, DOCX, PPTX) and interview-prep resources, then ask natural-language questions and get answers grounded in their documents — with source citations, quizzes, flashcards, and Roman Urdu explanations.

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

## Setup

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- Gemini API key ([Google AI Studio](https://aistudio.google.com/))
- ChromaDB running locally (Docker):

```bash
docker run -p 8000:8000 chromadb/chroma
```

### 1. Clone & install

```bash
git clone <repo-url>
cd StudyRAG

# Server
cd server
npm install
cp ../.env.example .env
# Edit .env with your keys

# Client
cd ../client
npm install
```

### 2. Configure `.env` (server)

```env
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_gemini_key
GROQ_API_KEY=your_groq_key   # optional
CHROMA_URL=http://localhost:8000
CLIENT_URL=http://localhost:5173
```

### 3. Run

```bash
# Terminal 1 — ChromaDB (if not already running)
docker run -p 8000:8000 chromadb/chroma

# Terminal 2 — Backend
cd server
npm run dev

# Terminal 3 — Frontend
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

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

## Features by Phase

- **Phase 1–4 (MVP):** Auth, upload, RAG chat with citations, chat history
- **Phase 5:** Quiz, flashcards, summary, Roman Urdu explain
- **Phase 6:** Course/company tag filtering for placement prep
- **Phase 7:** Deploy to Vercel + Render

## License

MIT
