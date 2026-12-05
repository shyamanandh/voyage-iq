# VoyageIQ 🌍✈️

**An AI travel-planning assistant.** Ask for a trip plan, hotels, places to visit or the weather.
An AI agent calls live weather and places APIs and answers in a chat interface.
Costs are shown in Indian Rupees (₹), with USD for trips abroad.

**Live demo:** https://voyage-iq-5xpz.onrender.com
*(free hosting: the first load after a quiet period can take ~1 minute while the server wakes up)*

---

## Features

- 🤖 **AI agent** (LangGraph + Google Gemini) that decides which tools to call
- 🌦️ **Live weather** via OpenWeatherMap
- 🏨 **Hotels, restaurants, attractions, activities** via Geoapify
- 💰 **Budget checks**: totals are calculated and kept within your budget
- 🧠 **Conversation memory**: follow-up questions keep the context
- ⚡ **Streaming steps**: see which tool the agent is using while it works
- 🎨 **Modern UI**: React + Tailwind, world-map home page, Home / New chat navigation

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, lucide-react, react-markdown |
| Backend | FastAPI, LangGraph, LangChain, Google Gemini (`gemini-2.5-flash`) |
| Data / APIs | OpenWeatherMap, Geoapify, SQLite (conversation memory) |
| Deployment | Docker (single image), Render |

## Project structure

```
voyage-iq/
├── backend/
│   ├── api.py                      # FastAPI app: /api/chat, /api/chat/stream, /api/health + serves the UI
│   ├── requirements.txt
│   ├── .env.example                # copy to .env and add your API keys
│   └── travel_planner/
│       ├── agent/agent_workflow.py # LangGraph agent (LLM ⇄ tools loop, memory)
│       ├── tools/                  # weather, places, calculator, budget validator, formatter
│       ├── prompts/                # system prompt (behaviour, currency, budget rules)
│       ├── core/validators.py      # input / output validation
│       ├── config/config.yaml      # model settings
│       └── utils/                  # model loader, config loader, logger, retry decorator
├── frontend/
│   ├── public/world-map.jpg        # home page background
│   └── src/
│       ├── App.jsx                 # page switching (home ⇄ chat) and streaming API calls
│       └── components/             # Hero, HeroScene, ChatMessage, ChatInput, ThinkingSteps
├── Dockerfile                      # builds the frontend, then runs the API serving it
├── render.yaml                     # Render deployment blueprint
└── README.md
```

## How it works

```
Browser (React) ──POST /api/chat/stream──▶ FastAPI ──▶ LangGraph agent ──▶ Gemini
                                                            │
                                                            ├─▶ get_weather        (OpenWeatherMap)
                                                            ├─▶ search_* places     (Geoapify)
                                                            └─▶ calculator / validate_budget
```

In production, one Docker container serves both the API and the built React app from the same URL.

## Run locally

**Prerequisites:** Python 3.10+, Node.js 18+, and API keys for
[Google Gemini](https://aistudio.google.com/app/apikey),
[Geoapify](https://www.geoapify.com/) and
[OpenWeatherMap](https://openweathermap.org/api).

### 1. Backend (terminal 1)

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows  (macOS/Linux: source venv/bin/activate)
pip install -r requirements.txt
cp .env.example .env           # then put your API keys in .env
uvicorn api:app --reload --port 8000
```

### 2. Frontend (terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000**. The dev server forwards `/api` calls to the backend on port 8000.

### Or run everything with Docker

```bash
docker build -t voyage-iq .
docker run --env-file backend/.env -p 8000:8000 voyage-iq
```

Open **http://localhost:8000**.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | ✅ | Google Gemini LLM |
| `GEOAPIFY_API_KEY` | ✅ | Hotels, restaurants, attractions, activities |
| `OPEN_WEATHER_API_KEY` | ✅ | Live weather |
| `ALLOWED_ORIGINS` | – | CORS origins, only needed when the frontend runs on a different URL (local dev) |
| `VITE_GREETING_NAME` | – | Name in the home page greeting (default: "Traveler") |

## Deploy to Render

1. Push this repository to GitHub.
2. On Render, create a **Web Service** from the repo (or **New → Blueprint**, which uses `render.yaml`):
   - Runtime: **Docker**, Root directory: *(empty)*
   - **Region: Oregon (US)**, because the Gemini API rejects requests from some server regions
   - Health check path: `/api/health`
3. Add `GEMINI_API_KEY`, `GEOAPIFY_API_KEY`, `OPEN_WEATHER_API_KEY` as environment variables.
4. Deploy. Every `git push` to `main` redeploys automatically (~3–5 min).

> On the free plan the service sleeps when idle and its disk resets on each deploy,
> so saved conversation memory is cleared after a redeploy.

## API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/chat` | `{ "message", "session_id" }` → complete reply |
| `POST` | `/api/chat/stream` | Same input, Server-Sent Events with tool steps and the final reply |
