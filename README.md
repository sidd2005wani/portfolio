# Siddesh Wani — Developer Portfolio

A dark, glassmorphic, animated portfolio built from Siddesh Wani's resume.

- **Frontend:** React (Vite), HTML, CSS, vanilla animations — no UI framework needed.
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT-protected admin routes.
- **Deployment target:** [Render](https://render.com) (frontend as a Static Site, backend
  as a Web Service) + [MongoDB Atlas](https://www.mongodb.com/atlas) for the database.

See `SRS.md` for the full requirements specification.

## Project structure

```
portfolio/
├── frontend/        React app (Vite)
│   └── src/
│       ├── components/   Navbar, Hero, About, Skills, Projects, Highlights, Contact, Footer...
│       └── data/portfolioData.js   ← all resume content lives here, edit this to update the site
└── backend/         Express API + MongoDB models
    ├── routes/contactRoutes.js   public  GET/POST  /api/contact
    ├── routes/authRoutes.js      public  POST      /api/auth/login
    └── routes/adminRoutes.js     private GET/PATCH/DELETE /api/admin/messages
```

## 1. Run locally

### Backend
```bash
cd backend
cp .env.example .env      # fill in MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm run dev                # starts on http://localhost:5000
```

### Frontend
```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000
npm install
npm run dev                 # starts on http://localhost:5173
```

Open `http://localhost:5173` — the contact form posts straight to your local API.

## 2. What's public vs. private

| Route | Method | Access |
|---|---|---|
| `/api/contact` | GET | **Public** — returns static contact/social info |
| `/api/contact` | POST | **Public** — anyone can submit the contact form (rate-limited) |
| `/api/auth/login` | POST | Public, but only useful to you — exchanges admin email/password for a JWT |
| `/api/admin/messages` | GET | **Private** — list all submitted messages (needs `Authorization: Bearer <token>`) |
| `/api/admin/messages/:id/read` | PATCH | **Private** |
| `/api/admin/messages/:id` | DELETE | **Private** |

Get a token with:
```bash
curl -X POST https://your-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"<ADMIN_EMAIL>","password":"<ADMIN_PASSWORD>"}'
```
then call private routes with `-H "Authorization: Bearer <token>"`.

## 3. Deploy on Render

### A. Database — MongoDB Atlas
1. Create a free cluster at mongodb.com/atlas.
2. Create a database user + password, and allow network access from anywhere (`0.0.0.0/0`)
   so Render can connect.
3. Copy the connection string — this is your `MONGO_URI`.

### B. Backend — Render Web Service
1. Push this repo to GitHub.
2. On Render: **New → Web Service**, connect the repo, set **Root Directory** to `backend`.
3. Build command: `npm install` · Start command: `npm start`.
4. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`,
   `CLIENT_ORIGIN` (your frontend's Render URL), `PORT` (Render sets this automatically,
   but the app falls back to 5000 if not set).
5. Deploy — note the resulting URL, e.g. `https://siddesh-portfolio-api.onrender.com`.

### C. Frontend — Render Static Site
1. On Render: **New → Static Site**, connect the repo, set **Root Directory** to `frontend`.
2. Build command: `npm install && npm run build` · Publish directory: `dist`.
3. Add environment variable `VITE_API_URL` = your backend URL from step B.
4. Deploy — Render gives you a live URL for the portfolio.
5. Go back to the backend service's `CLIENT_ORIGIN` env var and set it to this frontend
   URL, then redeploy the backend so CORS allows it.

## 4. Editing your content
All resume-derived content (name, summary, education, skills, projects, certifications,
achievements, contact links) lives in one file:
```
frontend/src/data/portfolioData.js
```
Edit that file and redeploy — no need to touch any component.
