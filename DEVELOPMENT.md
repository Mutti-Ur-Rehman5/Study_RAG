# StudyMate AI - Development Guide

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Gemini API key
- ChromaDB running locally (Docker)

### 1. Setup Environment

```bash
# Clone repository
git clone https://github.com/yourusername/Study_RAG.git
cd Study_RAG

# Create environment file
cp .env.development.local .env

# Install all dependencies
npm run install:all
```

### 2. Configure Environment

Edit `.env` file with your credentials:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/studymate

# JWT
JWT_SECRET=your_development_secret_key
JWT_EXPIRES_IN=7d

# AI APIs
GEMINI_API_KEY=your_gemini_key_here
GROQ_API_KEY=your_groq_key_here

# ChromaDB
CHROMA_URL=http://localhost:8000

# Frontend
CLIENT_URL=http://localhost:5173
```

### 3. Start ChromaDB (if using local)

```bash
docker run -p 8000:8000 chromadb/chroma
```

Or use Chroma Cloud with your URL instead.

### 4. Run Development Server

```bash
# Terminal 1: Start backend
npm run dev:server

# Terminal 2: Start frontend
npm run dev:client

# Open http://localhost:5173
```

## Project Structure

```
Study_RAG/
├── client/                      # React + Vite frontend
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/              # Page components
│   │   ├── services/           # API service calls
│   │   ├── context/            # React Context (Auth)
│   │   ├── hooks/              # Custom React hooks
│   │   ├── App.jsx             # Main app component
│   │   └── main.jsx            # Entry point
│   ├── vite.config.js          # Vite configuration
│   └── tailwind.config.js      # Tailwind CSS config
│
├── server/                      # Express.js backend
│   ├── controllers/            # Route controllers
│   ├── routes/                 # API route definitions
│   ├── models/                 # MongoDB schemas
│   ├── services/               # Business logic (RAG, AI)
│   ├── middleware/             # Express middleware
│   ├── utils/                  # Utility functions
│   └── server.js               # Main server file
│
├── api/                         # Vercel serverless functions
│   ├── [[...path]].js          # Express proxy handler
│   └── health.js               # Health check endpoint
│
└── scripts/                     # Build and deployment scripts
```

## Development Workflows

### Adding a New API Route

1. **Create a controller** in `server/controllers/`:

```javascript
// server/controllers/exampleController.js
export const getExample = async (req, res) => {
  try {
    const data = await Example.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

2. **Create a route** in `server/routes/`:

```javascript
// server/routes/exampleRoutes.js
import express from 'express';
import { getExample } from '../controllers/exampleController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, getExample);

export default router;
```

3. **Register the route** in `server/server.js`:

```javascript
import exampleRoutes from './routes/exampleRoutes.js';
app.use('/api/example', exampleRoutes);
```

### Adding a New React Component

1. **Create component** in `client/src/components/`:

```jsx
// client/src/components/Example.jsx
export function Example() {
  return <div className="p-4">Example Component</div>;
}
```

2. **Use in a page** in `client/src/pages/`:

```jsx
// client/src/pages/ExamplePage.jsx
import { Example } from '../components/Example';

export function ExamplePage() {
  return <Example />;
}
```

3. **Add route** in `client/src/App.jsx`:

```jsx
import { Example Page } from './pages/ExamplePage';

<Route path="/example" element={<ExamplePage />} />
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Building for Production

```bash
# Build client
npm run build:client

# Check build size
du -sh client/dist/

# Preview production build
npm run preview --prefix client
```

## Debugging

### Frontend Debugging
- Open browser DevTools (F12)
- Check Console for errors
- Use React DevTools extension
- Check Network tab for API calls

### Backend Debugging
- Check terminal output for logs
- Use `console.log()` for debugging
- Check MongoDB Atlas logs
- Test API with curl or Postman

### Common Issues

**Issue: CORS errors**
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Check `CLIENT_URL` env var matches your frontend origin

**Issue: MongoDB connection timeout**
```
MongoNetworkError: connection timeout
```
**Solution:** 
- Check MongoDB URI is correct
- Add your IP to MongoDB Atlas whitelist
- Ensure network connectivity

**Issue: Gemini API errors**
```
Error: Invalid API key
```
**Solution:** Check `GEMINI_API_KEY` is correct in `.env`

### Logging

```javascript
// Server side
console.log('[Service] Message', data);
console.error('[ERROR] Message', error);

// Client side
console.log('[v0] Message', data);
```

## Performance Optimization

### Frontend
- Use React DevTools Profiler to identify slow renders
- Lazy load components: `React.lazy()` + `Suspense`
- Optimize images with appropriate sizes
- Use CSS modules for component styling

### Backend
- Add database indexes for frequently queried fields
- Use pagination for large data sets
- Cache responses where appropriate
- Use MongoDB aggregation for complex queries

### Build Size
```bash
# Analyze client build
npm run build:client
# Check dist/
ls -lh client/dist/
```

## Code Style

### JavaScript/TypeScript
- Use `const` and `let` (no `var`)
- Use async/await for promises
- Use template literals for strings
- Follow ESLint rules

### React
- Use functional components
- Use hooks instead of class components
- Use descriptive prop names
- Add PropTypes or TypeScript types

### MongoDB
- Use meaningful collection names
- Add indexes for query performance
- Use validation for data integrity

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature

# Make changes and commit
git add .
git commit -m "feat: add your feature"

# Push to GitHub
git push origin feature/your-feature

# Create Pull Request on GitHub
# After review and approval, merge to main

# Deploy to Vercel (automatic)
```

## Environment Variables Reference

| Variable | Development | Production | Required |
|----------|-------------|-----------|----------|
| PORT | 5000 | 5000 | Yes |
| NODE_ENV | development | production | Yes |
| MONGO_URI | MongoDB connection | MongoDB connection | Yes |
| JWT_SECRET | dev-secret | random-secure-string | Yes |
| JWT_EXPIRES_IN | 7d | 7d | Yes |
| GEMINI_API_KEY | your-key | your-key | Yes |
| GROQ_API_KEY | your-key | your-key | No |
| CHROMA_URL | http://localhost:8000 | https://... | Yes |
| CLIENT_URL | http://localhost:5173 | https://yourapp.com | Yes |

## Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [Express.js API](https://expressjs.com/api.html)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [ChromaDB API](https://docs.trychroma.com/)

## Support

For issues or questions:
1. Check existing issues on GitHub
2. Review logs and error messages
3. Consult documentation
4. Create new GitHub issue with details
