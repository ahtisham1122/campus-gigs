# CampusGigs Module 2 — Core Logic & Data

MERN-02 · Zynvex Solutions, Batch 6 · Ahtisham Ahmed · Internship ID ZYNVEX-CERT-2336

Module 2 connects the existing Tailwind interface to Express and MongoDB. Students can register, log in, restore a session after refreshing, and log out. Signed-in students can view public profiles and edit their own profile and skill tags. The dashboard shows their gigs, proposal counts, and sent proposals. The gig pages support browsing, basic search and sorting, posting, editing, deleting, bidding, reviewing, accepting, and withdrawing.

## Module objectives

- Replace the Module 1 sample screens with live account, profile, gig, and proposal data.
- Enforce authentication and ownership in the API so a browser cannot bypass the workflow rules.
- Protect the relationships between gigs and proposals when students act on the same gig at the same time.

## Backend development

Express routes validate allowed fields and pass them to controllers. Mongoose models store accounts, gigs, and proposals in MongoDB. The API trims skill tags, removes trailing commas and duplicate tags, and returns status codes and messages the frontend can display.

A user can post multiple gigs and submit multiple proposals. Each gig has one owner. A proposal references one gig and one freelancer, with a unique index on that pair. A gig records the winning proposal and hired freelancer after acceptance.

## Frontend development and API integration

React Router separates public and authenticated pages. The React auth provider restores the session with the current-account endpoint, and the shared Axios client sends the Bearer token. Browse, detail, dashboard, and profile pages read from the API with loading and error states. Forms send validated numeric budgets and bids, and the shared formatter displays them in PKR. The existing responsive Tailwind layout supports desktop and mobile navigation.

## Run locally

Use Node.js 22.12 or newer and a MongoDB Atlas cluster or local replica set. A MongoDB replica set or sharded cluster is required for the proposal and deletion transactions.

Keep existing `.env` files. If one is missing, copy its `.env.example`. Set `PORT=5001`, a private `JWT_SECRET`, and a `MONGO_URI` targeting the `campusgigs` database in `server/.env`. Set `VITE_API_URL=http://localhost:5001/api` in `client/.env`.

Run the backend in PowerShell.

```powershell
Set-Location D:\campusgigs\server
npm.cmd ci
npm.cmd run dev
```

Run the frontend in a second terminal.

```powershell
Set-Location D:\campusgigs\client
npm.cmd ci
npm.cmd run dev
```

Open `http://localhost:5173`. The health check at `http://localhost:5001/api/health` should return `{"status":"ok"}`. Run `npm.cmd run build` and `npm.cmd run lint` from the client directory to check the frontend.

## API reference

All paths begin with `/api`. Send `Authorization: Bearer <token>` on authenticated requests.

Send budgets and bids as numeric PKR amounts. For example, `15000` in an API request appears as **Rs. 15,000** in the app. The frontend formats amounts using the `en-PK` locale.

| Method | Path | Access | Success |
| --- | --- | --- | --- |
| GET | `/health` | Anyone | 200 with `status` |
| POST | `/auth/register` | Anyone | 201 with `token` and `user` |
| POST | `/auth/login` | Anyone | 200 with `token` and `user` |
| GET | `/auth/me` | Signed in | 200 with own `user` |
| GET | `/users/:id` | Signed in | 200 with public `user` |
| PUT | `/users/me` | Signed in | 200 with updated `user` |
| GET | `/gigs` | Anyone | 200 with open `gigs` |
| GET | `/gigs/mine` | Signed in | 200 with own `gigs` and proposal counts |
| GET | `/gigs/:id` | Anyone | 200 with `gig` |
| POST | `/gigs` | Signed in | 201 with created `gig` |
| PUT | `/gigs/:id` | Owner of an open gig | 200 with updated `gig` |
| DELETE | `/gigs/:id` | Owner of an open gig | 200 with a confirmation message |
| POST | `/gigs/:id/proposals` | Signed-in student bidding on another student's open gig | 201 with `proposal` |
| GET | `/gigs/:id/proposals` | Gig owner | 200 with received `proposals` |
| GET | `/proposals/mine` | Signed in | 200 with own `proposals` |
| PATCH | `/proposals/:id/accept` | Gig owner with an open gig and pending proposal | 200 with updated `gig` and `proposal` |
| PATCH | `/proposals/:id/withdraw` | Author of a pending proposal | 200 with updated `proposal` |

Errors include a `message`. Validation failures also include an `errors` array. The API uses 400 for invalid input, 401 for invalid or missing authentication, 403 for denied actions, 404 for missing resources, 409 for duplicates or status conflicts, and 500 for unexpected failures.

### Example request bodies

Registration requires name, email, university, and password. Students can enter any university name. The skills array is optional.

```json
{
  "name": "Ayesha Khan",
  "email": "demo-student@example.test",
  "university": "MUST Mirpur",
  "password": "Local-Example-Password123!",
  "skills": ["Figma"]
}
```

Login uses the registered email and password.

```json
{"email":"demo-student@example.test","password":"Local-Example-Password123!"}
```

A profile update can include any of the editable fields. An empty skills array clears the tags.

```json
{
  "name": "Ayesha Khan",
  "university": "MUST Mirpur",
  "bio": "I design posters for campus clubs.",
  "skills": [" Figma ", "Typography", "figma"]
}
```

A gig uses one of Design, Tutoring, Coding, or Other, a numeric budget, and an ISO date. An update may send only the changed fields, such as `{"budget":950}`.

```json
{
  "title": "Design a campus club poster",
  "description": "Create an original A3 poster for our upcoming campus club event.",
  "category": "Design",
  "budget": 900,
  "deadline": "2030-12-24",
  "skills": ["Figma", "Typography"]
}
```

A proposal uses a numeric bid, a whole number of delivery days from 1 to 90, and a cover letter of 20–1,500 characters.

```json
{
  "bidAmount": 850,
  "deliveryDays": 3,
  "coverLetter": "I can share two poster drafts and deliver the final design within three days."
}
```

GET, DELETE, acceptance, and withdrawal use no request body.

## Manual Postman walkthrough

1. Import [CampusGigs_Module_2.postman_collection.json](CampusGigs_Module_2.postman_collection.json). Its `baseUrl` defaults to `http://localhost:5001/api`. Use a development database and disposable accounts and gigs.
2. Send **Register Owner** and **Register Freelancer**. Each request generates a unique test email for its role. Send both login requests and **Get current account**. The scripts fill `ownerToken`, `freelancerToken`, and their user IDs. The generic `token` and `userId` belong to the last account saved.
3. Verify duplicate registration by copying the registration request, disabling its pre-request script, and sending the saved email again. Expect 409. An incorrect login password or a missing Bearer token on an authenticated request should return 401.
4. Send **Update own profile** as the freelancer. Use **Get public profile** with the relevant `userId`. Check that duplicate skills and trailing commas are removed and the public response omits email. A rating field sent to the update endpoint leaves the rating at its existing value.
5. Send **Create gig** as the owner. It saves `gigId`. Browse, view, and edit that gig. Test ownership by trying the edit with the freelancer's token and expecting 403.
6. Send **Submit proposal** as the freelancer. It saves `proposalId`. A second submission as the same freelancer should return 409. Switching the request to the owner token should return 403. Check the received proposals as the owner and sent proposals as the freelancer.
7. Send **Accept pending proposal** as the owner. The selected proposal becomes `Accepted`, and the gig becomes `In Progress`. Other pending bids become `Rejected`, and previously withdrawn bids stay `Withdrawn`. You can test this by creating extra freelancer accounts and submitting their bids before accepting.
8. Create a second gig and submit a proposal to it. Use **Withdraw pending proposal** as the freelancer. Verify `Withdrawn` in both sent and received proposals. Repeat the withdrawal with the freelancer token to check for 409. Use the owner token to check for 403.
9. Delete the disposable second gig while it is still open. A request for its details should now return 404, and its proposals should be gone. The collection replaces the current IDs when you create each gig and proposal, so send requests in the order above.

## Verification results

Submission checks on December 13, 2026 used temporary accounts and gigs on an isolated local MongoDB replica set.

| Check | Observed result |
| --- | --- |
| Frontend production build and lint | Vite build and oxlint passed. |
| Backend and dependencies | JavaScript syntax, entry-point imports, installed dependency checks, startup on port 5001, and the health endpoint passed. |
| Authentication and profiles | Registration, duplicate email handling, login, JWT verification, bcrypt storage, free-text university names, protected profile access, and skill cleanup passed. |
| Gigs | Public browsing and detail, validation, owner creation and editing, unauthorized rejection, and deletion with proposal cleanup passed. |
| Proposal withdrawal | A pending bid moved to Withdrawn in the browser and appeared in both the freelancer and owner views. The API returned 401 without a token, 403 for another account, and 409 for repeated withdrawal or an accepted proposal. |
| Proposal acceptance | Concurrent acceptance attempts produced one success and one 409. The gig moved to In Progress, other pending bids became Rejected, and the withdrawn bid stayed Withdrawn. Duplicate and self-bids were rejected. |
| Browser integration | Headless Chrome verified signup, login, protected routes, refresh persistence, logout, skill tags, PKR display, and navigation at a mobile viewport. The first run exposed a logout redirect race from the dashboard. The same flow passed after the fix. |
| Postman collection | The JSON, request bodies, Bearer variables, and scripts were checked locally. The collection covers all 16 Module 2 endpoints plus health. |

Neither package declares a standalone npm test script. The Postman desktop import and checks against a live Atlas database were outside this verification run.

## How it works

**JWT authentication.** Registration trims and lowercases the email and hashes the password with bcrypt. Login reads the stored hash and compares it with the submitted password. The server signs a JWT with the user ID as its subject and a seven-day expiry. React's auth provider restores the current account on refresh. Axios attaches the token to API requests and clears the local session on an authenticated 401. Logout clears the browser's token. A copied token can still be used before expiry.

**Ownership.** Middleware loads the caller from the verified token. The API compares the caller's ID with the gig's `postedBy` or the proposal's `freelancer`. Each endpoint accepts an explicit list of editable fields. That keeps identity, status, and ratings under server control.

**Proposal acceptance.** One transaction checks that the requester owns the gig and that the proposal is pending. It claims an open gig with no accepted proposal, sets the hired freelancer and accepted proposal, updates the selected proposal, and rejects the other pending proposals. The database either commits the whole group of writes or rolls it back. Submission and deletion also write to the gig inside a transaction. If they overlap, the database can retry a conflicting write against the latest gig state, which prevents orphaned proposals.

## Files created

| Path | Purpose |
| --- | --- |
| `server/controllers/authController.js` | Register users, sign in, and return the account |
| `server/controllers/userController.js` | Public profile reads and own profile updates |
| `server/controllers/gigController.js` | Gig queries, CRUD, and owner proposal counts |
| `server/controllers/proposalController.js` | Proposals and transactional acceptance |
| `server/middleware/authMiddleware.js` | Bearer JWT verification and user lookup |
| `server/middleware/errorMiddleware.js` | Consistent API errors |
| `server/middleware/validate.js` | Validation, editable field allowlists, and skill cleanup |
| `server/routes/authRoutes.js` | Auth routes and validation |
| `server/routes/userRoutes.js` | Profile routes |
| `server/routes/gigRoutes.js` | Gig and nested proposal routes |
| `server/routes/proposalRoutes.js` | Sent proposals, acceptance, and withdrawal routes |
| `server/utils/generateToken.js` | Sign seven-day JWTs |
| `server/utils/gigOwnership.js` | Load gigs and enforce ownership |
| `server/utils/httpError.js` | Attach status codes to expected application errors |
| `server/utils/userView.js` | Pick safe fields for profiles and account responses |
| `client/src/components/Feedback.jsx` | Shared loading and error messages |
| `client/src/components/ProtectedRoute.jsx` | Enforce frontend sign-in and restore the requested destination |
| `client/src/components/SkillEditor.jsx` | Add and remove skill tags |
| `client/src/context/AuthContext.js` | Auth context and hook |
| `client/src/context/AuthProvider.jsx` | Registration, login, logout, and restoration |
| `client/src/hooks/useApiData.js` | Load, reload, and cancel API reads |
| `client/src/pages/GigForm.jsx` | Shared create and edit gig form |
| `client/src/utils/format.js` | Format live dates and budgets |
| `CampusGigs_Module_2.postman_collection.json` | Importable API requests and test variables |
| `MODULE_2_GUIDE.md` | Setup, API, and evaluation reference |

## Files modified

| Path | Purpose |
| --- | --- |
| `.gitignore` | Exclude local environment, temporary, build, and log files |
| `server/.env.example` | Document placeholder backend configuration |
| `server/config/db.js` | Connect to MongoDB and let the entry point handle startup failures |
| `server/server.js` | Mount Module 2 routes and wait for indexes before listening |
| `server/models/User.js` | Localize the example used in the email normalization comment |
| `server/package.json` | Declare authentication and validation dependencies |
| `server/package-lock.json` | Lock the backend dependency tree |
| `client/.env.example` | Document the port 5001 API URL |
| `client/index.html` | Set the document language to Pakistani English |
| `client/src/main.jsx` | Mount the auth provider |
| `client/src/App.jsx` | Add protected pages and gig form routes |
| `client/src/services/api.js` | Attach JWTs and handle expired sessions |
| `client/src/components/Navbar.jsx` | Show links appropriate to the current account |
| `client/src/components/GigCard.jsx` | Format API-backed data |
| `client/src/data/dummyData.js` | Localize the Module 1 fixtures and reuse shared formatting |
| `client/src/pages/Register.jsx` | Submit new accounts |
| `client/src/pages/Login.jsx` | Authenticate and return to the intended page |
| `client/src/pages/BrowseGigs.jsx` | Load open gigs and wire the basic browsing controls |
| `client/src/pages/GigDetail.jsx` | Display gig information and run proposal and owner actions |
| `client/src/pages/Dashboard.jsx` | Show owned gigs and proposals and allow withdrawal |
| `client/src/pages/Profile.jsx` | Display and edit API-backed profiles |
| `README.md` | Document the internship, architecture, API, setup, and module progress |

## Known limitations

- Gig completion and cancellation, review submission, and release work are planned for later modules.
- Browse search, filtering, and sorting run on the open gigs loaded by the client.
- MongoDB transactions require a replica set or sharded cluster.
- Logout clears the browser's token. There is no server-side token revocation in Module 2.

## Internship evaluation questions

| Question | Simple answer |
| --- | --- |
| Why use bcrypt? | It stores a one-way hash and provides a way to check a supplied password against it. |
| Why explicitly select the password during login? | The model hides the hash by default. Login needs access for the bcrypt comparison. |
| What is a JWT? | Signed data containing claims such as the user ID and expiry. The server checks its signature before trusting those claims. |
| What do 401 and 403 mean? | 401 means authentication is missing or invalid. 403 means the authenticated caller lacks permission. |
| How do you stop duplicate proposals? | MongoDB uses a unique compound index on the gig and freelancer IDs. |
| Why use a transaction for acceptance? | The gig and proposal changes must succeed or roll back together. |
| What happens if two proposals are accepted simultaneously? | The first transaction that claims the open gig can commit. The other fails once that gig is no longer open. |
| Why use React Context for auth? | The navbar, protected routes, and pages can read the same authenticated account. |
| Can a user change their rating? | The profile endpoint only accepts name, university, bio, and skills. |
