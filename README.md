# Ask-AI - AI Chat Application (Groq API / Llama 3)

A full-stack MERN web application that allows users to ask questions and receive AI-generated answers using the **Groq API** for ultra-fast Llama 3 inference.

## 🚀 Features

- **Ultra-fast responses** - Sub-100ms latency with Groq's inference engine
- Simple chat-like interface
- Multiple AI model selection (Llama 3.1, Mixtral, Gemma)
- Environment variable support for API keys
- Clean UI using Tailwind CSS
- Scalable MERN architecture

## 📦 Tech Stack

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **API:** Groq API (Llama 3)
- **Database:** MongoDB (optional for future enhancements)

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Groq account (free)

### 1. Get Groq API Key

1. Visit [Groq Console](https://console.groq.com)
2. Create an account (free)
3. Navigate to **API Keys** section
4. Create a new API key
5. Copy the key

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
PORT=5000
GROQ_API_KEY=your_groq_api_key_here
```

Start the backend server:

```bash
npm start
# or for development with auto-reload
npm run dev
```

The server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd client
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. Access the Application

Open your browser and navigate to `http://localhost:3000`

## 🎯 Available Models

The application supports these Groq models:

- **llama-3.1-8b-instant** - Fast, efficient 8B parameter model (Recommended - Default)
- **llama-3.1-70b-versatile** - Powerful 70B parameter model for complex tasks
- **mixtral-8x7b-32768** - High-quality mixture of experts model
- **gemma-7b-it** - Google's Gemma 7B instruction-tuned model

You can select different models from the dropdown in the chat interface.

## 📁 Project Structure

```
ask-ai/
├── server/
│   ├── index.js              # Express server setup
│   ├── routes/
│   │   └── chat.js           # Chat API routes
│   ├── utils/
│   │   └── groqClient.js     # Groq API client
│   ├── package.json
│   └── .env                  # Environment variables (create this)
│
└── client/
    ├── src/
    │   ├── App.jsx           # Main App component
    │   ├── main.jsx          # React entry point
    │   ├── components/
    │   │   ├── ChatWindow.jsx    # Main chat interface
    │   │   └── MessageBubble.jsx # Message display component
    │   └── api/
    │       └── api.js        # API client functions
    ├── index.html
    ├── tailwind.config.cjs
    ├── src/index.css
    ├── vite.config.js
    └── package.json
```

## 🔧 Environment Variables

### Backend (.env)

- `PORT` - Server port (default: 5000)
- `GROQ_API_KEY` - Your Groq API token (get from [console.groq.com](https://console.groq.com/keys))

### Frontend (optional)

Create a `.env` file in the `client` directory for custom API URL:

```env
VITE_API_URL=http://localhost:5000/api
```

## 🚨 Troubleshooting

### "Invalid API Key" Error

Make sure your `GROQ_API_KEY` in the `.env` file is correct and active.

### "Model not found" Error

Verify the model name is correct. Available models are listed in the dropdown.

### Connection Issues

- Ensure the backend server is running on port 5000
- Check that the frontend proxy is configured correctly in `vite.config.js`
- Verify CORS is enabled on the backend

### Rate Limit Errors

Groq has generous free tier limits. If you hit rate limits, wait a moment and try again.

## ⚡ Why Groq?

- **Extremely Fast** - Sub-100ms response times
- **Free Tier** - Generous usage limits for free accounts
- **Multiple Models** - Access to Llama 3.1, Mixtral, Gemma
- **Reliable** - Consistent uptime and performance

## 🎨 Customization

### Change Default Model

Edit `server/routes/chat.js` and change the `DEFAULT_MODEL` constant.

### Add More Models

Edit `server/utils/groqClient.js` and add to the `getAvailableModels()` function.

### Styling

The app uses Tailwind CSS. Customize colors and styles in:
- `client/tailwind.config.cjs` - Tailwind configuration
- `client/src/index.css` - Custom CSS classes

## 📝 Future Enhancements

- [ ] User authentication
- [ ] Conversation history (MongoDB)
- [ ] Voice input
- [ ] UI animations
- [ ] Dark mode
- [ ] Export chat history

## 📄 License

ISC

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 🔗 Links

- [Groq Console](https://console.groq.com)
- [Groq Documentation](https://console.groq.com/docs)
- [Groq Models](https://console.groq.com/docs/models)
