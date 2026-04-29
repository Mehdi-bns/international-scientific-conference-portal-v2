# International Scientific Conference Portal V2

A full-stack conference management portal for an international scientific event. The project includes a React public/user interface and an Express/MongoDB backend for conference data, speakers, agenda sessions, paper submissions, registrations, and certificate verification.

## Project Structure

```text
.
├── Projet-adv/          # React + Vite frontend
├── server/              # Express + MongoDB backend
├── client-dashboard/    # Earlier dashboard scaffold
├── client-public/       # Earlier public client scaffold
└── README.md
```

The main active frontend is `Projet-adv/`. The backend API is in `server/`.

## Features

- Public conference homepage, agenda, speakers, committee, and event explorer pages
- User flows for registration, login UI, paper submission, submission tracking, and certificate preview
- Admin API endpoints for dashboard stats, speakers, sessions, submissions, registrations, and certificates
- MongoDB data models for conferences, themes, sessions, speakers, participants, submissions, registrations, and certificates
- File upload support through Multer and Cloudinary
- Frontend API layer using Axios and `VITE_API_BASE_URL`

## Tech Stack

- Frontend: React 18, Vite, React Router, Tailwind CSS, Axios, Lucide React
- Backend: Node.js, Express, MongoDB, Mongoose, Multer, Cloudinary
- Database: MongoDB Atlas or any compatible MongoDB instance

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB connection string
- Cloudinary account credentials, required for uploaded files/images

## Environment Variables

Create `server/.env`:

```env
MONGO_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Create `Projet-adv/.env`:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

Do not commit real `.env` files. They are ignored by Git.

## Installation

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../Projet-adv
npm install
```

## Running Locally

Start the backend:

```bash
cd server
npm run dev
```

The backend runs on:

```text
http://localhost:3000
```

Start the frontend in another terminal:

```bash
cd Projet-adv
npm run dev
```

Vite will print the frontend URL, usually:

```text
http://localhost:5173
```

## Database Seed

The backend includes seed data:

```bash
cd server
npm run seed
```

Run this only after `server/.env` is configured with a valid `MONGO_URI`.

## Build

Build the frontend for production:

```bash
cd Projet-adv
npm run build
```

Preview the production build:

```bash
npm run preview
```

## API Overview

The backend mounts public routes under `/api` and admin routes under `/api/admin`.

Main public endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/conference/active` | Get active conference |
| GET | `/api/themes` | List conference themes |
| GET | `/api/speakers` | List speakers |
| GET | `/api/speakers/:id` | Get one speaker |
| GET | `/api/agenda` | List agenda sessions |
| GET | `/api/agenda/current` | Get current session |
| POST | `/api/submit-paper` | Submit a paper |
| GET | `/api/submissions/status` | Check submission status |
| GET | `/api/certificates/check` | Verify certificate |

Main admin endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/admin/dashboard/stats` | Dashboard statistics |
| GET/POST | `/api/admin/speakers` | List or create speakers |
| PUT/DELETE | `/api/admin/speakers/:id` | Update or delete speaker |
| GET/POST | `/api/admin/sessions` | List or create sessions |
| PUT/DELETE | `/api/admin/sessions/:id` | Update or delete session |
| GET | `/api/admin/submissions` | List submissions |
| PATCH | `/api/admin/submissions/:id/status` | Update submission status |
| GET | `/api/admin/registrations` | List registrations |
| PATCH | `/api/admin/registrations/:id/confirm` | Confirm registration |
| POST | `/api/admin/certificates/generate` | Generate certificate |
| PATCH | `/api/admin/certificates/:id/upload-pdf` | Upload certificate PDF |

More detailed API notes are in `Projet-adv/src/api/README.md`.

## Frontend/API Link

The frontend talks to the backend through `Projet-adv/src/api/httpClient.js`:

```js
import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api"
```

If the backend port changes, update `Projet-adv/.env`.

## Git Notes

Ignored by default:

- `node_modules/`
- `dist/`
- `.env`
- `.vscode/`

Keep secrets out of GitHub. Use `.env.example` files for safe placeholders only.
