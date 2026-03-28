# Patient Heart Rate Manager

A full-stack application to manage patients and their heart rate readings, built with **NestJS** (backend) and **React + TypeScript** (frontend).

## Project Structure

```
manage-patients/
├── patients.json          # Seed data
├── backend/               # NestJS API (port 3001)
└── frontend/              # React + Vite app (port 5173)
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/patients` | List all patients |
| `GET` | `/api/patients/:id` | Get patient by ID *(increments request count)* |
| `GET` | `/api/patients/high-heart-rate` | All readings > 100 bpm |
| `GET` | `/api/patients/:id/analytics` | Heart rate stats with optional `startDate` / `endDate` query params |
| `GET` | `/api/patients/request-counts` | Request count per patient |

## Running the App

### Backend
```bash
cd backend
npm run start:dev
# Runs on http://localhost:3001
```

### Frontend
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

## Features

1. **High Heart Rate Events** — lists every reading above 100 bpm with patient name and timestamp.
2. **Heart Rate Analytics** — calculates average, max, and min per patient within an optional date range.
3. **Request Tracking** — counts how many times each patient's data endpoint (`GET /api/patients/:id`) has been called, persisted in memory for the server lifetime.
