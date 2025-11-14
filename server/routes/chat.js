import express from 'express';
import { callGroqModel, getAvailableModels } from '../utils/groqClient.js';

const router = express.Router();

// Default model - Llama 3.1 8B Instant (fast and efficient)
const DEFAULT_MODEL = 'llama-3.1-8b-instant';

/**
 * POST /api/chat
 * Send a message to the AI model
 */
router.post('/', async (req, res) => {
  try {
    const { message, model } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({
        error: 'Message is required and must be a non-empty string',
      });
    }

    const selectedModel = model || DEFAULT_MODEL;
    const prompt = message.trim();

    // Call Groq API
    const response = await callGroqModel(selectedModel, prompt);

    res.json({
      success: true,
      message: response,
      model: selectedModel,
    });
  } catch (error) {
    console.error('Error in chat route:', error);
    res.status(500).json({
      error: error.message || 'An error occurred while processing your request',
    });
  }
});

/**
 * GET /api/chat/models
 * Get list of available models
 */
router.get('/models', (req, res) => {
  try {
    const models = getAvailableModels();
    res.json({
      success: true,
      models,
    });
  } catch (error) {
    console.error('Error getting models:', error);
    res.status(500).json({
      error: 'Failed to retrieve available models',
    });
  }
});

export default router;

