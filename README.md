# CampusGigs – Student Micro-Job Board

> MERN stack internship project · **MERN-02**

CampusGigs is a marketplace where students post short gigs (design, tutoring, coding help, and more) and fellow students bid on them with proposals. A poster compares proposals, accepts one, and tracks the gig through to completion.

**Planned features:** JWT authentication, profiles with skill tags, gig posting, proposal bidding (accept/reject), gig and proposal status updates, a personal dashboard, and a REST API.

---

## Tech stack

| Layer    | Technology                                           |
| -------- | ---------------------------------------------------- |
| Frontend | React 19 (Vite), React Router, Axios, Tailwind CSS 4 |
| Backend  | Node.js, Express 5, Mongoose, dotenv, cors           |
| Database | MongoDB Atlas                                        |
| Dev      | nodemon, oxlint                                      |

---

## Folder structure

```
campusgigs/
├── .gitignore
├── README.md
├── server/                  # Express REST API
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   ├── controllers/         # Route logic (Module 2)
│   ├── middleware/          # e.g. auth middleware (Module 2)
│   ├── models/
│   │   ├── User.js
│   │   ├── Gig.js
│   │   └── Proposal.js
│   ├── routes/              # API route definitions (Module 2)
│   ├── .env.example
│   ├── package.json
│   └── server.js            # App entry point
└── client/                  # React frontend (Vite)
    ├── public/
    ├── src/
    │   ├── components/      # Navbar, Footer, Layout, GigCard, StatusBadge, SkillTag, FormInput
    │   ├── context/         # Global state, e.g. AuthContext (Module 2)
    │   ├── data/            # Dummy data for the static UI (Module 1 only)
    │   ├── pages/           # Landing, Login, Register, BrowseGigs, GigDetail, Dashboard, Profile, NotFound
    │   ├── services/
    │   │   └── api.js       # Shared Axios instance
    │   ├── App.jsx          # Route definitions
    │   ├── index.css        # Tailwind import
    │   └── main.jsx         # React entry point
    ├── .env.example
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Running locally

### Prerequisites
- Node.js 20 or newer and npm
- A MongoDB Atlas cluster and its connection string

### 1. Backend

```bash
cd server
npm install
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env
# Open server/.env and fill in MONGO_URI and JWT_SECRET
npm run dev               # starts with nodemon on http://localhost:5000
```

`npm start` runs the server without auto-reload, which is what you use in production.

Check that it works: open `http://localhost:5000/api/health` and you should see `{ "status": "ok" }`.

### 2. Frontend (in a second terminal)

```bash
cd client
npm install
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env
npm run dev               # opens on http://localhost:5173
```

---

## Environment variables

**`server/.env`**

| Variable     | Description                                  | Example                                             |
| ------------ | -------------------------------------------- | --------------------------------------------------- |
| `PORT`       | Port the API listens on                      | `5000`                                              |
| `MONGO_URI`  | MongoDB Atlas connection string              | `mongodb+srv://user:pass@cluster.mongodb.net/campusgigs` |
| `JWT_SECRET` | Secret used to sign login tokens (Module 2)  | any long random string                              |

**`client/.env`**

| Variable       | Description              | Example                     |
| -------------- | ------------------------ | --------------------------- |
| `VITE_API_URL` | Base URL of the backend  | `http://localhost:5000/api` |

> Never commit your `.env` files. They are listed in `.gitignore`.

---

## API endpoints

| Method | Endpoint      | Description  | Status    |
| ------ | ------------- | ------------ | --------- |
| GET    | `/api/health` | Health check | ✅ Live   |

---

## Module 1 status: Foundation & UI ✅

**Done**
- [x] Monorepo with `/server` and `/client`, plus a root `.gitignore`
- [x] Express server with JSON parsing, CORS, and a `GET /api/health` route
- [x] MongoDB connection via Mongoose (`config/db.js`) that logs success or failure
- [x] Mongoose models with validation:
  - **User**: unique lowercase email, skills, rating fields, and a password hidden from queries by default
  - **Gig**: category and status enums, refs to the poster, the hired freelancer and the accepted proposal
  - **Proposal**: status enum and a unique `{ gig, freelancer }` index (one bid per freelancer per gig)
- [x] React + Vite client with React Router, Axios (`services/api.js`), and Tailwind CSS v4
- [x] Shared layout with a responsive Navbar (mobile hamburger menu) and Footer
- [x] Static, responsive pages using dummy data: Landing, Login, Register, Browse Gigs, Gig Detail, Dashboard, Profile, and 404

**Not yet (coming in Module 2+)**
- [ ] Register/login with JWT and password hashing
- [ ] Auth middleware and protected routes
- [ ] Gig and proposal CRUD API
- [ ] Connecting the UI to the API, with working search and filters
