# Mini AI Chatbot

A small, beginner-friendly AI chatbot built with React, FastAPI, and Google's Gemini API.

## Features

- Clean responsive chat interface
- User and AI message bubbles
- Multi-message conversation history
- Loading indicator
- Enter-to-send
- Clear chat
- Friendly error handling
- FastAPI `/chat` endpoint
- FastAPI `/health` endpoint
- Gemini API key kept on the backend

## Tech Stack

- React.js
- Vite
- JavaScript
- CSS
- Python 3
- FastAPI
- Uvicorn
- python-dotenv
- Google GenAI Python SDK

## Free API

This project uses the **Gemini API free tier**. Google currently provides a free tier for selected Gemini models, subject to usage/rate limits. Check Google's current pricing and rate-limit pages before heavy use.

## Project Structure

```text
mini-ai-chatbot/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── Message.jsx
│   │   │   └── InputBox.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .gitignore
├── .gitignore
└── README.md
```

## Prerequisites

Install:

- Python 3.10+
- Node.js 18+
- npm
- A Gemini API key

## Get a Gemini API Key

Create a key using Google AI Studio. The API key should only be stored in the backend `.env` file.

Do not put the key in React code or commit it to GitHub.

## Backend Setup

Open a terminal:

```bash
cd backend
python -m venv venv
```

### macOS / Linux

```bash
source venv/bin/activate
```

### Windows PowerShell

```powershell
venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create your environment file.

### macOS / Linux

```bash
cp .env.example .env
```

### Windows

```powershell
copy .env.example .env
```

Open `backend/.env` and add your key:

```text
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash
```

If the model name changes or is unavailable for your account, replace `GEMINI_MODEL` with a currently supported free-tier Gemini model.

Start the backend:

```bash
uvicorn main:app --reload
```

The API runs at:

```text
http://127.0.0.1:8000
```

Check:

```text
http://127.0.0.1:8000/health
```

Expected response:

```json
{
  "status": "ok"
}
```

## Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL, normally:

```text
http://localhost:5173
```

## How It Works

```text
User
  ↓
React Chat UI
  ↓
POST /chat
  ↓
FastAPI
  ↓
Gemini API
  ↓
AI response
  ↓
React Chat UI
```

The Gemini API key stays on the backend.

## API Example

### POST /chat

```json
{
  "message": "What is Python?",
  "history": [
    {
      "role": "user",
      "content": "What is Python?"
    }
  ]
}
```

Response:

```json
{
  "response": "Python is a high-level programming language..."
}
```

### GET /health

```json
{
  "status": "ok"
}
```

## Common Errors

### Could not connect to backend

Make sure the backend is running:

```bash
cd backend
uvicorn main:app --reload
```

### Gemini API key error

Check that:

```text
backend/.env
```

exists and contains:

```text
GEMINI_API_KEY=...
```

### Model unavailable

Update `GEMINI_MODEL` in `backend/.env` to a currently supported Gemini model available on the free tier for your account.

### Rate limit reached

The free tier has usage limits. Wait for the quota to reset or reduce the number/size of requests.

## Push to GitHub

From the project root:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Never commit `backend/.env`.

## Future Improvements

- Markdown rendering
- Streaming responses
- Dark mode
- Chat export
- Authentication
- Database-backed conversations
- RAG
- File uploads

## License

For learning and portfolio use.
