# CampusGigs – Student Micro-Job Board

## Project Overview

CampusGigs is a marketplace for university students to post short freelance jobs, submit proposals on classmates' gigs, and hire students for design, tutoring, coding, and other campus work. Students use their dashboard to track gigs they posted and proposals they sent.

Budgets and bids are in Pakistani rupees (PKR) and appear as **Rs. 15,000** using the `en-PK` locale. Registration accepts any university name. The sample data includes MUST Mirpur, NUST, FAST-NUCES, COMSATS, and LUMS.

## Internship Information

| Field | Details |
| --- | --- |
| Developer | Ahtisham Ahmed |
| Internship ID | ZYNVEX-CERT-2336 |
| Organization | Zynvex Solutions |
| Batch | 6 |
| Track | MERN Stack Development |
| Project ID | MERN-02 |
| Module 2 submission date | December 13, 2026 |

## Development Progress

| Module | Dates | Status |
| --- | --- | --- |
| Module 1 – Foundation & UI | November 30 – December 6, 2026 | Completed |
| Module 2 – Core Logic & Data | December 7 – December 13, 2026 | Completed. Build, API, and browser checks passed. See the [verification record](MODULE_2_GUIDE.md#verification-results). |
| Module 3 – Secondary Features | December 14 – December 20, 2026 | Upcoming |
| Module 4 – Testing & Release | December 21 – December 27, 2026 | Upcoming |

## Features

### Module 1 – Foundation & UI

- Responsive React pages, shared navigation and layout, and Tailwind CSS styling.
- Express server, MongoDB connection, Mongoose models, and an API health endpoint.
- Client routing, a shared Axios client, and sample data for the initial interface.

### Module 2 – Core Logic & Data

- Account registration and sign-in with bcrypt password hashing and JWTs, browser session restoration, and sign-out.
- Authenticated profile viewing and editable names, universities, bios, and skill tags.
- Public browsing and gig details, basic search and sorting, and protected creation and management of owned open gigs.
- Proposal submission, owner review, acceptance, and freelancer withdrawal. One proposal per student per gig. Acceptance assigns the freelancer and rejects other pending proposals.
- Dashboard with owned gigs, proposal counts, and sent proposals from MongoDB.

## Technology Stack

| Layer | Tools |
| --- | --- |
| Frontend | React, React Router, Axios, Tailwind CSS, Vite |
| Backend | Node.js, Express, Mongoose, bcryptjs, jsonwebtoken, express-validator |
| Database | MongoDB Atlas. A local replica set also supports development and transaction testing. |
| Development | npm, nodemon, oxlint, Git, Postman collection |

## System Architecture

```mermaid
flowchart LR
    React["React pages and Auth Context"] --> Axios["Axios API client"]
    Axios --> Express["Express routes"]
    Express -->|Protected routes| Auth["JWT authentication middleware"]
    Auth --> Controllers["Controllers"]
    Express -->|Public routes| Controllers
    Auth -->|Load user| Mongoose["Mongoose models"]
    Controllers --> Mongoose
    Mongoose <--> Atlas["MongoDB Atlas"]
```

Express validates request fields before controllers write data. The middleware verifies the Bearer token and loads the requesting user for protected routes. Controllers enforce ownership and apply gig and proposal status rules.

## Project Folder Structure

```text
campusgigs/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/       # Navigation, cards, form fields, and skill editor
│   │   ├── context/          # Auth provider and context
│   │   ├── data/             # Static categories and Module 1 fixtures
│   │   ├── hooks/            # API loading and refresh
│   │   ├── pages/            # Auth, gigs, dashboard, profile, and landing
│   │   ├── services/         # Axios client
│   │   ├── utils/            # Date and PKR formatting
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── server/
│   ├── config/               # MongoDB connection
│   ├── controllers/          # Authentication, user, gig, and proposal actions
│   ├── middleware/           # Authentication, validation, and errors
│   ├── models/               # User, Gig, and Proposal schemas
│   ├── routes/               # API routes
│   ├── utils/                # JWT, user responses, ownership, and errors
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── .postman/                  # Postman workspace configuration
├── postman/                   # Existing health-check collection
├── CampusGigs_Module_2.postman_collection.json
├── MODULE_2_GUIDE.md
└── README.md
```

## Database Models

| Model | Important fields | Relationships |
| --- | --- | --- |
| User | Name, unique lowercase email, password hash, university, bio, skills, and rating fields | A user can post gigs and submit proposals. |
| Gig | Title, description, category, numeric PKR budget, deadline, skills, and status | `postedBy` references the owner. After hiring, `hiredFreelancer` references a user and `acceptedProposal` references the winning bid. |
| Proposal | Numeric PKR bid, delivery days, cover letter, and status | `gig` references a gig and `freelancer` references its author. A unique compound index on these fields enforces one bid per freelancer per gig. |

## Authentication Workflow

1. Registration validates the account fields, normalizes the email, hashes the password with bcryptjs, and returns a signed JWT.
2. Login compares the supplied password with the stored hash before issuing a JWT valid for seven days.
3. The auth provider stores the token in the browser. Axios sends it as `Authorization: Bearer <token>`, and `GET /api/auth/me` restores the account after a refresh.
4. Protected API routes verify the JWT and load its user. Protected React routes wait for session restoration and redirect signed-out visitors to login.
5. Logout clears the local session. A copied JWT remains valid until expiry.

## Gig and Proposal Workflow

```mermaid
flowchart TD
    Create["Create gig"] --> Open["Open gig"]
    Open --> Submit["Submit proposal"]
    Submit --> Pending["Pending proposal"]
    Pending -->|Owner accepts| Accepted["Accepted proposal"]
    Pending -->|Freelancer withdraws| Withdrawn["Withdrawn proposal"]
    Accepted --> Progress["Gig in progress"]
    Accepted --> Rejected["Other pending proposals rejected"]
```

Only the owner can edit or delete an open gig. Only the proposal author can withdraw a pending proposal. Acceptance runs in a MongoDB transaction that claims the open gig, records the hired freelancer, and updates the proposal statuses together. Completing or cancelling a gig and leaving reviews are planned follow-on workflows.

## REST API Documentation

The local API base URL is `http://localhost:5001/api`. Amounts in request and response bodies are numeric PKR values. Authenticated requests require a Bearer token.

### Health

| Method | Endpoint | Description | Authentication |
| --- | --- | --- | --- |
| GET | `/api/health` | Check that the API is running | Public |

### Authentication

| Method | Endpoint | Description | Authentication |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Create an account and return a JWT | Public |
| POST | `/api/auth/login` | Validate credentials and return a JWT | Public |
| GET | `/api/auth/me` | Return the current account | Required |

### Users

| Method | Endpoint | Description | Authentication |
| --- | --- | --- | --- |
| GET | `/api/users/:id` | View a student's public profile | Required |
| PUT | `/api/users/me` | Update your profile and skill tags | Required |

### Gigs

| Method | Endpoint | Description | Authentication |
| --- | --- | --- | --- |
| GET | `/api/gigs` | Browse open gigs | Public |
| GET | `/api/gigs/mine` | List your gigs and their proposal counts | Required |
| GET | `/api/gigs/:id` | View gig details | Public |
| POST | `/api/gigs` | Post a gig | Required |
| PUT | `/api/gigs/:id` | Edit an open gig | Gig owner |
| DELETE | `/api/gigs/:id` | Delete an open gig and its proposals | Gig owner |

### Proposals

| Method | Endpoint | Description | Authentication |
| --- | --- | --- | --- |
| POST | `/api/gigs/:id/proposals` | Bid on another student's open gig | Required |
| GET | `/api/gigs/:id/proposals` | View received proposals | Gig owner |
| GET | `/api/proposals/mine` | View your sent proposals | Required |
| PATCH | `/api/proposals/:id/accept` | Accept a pending proposal on an open gig | Gig owner |
| PATCH | `/api/proposals/:id/withdraw` | Withdraw your pending proposal | Proposal author |

## Installation and Local Setup

Use Node.js 22.12 or newer, npm, and a MongoDB Atlas database or local MongoDB replica set. Proposal submission, acceptance, and gig deletion use transactions.

Clone the repository, install the backend dependencies, and create a private environment file if needed.

```powershell
git clone https://github.com/ahtisham1122/campus-gigs.git
Set-Location campus-gigs\server
npm.cmd ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Set the connection string and JWT secret in `server/.env`, then start the backend from `campus-gigs\server`.

```powershell
npm.cmd run dev
```

In a second terminal, from the cloned `campus-gigs` directory, install and start the frontend.

```powershell
Set-Location client
npm.cmd ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm.cmd run dev
```

Open the frontend at `http://localhost:5173`. The backend runs at `http://localhost:5001`. Check `http://localhost:5001/api/health` from another terminal.

```powershell
Invoke-RestMethod http://localhost:5001/api/health
```

## Environment Variables

[`server/.env.example`](server/.env.example)

```dotenv
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

[`client/.env.example`](client/.env.example)

```dotenv
VITE_API_URL=http://localhost:5001/api
```

Keep real credentials in `server/.env`. Vite exposes `VITE_` values to the browser.

## API Testing

1. Import [CampusGigs_Module_2.postman_collection.json](CampusGigs_Module_2.postman_collection.json) into Postman and use a development database.
2. Check the health endpoint. Register and log in as both the owner and freelancer accounts. The collection saves their separate tokens and IDs.
3. As the owner, create a gig. As the freelancer, submit a proposal. Review it as the owner, then accept it.
4. Use a separate open gig and pending proposal to test withdrawal. Verify the withdrawn status in both the freelancer's sent proposals and the owner's received proposals.

See the [Module 2 guide](MODULE_2_GUIDE.md) for request bodies, negative cases, observed results, and evaluation questions.

## Security Measures

- bcryptjs hashes passwords. Account and public-profile responses omit password hashes, and public profiles also omit email addresses.
- JWT middleware verifies the signature and expiry on protected API requests.
- Express validators enforce field types and limits. Controllers use the authenticated account to check ownership. MongoDB indexes and transactions protect against duplicate bids and competing acceptances.
- Local environment files are Git-ignored. The repository includes placeholder-only examples.

## Upcoming Features

| Module | Planned work |
| --- | --- |
| Module 3 – Secondary Features | Gig completion and cancellation, student reviews and ratings, and richer search and filtering. |
| Module 4 – Testing & Release | Broader regression testing and release preparation. |

## Author

Ahtisham Ahmed. [GitHub profile](https://github.com/ahtisham1122)
