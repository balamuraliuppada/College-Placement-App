# CampusBridge — College Placement Management System

CampusBridge is a frontend-only React/Vite demonstration of a college placement management system. It includes public pages, four role-based workspaces, fictional Indian engineering college data, mock authentication, localStorage persistence, eligibility checking, dashboards, tables, charts, toasts, and responsive styling.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Useful scripts: `npm run build`, `npm run lint`, and `npm test`.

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
