# 🔨 KaamMitra — Setup Guide

## Folder Structure
```
kaammitra/
├── backend/          ← Node.js + Express + MongoDB API
│   ├── server.js
│   ├── .env
│   └── src/
│       ├── models/User.js
│       ├── models/Job.js
│       ├── routes/auth.js
│       ├── routes/workers.js
│       ├── routes/jobs.js
│       └── middleware/auth.js
└── frontend/         ← React + Vite UI
```

---

## ⚙️ Setup Steps

### 1. Install MongoDB
- Download from: https://www.mongodb.com/try/download/community
- Install and start the MongoDB service

### 2. Backend Setup
```bash
cd backend
npm install
# Edit .env file with your settings
npm run dev
```

Backend will run on: http://localhost:5000

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Frontend will run on: http://localhost:5173

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register worker or customer |
| POST | /api/auth/login | Login with phone + password |
| GET | /api/auth/me | Get current logged-in user |
| PUT | /api/auth/me | Update profile |

### Workers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/workers | Get all workers (with filters) |
| GET | /api/workers/:id | Get single worker profile |
| POST | /api/workers/:id/review | Add review to worker |
| PATCH | /api/workers/availability | Toggle availability |

### Jobs
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/jobs | Post a new job |
| GET | /api/jobs | Get all open jobs |
| GET | /api/jobs/my | Get my posted jobs |

---

## 🔍 Query Parameters (GET /api/workers)
- `?skill=Plumber` — filter by skill
- `?city=Jajpur` — filter by city
- `?available=true` — only available workers
- `?search=ramesh` — search by name/skill
- `?minRate=100&maxRate=500` — filter by rate

---

## 🚀 Deploy for Free
1. **Backend**: Railway.app or Render.com (free tier)
2. **Frontend**: Vercel.com (free)
3. **Database**: MongoDB Atlas (free 512MB)

All three are completely FREE to start!

---

## 📱 Environment Variables (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/kaammitra
JWT_SECRET=your_secret_key_here
CLIENT_URL=http://localhost:5173
```

---

Built with ❤️ for Jajpur, Odisha 🇮🇳
