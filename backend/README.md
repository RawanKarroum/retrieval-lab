# Retrieval Lab Backend

FastAPI service for the Retrieval Lab project.

## Setup

```bash
cd backend
uv sync
```

## Run

```bash
uv run uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs  
Health: http://localhost:8000/api/health

Copy `.env.example` to `.env` to override CORS origins or other settings.
