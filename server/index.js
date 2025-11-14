import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.resolve(__dirname, '.env');
const envResult = dotenv.config({ path: envPath });

if (envResult.error) {
  console.warn('Warning: Could not load .env file:', envResult.error.message);
} else {
  console.log('Environment variables loaded from:', envPath);
}

// Verify GROQ_API_KEY is loaded
if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY.trim() === '') {
  console.warn('Warning: GROQ_API_KEY is not set in environment variables!');
} else {
  console.log('GROQ_API_KEY is configured');
}

import chatRoutes from './routes/chat.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/chat', chatRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

