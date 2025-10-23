# AI-Powered Blogging Platform (MERN + OpenAI)

This repository contains a full-stack MERN (MongoDB, Express, React, Node.js) blogging platform with AI content suggestions powered by OpenAI.

Folders:
- `backend/` - Express API, MongoDB models, auth, and OpenAI integration
- `frontend/` - Vite + React app styled with Tailwind CSS

Quick start (Windows PowerShell):

1. Backend

```powershell
cd "C:\Varshini\AI BLogging\ai-blog\backend"
npm install
# create .env from .env.example and fill values
npm run dev
```

2. Frontend

```powershell
cd "C:\Varshini\AI BLogging\ai-blog\frontend"
npm install
# create .env from .env.example if you want to override API URL
npm run dev
```

By default the backend listens on port 5000 and the frontend on 3000. Make sure MongoDB and an OpenAI key are configured in the backend `.env`.
