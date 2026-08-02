# 🔗 URL Shortener

A full-stack URL shortener — paste a long link, get a short one that redirects.
Built with a **Next.js** frontend and an **Express + MongoDB** backend.

## Features

- Shorten any URL through a clean, minimal web UI
- One-click **copy** of the generated short link
- Short links **redirect** to the original (HTTP 302) and record visit timestamps
- Forgiving input — `example.com` is auto-normalized to `https://example.com`
- No CORS headaches: the frontend calls its own API route, which talks to the backend server-side

## Tech stack

| Layer     | Tech                                             |
| --------- | ------------------------------------------------ |
| Frontend  | Next.js 15 (App Router), React 19                |
| Backend   | Node.js, Express 5                               |
| Database  | MongoDB with Mongoose                            |
| Short IDs | nanoid                                           |

## Project structure

```
url-shortener/
├── index.js            # Express app entry
├── connect.js          # MongoDB connection
├── routes/url.js       # POST /url  ·  GET /url/:shortId
├── controllers/url.js  # create + redirect handlers
├── models/url.js       # Mongoose schema
└── frontend/           # Next.js app
    └── app/
        ├── page.js             # the UI
        └── api/shorten/route.js # server-side proxy to the backend
```

## Getting started

**Prerequisites:** Node.js 18+, and a local MongoDB running on `mongodb://localhost:27017`.

**1. Backend**

```bash
npm install
npm start          # starts on http://localhost:8001
```

**2. Frontend** (in a second terminal)

```bash
cd frontend
npm install
npm run dev        # starts on http://localhost:3000
```

Open **http://localhost:3000**, paste a URL, and hit **Shorten**.

## API

| Method | Route            | Body               | Response                 |
| ------ | ---------------- | ------------------ | ------------------------ |
| `POST` | `/url`           | `{ "URL": "..." }` | `{ "id": "shortId" }`    |
| `GET`  | `/url/:shortId`  | —                  | `302` redirect to origin |

## Configuration

When deploying, point the frontend at your hosted backend by setting these in
`frontend/.env.local`:

```
BACKEND_URL=https://your-backend.example.com
NEXT_PUBLIC_BACKEND_URL=https://your-backend.example.com
```
