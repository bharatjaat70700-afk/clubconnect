# ClubConnect

An event and community platform for campus clubs. Students discover events, reserve seats, track participation and verify certificates. Club heads manage their community, events and attendance; admins oversee the platform.

## Stack

- React, Vite, React Router and Context API
- Express, MongoDB/Mongoose, bcrypt and JWT access/refresh tokens
- `crypto`-generated certificate codes with a public verification endpoint
- Role based access control for students, club heads and admins

## Run locally

1. Install Node.js 20+ and MongoDB (local or Atlas).
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET`. Create `frontend/.env.local` with `VITE_API_URL=http://localhost:5000` to use the API.
3. Run `npm install`, `npm run seed -w backend` once to add sample clubs and events, then `npm run dev` from the repository root.
4. Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The API runs on port 5000.

The project is divided into two deployable folders: `frontend/` contains the React app, and `backend/` contains the Express API. You can deploy them as separate services from the same GitHub repository.

Set `VITE_API_URL` in `frontend/.env` when the API is hosted on a different origin. For production, build the client with `npm run build -w frontend` and serve `frontend/dist`; run the API with `npm start -w backend`.

For deployment, connect the repository to Netlify (the included `netlify.toml` uses `frontend/`) and Render (the included `render.yaml` uses `backend/`). Create a MongoDB Atlas database for the hosted API, then set Render's `MONGO_URI` to its connection string and `CLIENT_URL` to the published Netlify URL. Set Netlify's `VITE_API_URL` to the Render API URL and trigger a new deploy. MongoDB installed on a personal computer is not reachable by Render, so use Atlas for the live deployment.

### Deploy each folder separately

- **Backend on Render:** create a Web Service from this repository with root directory `backend`, build command `npm install`, and start command `npm start`. Add `MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `CLIENT_URL` as environment variables. `GET /api/health` is the health check.
- **Frontend on Netlify:** import the same repository. The included `netlify.toml` selects `frontend/`, runs `npm run build`, and publishes `dist`. Add `VITE_API_URL` with the deployed backend URL, then redeploy the frontend.
- After Netlify gives you its public URL, set that exact URL as Render's `CLIENT_URL` and redeploy the backend. Run `npm run seed` from the backend service shell once to add the sample clubs and events.

## Core API

Auth: `POST /api/auth/register`, `/login`, `/refresh`, `/logout`, `/me`  
Clubs: `GET /api/clubs`, `POST /api/clubs` (admin), `PATCH /api/clubs/:id` (club head/admin)  
Events: `GET /api/events`, `POST /api/events` (club head), `POST /api/events/:id/register`  
Attendance: `PATCH /api/events/:id/attendance` (club head)  
Certificates: `GET /api/certificates/mine`, `GET /api/certificates/verify/:code` (public)  
Leaderboard: `GET /api/leaderboard`

The production server expects MongoDB and secure secrets. Access tokens are short lived; refresh tokens are stored as httpOnly cookies and hashed in the database. Public certificate codes are generated with Node's cryptographic random generator.
