import Groq from 'groq-sdk';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

/**
 * Initialize Groq client
 * @returns {Groq} - Groq SDK client instance
 */
function getGroqClient() {
  const GROQ_API_KEY = process.env.GROQ_API_KEY?.trim();
  
  if (!GROQ_API_KEY || GROQ_API_KEY === '') {
    throw new Error(
      'GROQ_API_KEY is not set in environment variables. ' +
      'Please ensure your .env file in the server directory contains: GROQ_API_KEY=your_api_key_here'
    );
  }
  
  return new Groq({
    apiKey: GROQ_API_KEY,
  });
}

/**
 * Call Groq API with specified model
 * @param {string} model - Model name (e.g., 'llama-3.1-8b-instant')
 * @param {string} prompt - User input prompt
 * @returns {Promise<string>} - AI generated response
 */
export async function callGroqModel(model, prompt) {
  try {
    const groq = getGroqClient();
    
    console.log(`Calling Groq API with model: ${model}`);
    console.log(`Prompt: ${prompt.substring(0, 100)}...`);
    
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: model,
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 1,
      stream: false,
    });
    
    const response = completion.choices[0]?.message?.content;
    
    if (!response) {
      throw new Error('No response generated from Groq API');
    }
    
    console.log(`Groq API response received (${response.length} characters)`);
    return response.trim();
  } catch (error) {
    console.error('Groq API Error:', error);
    
    if (error.message && error.message.includes('GROQ_API_KEY')) {
      throw error;
    }
    
    if (error.response) {
      const status = error.response?.status || error.status;
      const errorMessage = error.response?.data?.error?.message || error.message;
      
      if (status === 401) {
        throw new Error('Invalid API key. Please check your GROQ_API_KEY.');
      }
      if (status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      }
      if (status === 404) {
        throw new Error(`Model "${model}" not found. Please verify the model name is correct.`);
      }
      
      throw new Error(errorMessage || `Groq API Error: ${status}`);
    }
    
    throw new Error(error.message || 'An error occurred while calling Groq API');
  }
}

/**
 * Get available Groq models
 * @returns {Array<{name: string, displayName: string, description: string}>}
 */
export function getAvailableModels() {
  return [
    {
      name: 'llama-3.1-8b-instant',
      displayName: 'Llama 3.1 8B Instant',
      description: 'Fast, efficient 8B parameter model (Recommended)',
    },
    {
      name: 'llama-3.1-70b-versatile',
      displayName: 'Llama 3.1 70B Versatile',
      description: 'Powerful 70B parameter model for complex tasks',
    },
    {
      name: 'mixtral-8x7b-32768',
      displayName: 'Mixtral 8x7B',
      description: 'High-quality mixture of experts model',
    },
    {
      name: 'gemma-7b-it',
      displayName: 'Gemma 7B IT',
      description: 'Google\'s Gemma 7B instruction-tuned model',
    },
  ];
}

