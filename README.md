# Healthcare AI Frontend (Next.js)

## Overview

This is the frontend for the Agentic AI Healthcare Assistant. It is built using Next.js (App Router), TypeScript, and Tailwind CSS.

The frontend is responsible for:

* Rendering UI for users
* Calling backend APIs (FastAPI)
* Displaying doctors and chat responses

This layer is intentionally kept simple in Phase 1 to focus on data flow and integration.

---

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Home page
│   ├── layout.tsx        # Root layout + Navbar
│   ├── globals.css       # Global styles
│   ├── doctors/
│   │   └── page.tsx      # Doctors list page
│   └── chat/
│       └── page.tsx      # Chat UI page
│
├── components/
│   └── Navbar.tsx        # Navigation bar
│
├── services/
│   └── api.ts            # Backend API calls
│
├── hooks/                # Custom hooks (future use)
├── types/                # TypeScript types (future use)
```

---

## Application Flow

### 1. Navigation

The app uses a global Navbar with 3 routes:

* `/` → Home
* `/doctors` → List of doctors
* `/chat` → Chat interface

Navigation is handled using Next.js `Link` and App Router.

---

### 2. Home Page

Purpose:

* Introduction to the application
* Entry point for users

No API calls yet.

---

### 3. Doctors Page Flow

```
Frontend → API Service → Backend → Database → Response → UI
```

Steps:

1. Component mounts
2. Calls `fetchDoctors()` from `services/api.ts`
3. API hits backend (`/all` endpoint)
4. Backend queries PostgreSQL
5. Data returned and rendered

---

### 4. Chat Page Flow (Current)

```
User Input → Local State → Console Log
```

Current state:

* Input box + send button
* No backend integration yet

Future:

```
User Input → Backend → AI → Specialty → Doctors → UI
```

---

### 5. API Layer

All backend communication is centralized in:

```
src/services/api.ts
```

Example:

```ts
const BASE_URL = "http://127.0.0.1:8000";

export const fetchDoctors = async () => {
  const res = await fetch(`${BASE_URL}/all`);
  return res.json();
};
```

---

## Setup Instructions

### 1. Install Dependencies

```
npm install
```

---

### 2. Run Development Server

```
npm run dev
```

Open:

```
http://localhost:3000
```

---

### 3. Build for Production

```
npm run build
npm start
```

---

## Backend Dependency (Important)

This frontend depends on the backend running.

Start backend:

```
uvicorn app.main:app --reload
```

Backend URL:

```
http://127.0.0.1:8000
```

---

## CORS Requirement

Backend must allow frontend requests.

Ensure FastAPI has CORS enabled:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Common Errors & Fixes

### 1. "Default export is not a React Component"

* Ensure `export default function Page()` is used
* File must return valid JSX

### 2. API not working

* Check backend is running
* Verify correct BASE_URL

### 3. CORS error

* Enable CORS in backend

### 4. Empty doctors list

* Backend not seeded

---

## Current Status

* Navigation system complete
* Doctors page integrated with backend
* Chat UI basic (no AI yet)

---

## Next Steps

* Connect chat page to backend
* Implement symptom → specialty mapping
* Show doctor recommendations dynamically
* Improve UI and UX

---

## Future Flow (Full System)

```
User → Chat UI
   ↓
Frontend API Call
   ↓
Backend (FastAPI)
   ↓
AI Processing
   ↓
Doctor Recommendation
   ↓
Frontend Display
```

---

## Development Principles

* Keep UI simple in early stages
* Focus on data flow first
* Avoid premature optimization
* Build modular and scalable structure

---

## Notes

This frontend is designed to evolve with backend capabilities. As AI features are added, the chat interface will become the core interaction point.
