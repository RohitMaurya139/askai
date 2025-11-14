import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Send a message to the AI model
 * @param {string} message - User's message
 * @param {string} model - Optional model name
 * @returns {Promise<{success: boolean, message: string, model: string}>}
 */
export const sendMessage = async (message, model = null) => {
  try {
    const response = await api.post('/chat', { message, model });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || 'Failed to get response from server');
    }
    if (error.request) {
      throw new Error('No response from server. Please check if the server is running.');
    }
    throw error;
  }
};

/**
 * Get available models
 * @returns {Promise<{success: boolean, models: Array}>}
 */
export const getModels = async () => {
  try {
    const response = await api.get('/chat/models');
    return response.data;
  } catch (error) {
    console.error('Error fetching models:', error);
    throw error;
  }
};

export default api;

