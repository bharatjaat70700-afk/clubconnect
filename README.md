# ClubConnect

An event and community platform for campus clubs. Students discover events, reserve seats, track participation and verify certificates. Club heads manage their community, events and attendance; admins oversee the platform.

## Stack

- React, Vite, React Router and Context API
- Express, MongoDB/Mongoose, bcrypt and JWT access/refresh tokens
- `crypto`-generated certificate codes with a public verification endpoint
- Role based access control for students, club heads and admins

## Run locally

1. Install Node.js 20+ and MongoDB (local or Atlas).
2. Copy `server/.env.example` to `server/.env` and set `MONGO_URI`, `JWT_ACCESS_SECRET`, and `JWT_REFRESH_SECRET`. Create `client/.env.local` with `VITE_API_URL=http://localhost:5000` to use the API.
3. Run `npm install`, `npm run seed -w server` once to add sample clubs and events, then `npm run dev` from the repository root.
4. Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The API runs on port 5000.

Set `VITE_API_URL` in `client/.env` when the API is hosted on a different origin. For production, build the client with `npm run build` and serve `client/dist`; run the API with `npm start`.

For deployment, connect the repository to Netlify (the included `netlify.toml` configures the React app) and Render (the included `render.yaml` configures the API). Create a MongoDB Atlas database for the hosted API, then set Render's `MONGO_URI` to its connection string and `CLIENT_URL` to the published Netlify URL. Set Netlify's `VITE_API_URL` to the Render API URL and trigger a new deploy. MongoDB installed on a personal computer is not reachable by Render, so use Atlas for the live deployment.

## Core API

Auth: `POST /api/auth/register`, `/login`, `/refresh`, `/logout`, `/me`  
Clubs: `GET /api/clubs`, `POST /api/clubs` (admin), `PATCH /api/clubs/:id` (club head/admin)  
Events: `GET /api/events`, `POST /api/events` (club head), `POST /api/events/:id/register`  
Attendance: `PATCH /api/events/:id/attendance` (club head)  
Certificates: `GET /api/certificates/mine`, `GET /api/certificates/verify/:code` (public)  
Leaderboard: `GET /api/leaderboard`

The production server expects MongoDB and secure secrets. Access tokens are short lived; refresh tokens are stored as httpOnly cookies and hashed in the database. Public certificate codes are generated with Node's cryptographic random generator.
