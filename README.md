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

The frontend deploys automatically from `main` with
`VITE_API_BASE_URL=https://huddle-k0mq.onrender.com/api`.
Render rewrites client-side routes to `/index.html` for SPA navigation.
