# Huddle

Lightweight team messaging for small remote teams.
AltSchool Tinyuka 2025, Agile Practicum, Group 1.

## Sprint 1 scope

Authentication and channel messaging only. Everything else stays in the
product backlog.

Success test: a new user registers, logs in, opens a channel, sends a
message, and a second user sees it.

## Repository structure

    backend/    Node.js + Express + TypeScript API
    frontend/   React client

Work in your own folder. Pull before you push.

## Stack

- Backend: Node.js, Express, TypeScript, single service
- Database: MongoDB Atlas
- Auth: JWT bearer token in the Authorization header
- Messages: polling, not WebSockets
- Hosting: Render, one service per folder

## Getting started

    git clone https://github.com/uluchukwu/huddle.git
    cd huddle
    cp .env.example .env

Fill in the values in .env. Ask cloud for MONGO_URI and JWT_SECRET.
Never commit .env.

## API

Base path is /api. All routes except register and login require:

    Authorization: Bearer <token>

## Environments

- Backend: https://huddle-k0mq.onrender.com
- Frontend: https://huddle-group1-frontend.onrender.com
- Health check: https://huddle-k0mq.onrender.com/api/health
- Status page: https://stats.uptimerobot.com/Tdt9a3BQNE

The frontend deploys automatically from `main` with
`VITE_API_BASE_URL=https://huddle-k0mq.onrender.com/api`.
Render rewrites client-side routes to `/index.html` for SPA navigation.

### Backend deployment

The existing Render Web Service deploys the `backend` directory from `main`:

    Build command: npm ci && npm run build
    Start command: npm start

Configure these required variables in Render, never in Git or Trello:

- `MONGO_URI`: the existing sprint database connection string
- `JWT_SECRET`: a strong signing secret
- `JWT_EXPIRES_IN`: the token lifetime, for example `72h`
- `ALLOWED_ORIGINS`: comma-separated browser origins

The production origin allowlist is:

    http://localhost:5173,https://huddle-group1-frontend.onrender.com

Keep the current `MONGO_URI` for Sprint 1. Database ownership must be resolved
separately before any migration to another Atlas cluster.
