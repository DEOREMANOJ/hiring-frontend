# Smart Hiring Platform: Frontend

React frontend for the Smart Hiring Platform.

Backend repo: https://github.com/DEOREMANOJ/smart-hiring-platform

## Features

**Everyone**
- Register and login, with the JWT saved in `localStorage`
- Protected routes (redirect to login when not authenticated)
- Role-based navbar

**Candidates**
- Browse jobs with search (keyword, location, minimum salary) and pagination
- Apply to a job and see a clear message if already applied
- "Check match" shows a skill match score with matched and missing skills
- "My Skills" page to save skills
- "My Applications" page with colored status badges

**Recruiters**
- Post jobs
- "My Jobs" list
- Applicants page with a status dropdown that only offers valid next steps

## Screenshots

### Job search and match score
![Jobs](screenshots/jobs.png)

### My Applications
![My Applications](screenshots/applications.png)

### Recruiter: Applicants and status workflow
![Applicants](screenshots/applicants.png)

## Tech stack

React, Vite, React Router, Axios, Context API

## Project structure

```
src/
  api/api.js              axios instance, adds the JWT to every request
  context/AuthContext.jsx logged-in user and token
  components/Navbar.jsx
  pages/                  Login, Register, Home, Profile, MyApplications,
                          PostJob, MyJobs, Applicants
  App.jsx                 routes and PrivateRoute
```

## Run locally

Requirements: Node.js 18 or newer, and the backend running on `http://localhost:8080`.

```
npm install
npm run dev
```

Open `http://localhost:5173`.

The backend must allow the origin `http://localhost:5173` (CORS), which is already configured there.

## What I learned

Context API for auth state, axios interceptors, protected routes, role-based UI, handling loading, error, and empty states, and calling a secured REST API.