# Free Service (Full-Stack Project)

This project includes:
- Frontend: React + Vite (`frontend`)
- Backend: Express + MongoDB (`backend`)
- Database: Auto In-Memory MongoDB fallback for local demo startup

## Quick Start (Single Command)

From project root:

```bash
npm run install:all
npm run dev
```

This starts both frontend and backend together.

## Access Links

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api/services`

## Authentication Test Accounts

When backend starts with local/in-memory DB, seed data creates:

- Admin:
  - Email: `admin@gmail.com`
  - Password: `password123`
- Customer:
  - Email: `customer@gmail.com`
  - Password: `password123`

## Notes

- Backend environment file: `backend/.env`
- Default backend port: `5000`
- If Vite says port `5173` is in use, it will move to `5174` or next available port.
