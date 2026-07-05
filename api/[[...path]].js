/**
 * Vercel Serverless Function - Express Proxy
 * Routes all API requests to the Express backend
 */

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config({ path: '.env.production' });

// Import route handlers
import authRoutes from '../server/routes/authRoutes.js';
import documentRoutes from '../server/routes/documentRoutes.js';
import chatRoutes from '../server/routes/chatRoutes.js';
import generationRoutes from '../server/routes/generationRoutes.js';
import { errorHandler } from '../server/middleware/errorHandler.js';

const app = express();

// MongoDB Connection (with caching for serverless)
let mongoConnection = null;

async function connectDB() {
  if (mongoConnection) {
    return mongoConnection;
  }

  if (mongoose.connection.readyState === 1) {
    mongoConnection = mongoose.connection;
    return mongoConnection;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    mongoConnection = mongoose.connection;
    console.log('[Serverless] MongoDB connected');
    return mongoConnection;
  } catch (error) {
    console.error('[Serverless] MongoDB connection failed:', error.message);
    throw error;
  }
}

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'StudyMate AI Serverless API running',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/generate', generationRoutes);

// Error Handler
app.use(errorHandler);

// Vercel Serverless Handler
export default async (req, res) => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Handle OPTIONS requests
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Origin', process.env.CLIENT_URL || '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      return res.status(200).end();
    }

    // Route through Express app
    return app(req, res);
  } catch (error) {
    console.error('[Serverless] Error:', error);
    return res.status(500).json({
      error: 'Internal server error',
      message: process.env.NODE_ENV === 'production' ? 'Server error' : error.message,
    });
  }
};
