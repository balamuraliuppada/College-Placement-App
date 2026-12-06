# CampusBridge — College Placement Management System

CampusBridge is a frontend-only React/Vite demonstration of a college placement management system. It includes public pages, four role-based workspaces, fictional Indian engineering college data, mock authentication, localStorage persistence, eligibility checking, dashboards, tables, charts, toasts, and responsive styling.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Useful scripts: `npm run build`, `npm run lint`, and `npm test`.

## Run the backend API

The backend is an Express API in `backend/`. It runs with a development in-memory datastore by default, so MongoDB is not required for local testing.

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

The API is available at `http://localhost:5000`. Check `GET /api/health` to verify it is running. To use MongoDB, set `USE_MEMORY_DB=false` and configure `MONGODB_URI` in `backend/.env`.

Backend scripts: `npm start`, `npm run dev`, `npm test`, `npm run lint`, and `npm run seed`.

Key API routes include `POST /api/auth/login`, `GET /api/auth/me`, `GET /api/stats`, `GET /api/drives`, `POST /api/drives`, `POST /api/applications`, and `PATCH /api/applications/:id/status`. Protected routes require `Authorization: Bearer <token>`.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Administrator | admin@college.edu | Admin@123 |
| Placement Officer | placement@college.edu | Placement@123 |
| Student | student@college.edu | Student@123 |
| Recruiter | recruiter@company.com | Recruiter@123 |

Authentication and route protection are demonstration-only. A future backend should implement real JWT authentication, authorization, persistence, uploads, and audit controls. Recruitment data shown in this project is synthetic and does not represent actual company announcements.

## Architecture

The frontend keeps mock data in `src/data/mockData.js`, business rules in `src/utils`, shared state in `src/context`, and UI separated into components, layouts, pages, and styles. Future API calls can replace the context data layer without changing page contracts. Empty `backend`, `ansible`, `kubernetes`, `monitoring`, and `docs` directories are reserved for later phases.
