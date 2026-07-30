# Retrieval Lab

Build and compare **standard RAG** and **agentic RAG** pipelines.

## Stack

| Layer    | Tech                          |
|----------|-------------------------------|
| Backend  | FastAPI + uv                  |
| Frontend | Vue 3 + TypeScript + Vite     |

No database, Azure, or AI integrations yet — this foundation wires the frontend to the backend with CORS and a health check.

## Prerequisites

- Python 3.13+ and [uv](https://docs.astral.sh/uv/)
- Node.js 20+ and npm

## Backend

```bash
cd backend
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

- API docs: http://localhost:8000/docs
- Health: http://localhost:8000/api/health

Optional: copy `backend/.env.example` to `backend/.env` to override CORS origins.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Opens at http://localhost:5173 and calls the backend health endpoint on load.

## Verify the connection

1. Start the backend (port **8000**).
2. Start the frontend (port **5173**).
3. Open the app — you should see:

   `Connected: retrieval-lab-backend v0.1.0`

If the backend is down, the UI shows a connection error instead.
